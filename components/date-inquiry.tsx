"use client"

import { useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, CalendarDays } from 'lucide-react'

const eventTypes = [
  'Aniversário',
  'Festa de 15 anos',
  'Confraternização',
  'Chá revelação',
  'Chá de lingerie',
  'Festa temática',
  'Outro',
]

function toLocalDateValue(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export default function DateInquirySection() {
  const [minimumDate, setMinimumDate] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [eventType, setEventType] = useState('')
  const [guestCount, setGuestCount] = useState('')

  useEffect(() => {
    setMinimumDate(toLocalDateValue(new Date()))
  }, [])

  const isPastDate = Boolean(selectedDate && minimumDate && selectedDate < minimumDate)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const today = toLocalDateValue(new Date())

    if (!selectedDate || !eventType || selectedDate < today) {
      setMinimumDate(today)
      return
    }

    const [year, month, day] = selectedDate.split('-').map(Number)
    const readableDate = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' }).format(
      new Date(year, month - 1, day, 12),
    )
    if (guestCount && (!Number.isSafeInteger(Number(guestCount)) || Number(guestCount) < 1)) return

    const guestDetail = guestCount ? ` Número estimado de convidados: ${guestCount}.` : ''
    const message = `Olá! Gostaria de consultar a disponibilidade do Espaço WL para ${readableDate}. Tipo de evento: ${eventType}.${guestDetail}`
    const whatsappUrl = `https://wa.me/5581996703456?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="date-section" id="consulta" aria-labelledby="date-section-title">
      <div className="section-wrap date-layout">
        <div className="date-intro">
          <p className="eyebrow">Consulta pelo WhatsApp</p>
          <h2 id="date-section-title">Qual data funciona<br /><em>pra sua festa?</em></h2>
          <p>Selecione o dia e o evento. A equipe verifica a disponibilidade e responde pelo WhatsApp.</p>
        </div>
        <form className="date-form" onSubmit={handleSubmit}>
          <label className="date-field">
            <span><CalendarDays aria-hidden="true" /> Data desejada</span>
            <input
              type="date"
              name="event-date"
              autoComplete="off"
              value={selectedDate}
              min={minimumDate || undefined}
              required
              aria-invalid={isPastDate || undefined}
              aria-describedby="date-help"
              onChange={(event) => setSelectedDate(event.target.value)}
            />
          </label>
          <label className="date-field">
            <span>Tipo de evento</span>
            <select name="event-type" autoComplete="off" value={eventType} required onChange={(event) => setEventType(event.target.value)}>
              <option value="" disabled>Selecione uma opção</option>
              {eventTypes.map((type) => <option value={type} key={type}>{type}</option>)}
            </select>
          </label>
          <label className="date-field guest-field">
            <span>Número estimado de convidados (opcional)</span>
            <input
              type="number"
              name="guest-count"
              autoComplete="off"
              inputMode="numeric"
              min="1"
              step="1"
              placeholder="Ex.: 40…"
              value={guestCount}
              onChange={(event) => setGuestCount(event.target.value)}
            />
          </label>
          <button className="button button-dark date-submit" type="submit">
            Consultar pelo WhatsApp <ArrowUpRight aria-hidden="true" />
          </button>
          <p className="date-help" id="date-help" aria-live="polite">
            {isPastDate
              ? 'Escolha uma data de hoje em diante.'
              : 'A consulta não reserva a data; a equipe confirma disponibilidade e lotação pelo WhatsApp.'}
          </p>
        </form>
      </div>
    </section>
  )
}
