'use client'

import { useEffect, useMemo, useState } from 'react'
import { firebaseEnabled } from '@/lib/firebase'
import { estaOcupada, ouvirReservas, type Reserva } from '@/lib/reservas'
import { reservedDateSet } from '@/lib/datas-reservadas'

export type EstadoConexao = 'carregando' | 'ao-vivo' | 'offline'

/**
 * Datas ocupadas = as do arquivo lib/datas-reservadas.ts + as do Firebase (em tempo real).
 * Retenções vencidas voltam a ficar livres sozinhas (conferido a cada 30 segundos).
 */
export function useDatasOcupadas() {
  const [lista, setLista] = useState<Reserva[]>([])
  const [estado, setEstado] = useState<EstadoConexao>(firebaseEnabled ? 'carregando' : 'offline')
  const [agora, setAgora] = useState(() => Date.now())

  useEffect(() => {
    if (!firebaseEnabled) return
    return ouvirReservas(
      (nova) => {
        setLista(nova)
        setEstado('ao-vivo')
      },
      () => setEstado('offline'),
    )
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => setAgora(Date.now()), 30_000)
    return () => window.clearInterval(timer)
  }, [])

  const ocupadas = useMemo(() => {
    const set = new Set<string>(reservedDateSet)
    for (const r of lista) if (estaOcupada(r, agora)) set.add(r.id)
    return set as ReadonlySet<string>
  }, [lista, agora])

  return { ocupadas, estado }
}
