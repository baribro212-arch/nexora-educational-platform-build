/** Dates are stored as local calendar days, "YYYY-MM-DD". */
export type Day = string

export function toDay(d: Date): Day {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

export const today = (): Day => toDay(new Date())

export function toDate(day: Day): Date {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function addDays(day: Day, n: number): Day {
  const d = toDate(day)
  d.setDate(d.getDate() + n)
  return toDay(d)
}

export function daysBetween(from: Day, to: Day): number {
  return Math.round((toDate(to).getTime() - toDate(from).getTime()) / 86_400_000)
}

const short = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' })
const long = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'short' })

export const formatShort = (day: Day) => short.format(toDate(day))
export const formatLong = (day: Day) => long.format(toDate(day))
export const formatWeekday = (day: Day) => weekday.format(toDate(day))

export function formatDue(due: Day, now: Day = today()): string {
  const n = daysBetween(now, due)
  if (n === 0) return 'Due today'
  if (n === 1) return 'Due tomorrow'
  if (n === -1) return 'Was due yesterday'
  if (n < 0) return `Was due ${formatShort(due)}`
  return n < 7 ? `Due ${weekday.format(toDate(due))}, ${formatShort(due)}` : `Due ${formatShort(due)}`
}

export function formatAgo(day: Day, now: Day = today()): string {
  const n = daysBetween(day, now)
  if (n <= 0) return 'Today'
  if (n === 1) return 'Yesterday'
  return n < 7 ? `${n} days ago` : formatShort(day)
}
