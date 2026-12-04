import { addDays, toISO } from '@/lib/br'
import { EXTRA_HOLIDAYS } from '@/lib/booking-config'

const FIXOS: Record<string, string> = {
  '01-01': 'Confraternização Universal',
  '04-21': 'Tiradentes',
  '05-01': 'Dia do Trabalho',
  '09-07': 'Independência do Brasil',
  '10-12': 'Nossa Senhora Aparecida',
  '11-02': 'Finados',
  '11-15': 'Proclamação da República',
  '11-20': 'Consciência Negra',
  '12-25': 'Natal',
}

/** Data da Páscoa (algoritmo de Meeus/Jones/Butcher), em AAAA-MM-DD. */
export function pascoa(year: number) {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return toISO(new Date(year, month - 1, day, 12))
}

const cache = new Map<number, Map<string, string>>()

function feriadosDoAno(year: number) {
  const hit = cache.get(year)
  if (hit) return hit
  const map = new Map<string, string>()
  for (const [md, nome] of Object.entries(FIXOS)) map.set(`${year}-${md}`, nome)
  const easter = pascoa(year)
  map.set(addDays(easter, -48), 'Segunda de Carnaval')
  map.set(addDays(easter, -47), 'Terça de Carnaval')
  map.set(addDays(easter, -2), 'Sexta-feira Santa')
  for (const [key, nome] of Object.entries(EXTRA_HOLIDAYS)) {
    map.set(key.length === 5 ? `${year}-${key}` : key, nome)
  }
  cache.set(year, map)
  return map
}

/** Nome do feriado nessa data, ou null se for um dia comum. */
export function feriadoDe(iso: string): string | null {
  return feriadosDoAno(Number(iso.slice(0, 4))).get(iso) ?? null
}
