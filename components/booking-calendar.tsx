"use client"

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { addDays, addMonths, fromISO, toISO } from '@/lib/br'

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const WEEKDAYS_FULL = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']

type Props = {
  today: string
  maxDate: string
  reserved: ReadonlySet<string>
  selected: string
  onSelect: (iso: string) => void
}

const monthKey = (iso: string) => iso.slice(0, 7)
const firstOfMonth = (iso: string) => `${monthKey(iso)}-01`

export default function BookingCalendar({ today, maxDate, reserved, selected, onSelect }: Props) {
  const [viewMonth, setViewMonth] = useState(() => firstOfMonth(selected || today))
  const [focused, setFocused] = useState(selected || today)
  const gridRef = useRef<HTMLDivElement>(null)
  const moveFocus = useRef(false)

  const minMonth = firstOfMonth(today)
  const maxMonth = firstOfMonth(maxDate)
  const canGoPrev = viewMonth > minMonth
  const canGoNext = viewMonth < maxMonth

  const monthLabel = useMemo(() => {
    const label = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(fromISO(viewMonth))
    return label.charAt(0).toUpperCase() + label.slice(1)
  }, [viewMonth])

  const cells = useMemo(() => {
    const first = fromISO(viewMonth)
    const daysInMonth = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
    const list: Array<string | null> = Array.from({ length: first.getDay() }, () => null)
    for (let day = 1; day <= daysInMonth; day++) {
      list.push(toISO(new Date(first.getFullYear(), first.getMonth(), day, 12)))
    }
    while (list.length % 7 !== 0) list.push(null)
    return list
  }, [viewMonth])

  // O dia que recebe o foco do teclado precisa existir no mês exibido.
  const tabStop = monthKey(focused) === monthKey(viewMonth) ? focused : cells.find((c) => c && c >= today) ?? cells.find(Boolean)!

  useEffect(() => {
    if (!moveFocus.current) return
    moveFocus.current = false
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${focused}"]`)?.focus()
  }, [focused, viewMonth])

  function goTo(iso: string) {
    const clamped = iso < today ? today : iso > maxDate ? maxDate : iso
    moveFocus.current = true
    setFocused(clamped)
    setViewMonth(firstOfMonth(clamped))
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const base = tabStop
    const next: Record<string, string> = {
      ArrowLeft: addDays(base, -1),
      ArrowRight: addDays(base, 1),
      ArrowUp: addDays(base, -7),
      ArrowDown: addDays(base, 7),
      PageUp: addMonths(base, -1),
      PageDown: addMonths(base, 1),
      Home: addDays(base, -fromISO(base).getDay()),
      End: addDays(base, 6 - fromISO(base).getDay()),
    }
    if (next[event.key]) {
      event.preventDefault()
      goTo(next[event.key])
    }
  }

  function changeMonth(amount: number) {
    const target = addMonths(viewMonth, amount)
    setViewMonth(target)
    setFocused(target < today ? today : target)
  }

  const weeks: Array<Array<string | null>> = []
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))

  return (
    <div className="cal">
      <div className="cal-head">
        <button type="button" className="cal-nav" onClick={() => changeMonth(-1)} disabled={!canGoPrev} aria-label="Mês anterior">
          <ChevronLeft aria-hidden="true" />
        </button>
        <h3 className="cal-title" id="cal-title" aria-live="polite">{monthLabel}</h3>
        <button type="button" className="cal-nav" onClick={() => changeMonth(1)} disabled={!canGoNext} aria-label="Próximo mês">
          <ChevronRight aria-hidden="true" />
        </button>
      </div>

      <div className="cal-grid" role="grid" aria-labelledby="cal-title" ref={gridRef} onKeyDown={onKeyDown}>
        <div className="cal-row" role="row">
          {WEEKDAYS.map((name, i) => (
            <div className="cal-weekday" role="columnheader" aria-label={WEEKDAYS_FULL[i]} key={name}>{name}</div>
          ))}
        </div>
        {weeks.map((week, weekIndex) => (
          <div className="cal-row" role="row" key={weekIndex}>
            {week.map((iso, dayIndex) => {
              if (!iso) return <div className="cal-cell cal-empty" role="gridcell" key={`e${dayIndex}`} />
              const isPast = iso < today
              const isReserved = reserved.has(iso)
              const isUnavailable = isPast || isReserved
              const isSelected = iso === selected
              const state = isSelected ? 'selected' : isReserved ? 'reserved' : isPast ? 'past' : 'free'
              const label = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'full' }).format(fromISO(iso))
              const status = isSelected ? 'selecionada' : isReserved ? 'já reservada' : isPast ? 'data passada' : 'disponível'
              return (
                <div className="cal-cell" role="gridcell" aria-selected={isSelected} key={iso}>
                  <button
                    type="button"
                    data-date={iso}
                    data-state={state}
                    className={`cal-day${iso === today ? ' is-today' : ''}`}
                    tabIndex={iso === tabStop ? 0 : -1}
                    aria-disabled={isUnavailable || undefined}
                    aria-label={`${label}, ${status}`}
                    onFocus={() => setFocused(iso)}
                    onClick={() => { if (!isUnavailable) onSelect(iso) }}
                  >
                    {Number(iso.slice(8))}
                  </button>
                </div>
              )
            })}
          </div>
        ))}
      </div>

      <ul className="cal-legend" aria-label="Legenda do calendário">
        <li><i className="dot dot-free" /> Disponível</li>
        <li><i className="dot dot-reserved" /> Reservado</li>
        <li><i className="dot dot-selected" /> Sua data</li>
      </ul>
    </div>
  )
}
