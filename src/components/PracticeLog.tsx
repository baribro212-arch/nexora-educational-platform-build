import { useState, type KeyboardEvent, type PointerEvent } from 'react'
import { formatLong, formatShort, type Day } from '../lib/dates'

export interface LogDay {
  day: Day
  minutes: number
  note?: string
}

interface Props {
  days: LogDay[]
  label: string
  /** Animate the bars once when the log first appears. */
  draw?: boolean
  className?: string
}

/**
 * One bar per day, missed days included. Point, drag or use the arrow keys to read a day.
 * It is a single slider-like control, because one tab stop per day would be unusable.
 */
export function PracticeLog({ days, label, draw, className = 'h-44' }: Props) {
  const last = days.length - 1
  const [selected, setSelected] = useState(() => {
    const i = days.findLastIndex((d) => d.minutes > 0)
    return i < 0 ? last : i
  })
  const index = Math.min(selected, last)
  const current = days[index]
  const max = Math.max(30, ...days.map((d) => d.minutes))

  const firstStudied = days.findIndex((d) => d.minutes > 0)

  function describe(d: LogDay) {
    if (d.minutes > 0) return `${d.minutes} min${d.note ? `, ${d.note}` : ''}`
    if (index === last) return 'Nothing yet today'
    return firstStudied < 0 || index < firstStudied ? 'No study recorded' : 'Missed'
  }

  function fromPointer(e: PointerEvent<HTMLDivElement>) {
    const bar = (e.target as Element).closest<HTMLElement>('[data-i]')
    if (bar) return setSelected(Number(bar.dataset.i))
    const el = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-i]')
    if (el && e.currentTarget.contains(el)) setSelected(Number(el.dataset.i))
  }

  function onKeyDown(e: KeyboardEvent) {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowDown: -7, ArrowUp: 7, Home: -last, End: last }[e.key]
    if (step === undefined) return
    e.preventDefault()
    setSelected(Math.min(last, Math.max(0, index + step)))
  }

  return (
    <div>
      <p className="flex flex-wrap gap-x-4 text-sm" aria-hidden="true">
        <span className="font-semibold">{formatLong(current.day)}</span>
        <span className="text-quiet">{describe(current)}</span>
      </p>
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={index}
        aria-valuetext={`${formatLong(current.day)}: ${describe(current)}`}
        onPointerMove={fromPointer}
        onPointerDown={fromPointer}
        onKeyDown={onKeyDown}
        className={`mt-3 flex touch-pan-y items-end border-b border-ink ${draw ? 'log-draw' : ''} ${className}`}
      >
        {days.map((d, i) => (
          <div
            key={d.day}
            data-i={i}
            className={`h-full flex-1 items-end px-px sm:px-[2px] ${i < days.length - 42 ? 'hidden sm:flex' : 'flex'}`}
          >
            <div
              className={`log-bar w-full ${d.minutes === 0 ? (i === index ? 'bg-ink' : 'bg-edge') : i === index ? 'bg-ink' : 'bg-green'}`}
              style={{ height: d.minutes ? `${(d.minutes / max) * 100}%` : '3px', animationDelay: draw ? `${i * 7}ms` : undefined }}
            />
          </div>
        ))}
      </div>
      <p className="mt-2 flex justify-between text-sm text-quiet">
        <span className="hidden sm:inline">{formatShort(days[0].day)}</span>
        <span className="sm:hidden">{formatShort(days[Math.max(0, days.length - 42)].day)}</span>
        <span>Today</span>
      </p>
    </div>
  )
}
