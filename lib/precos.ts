import { DEPOSIT_PERCENT, PRICES, type AreaId } from '@/lib/booking-config'
import { fromISO } from '@/lib/br'
import { feriadoDe } from '@/lib/feriados'

export type Faixa = {
  /** true = sexta, sábado, domingo ou feriado. */
  especial: boolean
  feriado: string | null
  /** Texto curto para o cliente entender o preço do dia. */
  rotulo: string
}

export function faixaDoDia(iso: string): Faixa {
  const feriado = feriadoDe(iso)
  const dia = fromISO(iso).getDay() // 0 = domingo ... 6 = sábado
  const especial = feriado !== null || dia === 0 || dia >= 5
  const rotulo = feriado
    ? `Feriado (${feriado})`
    : especial
      ? 'Sexta, sábado ou domingo'
      : 'Segunda a quinta'
  return { especial, feriado, rotulo }
}

export function calcularPreco(iso: string, area: AreaId) {
  const faixa = faixaDoDia(iso)
  const total: number = faixa.especial ? PRICES[area].especial : PRICES[area].semana
  const sinal = Math.round(total * DEPOSIT_PERCENT) / 100
  return { total, sinal, restante: total - sinal, faixa }
}
