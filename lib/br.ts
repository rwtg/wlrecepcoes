/** Utilidades de formatação e validação para o público brasileiro. */

export function formatBRL(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

/** Aplica a máscara 000.000.000-00 enquanto a pessoa digita. */
export function maskCpf(raw: string) {
  const d = raw.replace(/\D/g, '').slice(0, 11)
  const p1 = d.slice(0, 3)
  const p2 = d.slice(3, 6)
  const p3 = d.slice(6, 9)
  const p4 = d.slice(9, 11)
  let out = p1
  if (p2) out += `.${p2}`
  if (p3) out += `.${p3}`
  if (p4) out += `-${p4}`
  return out
}

/** Confere os dígitos verificadores do CPF. */
export function isValidCpf(value: string) {
  const d = value.replace(/\D/g, '')
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false
  const check = (len: number) => {
    let sum = 0
    for (let i = 0; i < len; i++) sum += Number(d[i]) * (len + 1 - i)
    const rest = (sum * 10) % 11
    return rest === 10 ? 0 : rest
  }
  return check(9) === Number(d[9]) && check(10) === Number(d[10])
}

/* ---------- datas no formato AAAA-MM-DD (sem fuso horário) ---------- */

export function toISO(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function fromISO(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d, 12)
}

export function addDays(iso: string, amount: number) {
  const date = fromISO(iso)
  date.setDate(date.getDate() + amount)
  return toISO(date)
}

export function addMonths(iso: string, amount: number) {
  const date = fromISO(iso)
  const day = date.getDate()
  date.setDate(1)
  date.setMonth(date.getMonth() + amount)
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  date.setDate(Math.min(day, lastDay))
  return toISO(date)
}

export function longDate(iso: string) {
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'full' }).format(fromISO(iso))
}
