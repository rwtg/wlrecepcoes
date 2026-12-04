"use client"

import { useEffect, useMemo, useState } from 'react'
import { Check, LogOut, Trash2 } from 'lucide-react'
import { confirmar, entrarComGoogle, liberar, observarLogin, ouvirTudo, sair, salvarNota, type AdminUser } from '@/lib/admin'
import { firebaseEnabled } from '@/lib/firebase'
import { longDate, toISO } from '@/lib/br'
import type { Reserva } from '@/lib/reservas'

type Conexao = 'carregando' | 'ok' | 'negado' | 'erro'

const horario = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' })

function formatarDataDigitada(valor: string) {
  const numeros = valor.replace(/\D/g, '').slice(0, 8)
  if (numeros.length <= 2) return numeros
  if (numeros.length <= 4) return `${numeros.slice(0, 2)}/${numeros.slice(2)}`
  return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4)}`
}

function converterDataDigitada(valor: string) {
  const partes = valor.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
  if (!partes) return ''
  const [, dia, mes, ano] = partes
  const data = new Date(Number(ano), Number(mes) - 1, Number(dia), 12)
  if (data.getFullYear() !== Number(ano) || data.getMonth() !== Number(mes) - 1 || data.getDate() !== Number(dia)) return ''
  return `${ano}-${mes}-${dia}`
}

export default function AdminPage() {
  const [user, setUser] = useState<AdminUser | null | undefined>(undefined)
  const [lista, setLista] = useState<Reserva[]>([])
  const [notas, setNotas] = useState<Record<string, string>>({})
  const [conexao, setConexao] = useState<Conexao>('carregando')
  const [agora, setAgora] = useState(() => Date.now())
  const [mostrarPassadas, setMostrarPassadas] = useState(false)
  const [novaData, setNovaData] = useState('')
  const [novaDataDigitada, setNovaDataDigitada] = useState('')
  const [novaNota, setNovaNota] = useState('')
  const [aviso, setAviso] = useState('')
  const [ocupado, setOcupado] = useState('')

  useEffect(() => observarLogin(setUser), [])

  useEffect(() => {
    if (!user) return
    setConexao('carregando')
    return ouvirTudo(
      (datas) => { setLista(datas); setConexao((c) => (c === 'negado' ? c : 'ok')) },
      setNotas,
      () => setConexao('negado'),
      () => setConexao('erro'),
    )
  }, [user])

  useEffect(() => {
    const timer = window.setInterval(() => setAgora(Date.now()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  const hoje = toISO(new Date(agora))
  const itens = useMemo(
    () => [...lista].filter((r) => mostrarPassadas || r.id >= hoje).sort((a, b) => a.id.localeCompare(b.id)),
    [lista, mostrarPassadas, hoje],
  )
  const aguardando = lista.filter((r) => r.status === 'segurada' && r.expiraEm !== null && r.expiraEm > agora && r.id >= hoje).length
  const confirmadas = lista.filter((r) => r.status === 'reservada' && r.id >= hoje).length

  async function executar(chave: string, tarefa: () => Promise<void>, erro: string) {
    setOcupado(chave)
    setAviso('')
    try {
      await tarefa()
    } catch (e) {
      console.error('[admin]', e)
      setAviso(erro)
    } finally {
      setOcupado('')
    }
  }

  async function bloquear() {
    if (!novaData) { setAviso('Digite uma data válida no formato dd/mm/aaaa.'); return }
    if (novaData < hoje) { setAviso('Escolha uma data de hoje em diante.'); return }
    await executar('nova', async () => {
      await confirmar(novaData)
      if (novaNota.trim()) await salvarNota(novaData, novaNota)
      setNovaData('')
      setNovaDataDigitada('')
      setNovaNota('')
    }, 'Não foi possível bloquear a data. Confira sua conexão e a permissão desta conta.')
  }

  return (
    <main className="adm">
      <header className="adm-head">
        <div>
          <p className="eyebrow">Espaço WL</p>
          <h1>Painel de reservas</h1>
        </div>
        {user && (
          <div className="adm-user">
            <span>{user.email}</span>
            <button type="button" className="adm-ghost" onClick={() => sair()}><LogOut aria-hidden="true" /> Sair</button>
          </div>
        )}
      </header>

      {!firebaseEnabled && <p className="adm-card">O Firebase não está configurado neste site. Cadastre as variáveis NEXT_PUBLIC_FIREBASE_* na Vercel.</p>}

      {firebaseEnabled && user === undefined && <p className="adm-card" role="status">Carregando…</p>}

      {firebaseEnabled && user === null && (
        <section className="adm-card">
          <h2>Entrar</h2>
          <p>Use a conta Google autorizada pela equipe.</p>
          <button type="button" className="button button-dark adm-signin" onClick={() => executar('login', entrarComGoogle, 'Não foi possível entrar. Tente de novo.')} disabled={ocupado === 'login'}>
            Entrar com Google
          </button>
          {aviso && <p className="bk-error" role="alert">{aviso}</p>}
        </section>
      )}

      {user && conexao === 'negado' && (
        <section className="adm-card" role="alert">
          <h2>Sem permissão</h2>
          <p>A conta <strong>{user.email}</strong> não é de administrador. Entre com a conta autorizada ou peça para incluir este e-mail nas regras do Firebase.</p>
        </section>
      )}

      {user && conexao === 'erro' && <section className="adm-card" role="alert"><p>Não foi possível carregar as datas. Confira sua conexão e as regras do Firebase.</p></section>}

      {user && conexao === 'ok' && (
        <>
          <section className="adm-summary" aria-label="Resumo">
            <div><strong>{aguardando}</strong><span>aguardando Pix</span></div>
            <div><strong>{confirmadas}</strong><span>confirmadas</span></div>
          </section>

          <section className="adm-card">
            <h2>Bloquear uma data</h2>
            <p>Para dias fechados direto pelo WhatsApp ou por outro motivo. A observação só você vê.</p>
            <div className="adm-add">
              <label>Data
                <input
                  type="text"
                  inputMode="numeric"
                  value={novaDataDigitada}
                  maxLength={10}
                  placeholder="dd/mm/aaaa"
                  aria-describedby="adm-date-help"
                  onChange={(e) => {
                    const formatada = formatarDataDigitada(e.target.value)
                    setNovaDataDigitada(formatada)
                    setNovaData(converterDataDigitada(formatada))
                  }}
                />
                <small id="adm-date-help">Digite, por exemplo, 24/12/2026.</small>
              </label>
              <label>Observação (opcional)<input type="text" value={novaNota} maxLength={300} onChange={(e) => setNovaNota(e.target.value)} placeholder="Ex.: Maria, aniversário" /></label>
              <button type="button" className="button button-dark" onClick={bloquear} disabled={ocupado === 'nova'}>Bloquear data</button>
            </div>
          </section>

          {aviso && <p className="bk-error" role="alert">{aviso}</p>}

          <section className="adm-card">
            <div className="adm-list-head">
              <h2>Datas</h2>
              <label className="adm-toggle"><input type="checkbox" checked={mostrarPassadas} onChange={(e) => setMostrarPassadas(e.target.checked)} /> Mostrar datas passadas</label>
            </div>
            {itens.length === 0 ? (
              <p>Nenhuma data segurada ou reservada.</p>
            ) : (
              <ul className="adm-list">
                {itens.map((r) => {
                  const reservada = r.status === 'reservada'
                  const vencida = !reservada && (r.expiraEm === null || r.expiraEm <= agora)
                  return (
                    <li key={r.id} className={`adm-item${reservada ? ' is-ok' : vencida ? ' is-old' : ''}`}>
                      <div className="adm-info">
                        <strong>{longDate(r.id)}</strong>
                        <span className="adm-badge">
                          {reservada ? 'Reservada' : vencida ? 'Retenção vencida (data livre)' : `Aguardando Pix até ${horario.format(r.expiraEm!)}`}
                        </span>
                        <input
                          type="text"
                          className="adm-note"
                          aria-label={`Observação de ${longDate(r.id)}`}
                          placeholder="Observação (só você vê)"
                          maxLength={300}
                          defaultValue={notas[r.id] ?? ''}
                          key={`${r.id}-${notas[r.id] ?? ''}`}
                          onBlur={(e) => { if (e.target.value !== (notas[r.id] ?? '')) executar(`n${r.id}`, () => salvarNota(r.id, e.target.value), 'Não foi possível salvar a observação.') }}
                        />
                      </div>
                      <div className="adm-actions">
                        {!reservada && !vencida && (
                          <button type="button" className="button button-dark" disabled={ocupado === `c${r.id}`} onClick={() => executar(`c${r.id}`, () => confirmar(r.id), 'Não foi possível confirmar a data.')}>
                            <Check aria-hidden="true" /> Pix recebido
                          </button>
                        )}
                        <button
                          type="button"
                          className="adm-ghost"
                          disabled={ocupado === `l${r.id}`}
                          onClick={() => { if (window.confirm(`Liberar ${longDate(r.id)}? A data volta a ficar livre no calendário.`)) executar(`l${r.id}`, () => liberar(r.id), 'Não foi possível liberar a data.') }}
                        >
                          <Trash2 aria-hidden="true" /> Liberar
                        </button>
                      </div>
                    </li>
                  )
                })}
              </ul>
            )}
          </section>
        </>
      )}
    </main>
  )
}
