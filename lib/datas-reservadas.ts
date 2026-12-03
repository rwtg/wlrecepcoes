/**
 * DATAS JÁ RESERVADAS (aparecem como indisponíveis no calendário do site).
 *
 * Como atualizar:
 *  - Cada data vai entre aspas, no formato ANO-MÊS-DIA, separada por vírgula.
 *  - Para liberar uma data, apague a linha. Para bloquear, adicione uma linha.
 *  - Para bloquear vários dias seguidos, use um intervalo: ['2026-12-24', '2026-12-26'].
 *  - Depois de salvar, publique o site de novo.
 *
 * Exemplo (remova as barras // do começo para ativar):
 *   '2026-12-12',
 *   '2026-12-19',
 *   ['2026-12-24', '2026-12-26'],
 */
export const RESERVED_DATES: Array<string | [string, string]> = [
  // Adicione aqui as datas já fechadas.
]

function expand(entry: string | [string, string]): string[] {
  if (typeof entry === 'string') return [entry]
  const [start, end] = entry
  const days: string[] = []
  const cursor = new Date(`${start}T12:00:00`)
  const last = new Date(`${end}T12:00:00`)
  while (cursor <= last) {
    const y = cursor.getFullYear()
    const m = String(cursor.getMonth() + 1).padStart(2, '0')
    const d = String(cursor.getDate()).padStart(2, '0')
    days.push(`${y}-${m}-${d}`)
    cursor.setDate(cursor.getDate() + 1)
  }
  return days
}

/** Conjunto pronto para consulta rápida no calendário. */
export const reservedDateSet: ReadonlySet<string> = new Set(RESERVED_DATES.flatMap(expand))
