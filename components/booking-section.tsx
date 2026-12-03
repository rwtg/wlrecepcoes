"use client"

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, MessageCircle, QrCode } from 'lucide-react'
import BookingCalendar from '@/components/booking-calendar'
import { firebaseEnabled } from '@/lib/firebase'
import { segurarData } from '@/lib/reservas'
import { useDatasOcupadas } from '@/lib/use-datas-ocupadas'
import { addMonths, formatBRL, isValidCpf, longDate, maskCpf, toISO } from '@/lib/br'
import {
  DEPOSIT_AMOUNT,
  DEPOSIT_PERCENT,
  EVENT_TYPES,
  HOLD_HOURS,
  MAX_MONTHS_AHEAD,
  PIX,
  REMAINING_AMOUNT,
  TOTAL_PRICE,
  WHATSAPP_NUMBER,
} from '@/lib/booking-config'

type Errors = Partial<Record<'name' | 'cpf' | 'eventType' | 'guests', string>>

const waLink = (text: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

export default function BookingSection() {
  const [today, setToday] = useState<string | null>(null)
  const [selected, setSelected] = useState('')
  const [name, setName] = useState('')
  const [cpf, setCpf] = useState('')
  const [eventType, setEventType] = useState('')
  const [guests, setGuests] = useState('')
  const [attempted, setAttempted] = useState(false)
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')
  const [sentUrl, setSentUrl] = useState('')
  const [sending, setSending] = useState(false)
  const [notice, setNotice] = useState('')
  const [heldDate, setHeldDate] = useState('')
  const { ocupadas, estado } = useDatasOcupadas()
  const detailsRef = useRef<HTMLDivElement>(null)

  useEffect(() => { setToday(toISO(new Date())) }, [])

  const hasPix = PIX.key.trim().length > 0

  // Se outra pessoa pegar a data enquanto esta pessoa preenche o formulário, a escolha é desfeita.
  useEffect(() => {
    if (selected && selected !== heldDate && ocupadas.has(selected)) {
      setSelected('')
      setSentUrl('')
      setNotice('Essa data acabou de ser reservada por outra pessoa. Escolha outra data no calendário.')
    }
  }, [ocupadas, selected, heldDate])

  function validate(): Errors {
    const next: Errors = {}
    const words = name.trim().split(/\s+/).filter((w) => w.length > 1)
    if (words.length < 2) next.name = 'Informe o nome completo, como está no documento.'
    if (!isValidCpf(cpf)) next.cpf = 'CPF inválido. Confira os 11 números.'
    if (!eventType) next.eventType = 'Escolha o tipo de evento.'
    if (guests && (!Number.isSafeInteger(Number(guests)) || Number(guests) < 1)) next.guests = 'Use um número inteiro maior que zero.'
    return next
  }

  // Depois da primeira tentativa de envio, os erros acompanham a digitação.
  const errors = useMemo<Errors>(
    () => (attempted ? validate() : {}),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [attempted, name, cpf, eventType, guests],
  )

  function handleSelect(iso: string) {
    setSelected(iso)
    setSentUrl('')
    setNotice('')
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      requestAnimationFrame(() => detailsRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }))
    }
  }

  async function copyKey() {
    try {
      await navigator.clipboard.writeText(PIX.key)
      setCopied('ok')
    } catch {
      setCopied('fail')
    }
    window.setTimeout(() => setCopied('idle'), 3500)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    setAttempted(true)
    const found = validate()
    const order = ['name', 'cpf', 'eventType', 'guests'] as const
    const firstInvalid = order.find((key) => found[key])
    if (firstInvalid || !selected) {
      if (firstInvalid) document.getElementById(`bk-${firstInvalid}`)?.focus()
      return
    }

    // Segura a data no banco ANTES de abrir o WhatsApp. Se alguém chegou antes, a data já está ocupada.
    setSending(true)
    setNotice('')
    const result = await segurarData(selected)
    setSending(false)
    if (result === 'ocupada') {
      setSelected('')
      setSentUrl('')
      setNotice('Essa data acabou de ser reservada por outra pessoa. Escolha outra data no calendário.')
      return
    }
    if (result === 'erro') {
      setNotice('Não conseguimos segurar a data agora. Confira sua internet e tente de novo.')
      return
    }
    if (result === 'ok') setHeldDate(selected)

    const lines = [
      'Olá! Quero reservar o Espaço WL. Seguem os dados para o contrato:',
      '',
      `*Nome completo:* ${name.trim().replace(/\s+/g, ' ')}`,
      `*CPF:* ${maskCpf(cpf)}`,
      `*Data do evento:* ${longDate(selected)}`,
      `*Tipo de evento:* ${eventType}`,
      ...(guests ? [`*Convidados (estimado):* ${guests}`] : []),
      `*Valor da locação:* ${formatBRL(TOTAL_PRICE)}`,
      `*Sinal (${DEPOSIT_PERCENT}%):* ${formatBRL(DEPOSIT_AMOUNT)}`,
      '',
      hasPix
        ? 'Vou pagar o sinal no Pix e enviar o comprovante em anexo nesta conversa.'
        : 'Ainda preciso da chave Pix para pagar o sinal.',
    ]
    const url = waLink(lines.join('\n'))
    setSentUrl(url)
        // No celular, o navegador bloqueia janelas abertas depois de uma espera; por isso vamos direto para o WhatsApp.
    if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
      window.location.href = url
    } else {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  const maxDate = today ? addMonths(today, MAX_MONTHS_AHEAD) : ''
  const askPixLink = waLink(`Olá! Quero reservar o Espaço WL para ${selected ? longDate(selected) : 'uma data'} e preciso da chave Pix para pagar o sinal.`)

  return (
    <section className="booking-section" id="consulta" aria-labelledby="booking-title">
      <div className="section-wrap">
        <header className="booking-intro">
          <p className="eyebrow">Reserve sua data</p>
          <h2 id="booking-title">Veja as datas livres<br /><em>e garanta a sua.</em></h2>
          <ol className="booking-steps">
            <li><span>1</span> Escolha o dia no calendário</li>
            <li><span>2</span> Envie os dados: a data fica segurada por {HOLD_HOURS}h</li>
            <li><span>3</span> Pague o sinal de {DEPOSIT_PERCENT}% no Pix e mande o comprovante no WhatsApp</li>
          </ol>
        </header>

        <div className="booking-grid">
          <div className="booking-card booking-calendar-card" id="calendario-reserva">
            <div className="booking-card-head">
              <span className="step-badge">1</span>
              <h3>Escolha a data</h3>
            </div>
            {today ? (
              <BookingCalendar today={today} maxDate={maxDate} reserved={ocupadas} selected={selected} onSelect={handleSelect} />
            ) : (
              <div className="cal-placeholder" aria-hidden="true" />
            )}
            {estado === 'offline' && firebaseEnabled && (
              <p className="booking-note" role="status">Não conseguimos atualizar as datas em tempo real. Confirmaremos a disponibilidade no WhatsApp.</p>
            )}
            {notice && <p className="bk-error" role="alert">{notice}</p>}
            <noscript>
              <p className="booking-note">Ative o JavaScript para ver o calendário ou <a href={waLink('Olá! Gostaria de saber quais datas estão disponíveis no Espaço WL.')}>pergunte as datas pelo WhatsApp</a>.</p>
            </noscript>
          </div>

          <div className="booking-details" ref={detailsRef}>
            {!selected ? (
              <div className="booking-card booking-empty">
                <div className="booking-card-head">
                  <span className="step-badge is-idle">2</span>
                  <h3>Valor e sinal</h3>
                </div>
                <p>Selecione uma data no calendário para ver o valor da locação, o sinal de {DEPOSIT_PERCENT}% e a chave Pix.</p>
                <dl className="price-preview">
                  <div><dt>Locação</dt><dd>{formatBRL(TOTAL_PRICE)}</dd></div>
                  <div><dt>Sinal ({DEPOSIT_PERCENT}%)</dt><dd>{formatBRL(DEPOSIT_AMOUNT)}</dd></div>
                </dl>
              </div>
            ) : (
              <>
                <div className="booking-card">
                  <div className="booking-card-head">
                    <span className="step-badge">2</span>
                    <h3>Valor e sinal</h3>
                  </div>
                  <p className="chosen-date">
                    <span>Data escolhida</span>
                    <strong>{longDate(selected)}</strong>
                    <a href="#calendario-reserva" className="change-date">Alterar data</a>
                  </p>
                  <dl className="price-table">
                    <div><dt>Valor da locação</dt><dd>{formatBRL(TOTAL_PRICE)}</dd></div>
                    <div className="is-deposit"><dt>Sinal para reservar ({DEPOSIT_PERCENT}%)</dt><dd>{formatBRL(DEPOSIT_AMOUNT)}</dd></div>
                    <div><dt>Restante</dt><dd>{formatBRL(REMAINING_AMOUNT)}</dd></div>
                  </dl>
                  <p className="booking-note">O restante combinamos com você pelo WhatsApp. O valor da locação pode mudar; confirmamos tudo na conversa.</p>

                  {hasPix ? (
                    <div className="pix-box">
                      <div className="pix-title"><QrCode aria-hidden="true" /> Pague o sinal de {formatBRL(DEPOSIT_AMOUNT)} via Pix</div>
                      <div className="pix-key-row">
                        <div className="pix-key">
                          <span>{PIX.keyType ? `Chave Pix (${PIX.keyType})` : 'Chave Pix'}</span>
                          <code>{PIX.key}</code>
                        </div>
                        <button type="button" className="pix-copy" onClick={copyKey}>
                          {copied === 'ok' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
                          {copied === 'ok' ? 'Copiada' : 'Copiar chave'}
                        </button>
                      </div>
                      {PIX.holderName && <p className="pix-holder">Titular: <strong>{PIX.holderName}</strong></p>}
                      <p className="pix-status" role="status" aria-live="polite">
                        {copied === 'ok' && 'Chave copiada. Cole no app do seu banco.'}
                        {copied === 'fail' && 'Não foi possível copiar. Selecione a chave e copie manualmente.'}
                      </p>
                    </div>
                  ) : (
                    <div className="pix-box is-missing">
                      <div className="pix-title"><QrCode aria-hidden="true" /> Sinal via Pix: {formatBRL(DEPOSIT_AMOUNT)}</div>
                      <p>Peça a nossa chave Pix pelo WhatsApp e pague o sinal para segurar a sua data.</p>
                      <a className="text-link dark-link" href={askPixLink} target="_blank" rel="noreferrer">Pedir a chave Pix <ArrowUpRight aria-hidden="true" /></a>
                    </div>
                  )}
                </div>

                <form className="booking-card booking-form" onSubmit={handleSubmit} noValidate>
                  <div className="booking-card-head">
                    <span className="step-badge">3</span>
                    <h3>Dados para o contrato</h3>
                  </div>

                  <div className="bk-field bk-wide">
                    <label htmlFor="bk-name">Nome completo</label>
                    <input id="bk-name" name="name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? 'bk-name-err' : undefined} placeholder="Como está no documento" />
                    {errors.name && <p className="bk-error" id="bk-name-err">{errors.name}</p>}
                  </div>

                  <div className="bk-field">
                    <label htmlFor="bk-cpf">CPF</label>
                    <input id="bk-cpf" name="cpf" type="text" inputMode="numeric" autoComplete="off" value={cpf} onChange={(e) => setCpf(maskCpf(e.target.value))} maxLength={14} aria-invalid={errors.cpf ? true : undefined} aria-describedby={errors.cpf ? 'bk-cpf-err' : undefined} placeholder="000.000.000-00" />
                    {errors.cpf && <p className="bk-error" id="bk-cpf-err">{errors.cpf}</p>}
                  </div>

                  <div className="bk-field">
                    <label htmlFor="bk-eventType">Tipo de evento</label>
                    <select id="bk-eventType" name="eventType" value={eventType} onChange={(e) => setEventType(e.target.value)} aria-invalid={errors.eventType ? true : undefined} aria-describedby={errors.eventType ? 'bk-eventType-err' : undefined}>
                      <option value="" disabled>Selecione</option>
                      {EVENT_TYPES.map((type) => <option value={type} key={type}>{type}</option>)}
                    </select>
                    {errors.eventType && <p className="bk-error" id="bk-eventType-err">{errors.eventType}</p>}
                  </div>

                  <div className="bk-field">
                    <label htmlFor="bk-date">Dia do evento</label>
                    <input id="bk-date" type="text" readOnly value={longDate(selected)} />
                  </div>

                  <div className="bk-field">
                    <label htmlFor="bk-amount">Sinal (valor do Pix)</label>
                    <input id="bk-amount" type="text" readOnly value={formatBRL(DEPOSIT_AMOUNT)} />
                  </div>

                  <div className="bk-field bk-wide">
                    <label htmlFor="bk-guests">Convidados (estimativa, opcional)</label>
                    <input id="bk-guests" name="guests" type="number" inputMode="numeric" min="1" step="1" autoComplete="off" value={guests} onChange={(e) => setGuests(e.target.value)} aria-invalid={errors.guests ? true : undefined} aria-describedby={errors.guests ? 'bk-guests-err' : undefined} placeholder="Ex.: 40" />
                    {errors.guests && <p className="bk-error" id="bk-guests-err">{errors.guests}</p>}
                  </div>


                  <button className="button button-dark bk-submit" type="submit" disabled={sending}>
                    <MessageCircle aria-hidden="true" /> {sending ? 'Segurando a data…' : 'Enviar dados pelo WhatsApp'} <ArrowUpRight aria-hidden="true" />
                  </button>

                  {sentUrl ? (
                    <p className="bk-sent" role="status">
                      <Check aria-hidden="true" />
                      <span>Data segurada por {HOLD_HOURS} horas. O WhatsApp abriu com a mensagem pronta: pague o sinal no Pix, anexe o comprovante e envie. Não abriu? <a href={sentUrl} target="_blank" rel="noreferrer">Toque aqui</a>.</span>
                    </p>
                  ) : (
                    <p className="booking-note bk-wide">A mensagem abre pronta no WhatsApp. Ao enviar, sua data fica segurada por {HOLD_HOURS} horas para você pagar o sinal; depois disso, sem pagamento, ela volta a ficar livre. Seus dados chegam direto para nós; no site fica registrada só a data.</p>
                  )}
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
