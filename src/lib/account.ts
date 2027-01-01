import type { Category } from '../data/types'
import { addDays, daysBetween, type Day } from './dates'

export interface Goal {
  id: string
  text: string
  due: Day
  done: boolean
}

export interface Attempt {
  courseId: string
  correct: number
  total: number
  seconds: number
  day: Day
}

export interface PlanSession {
  day: Day
  items: { lessonId: string | null; title: string; minutes: number; note?: string }[]
}

export type ChatMessage = { id: string } & (
  | { role: 'user'; text: string }
  | { role: 'assistant'; kind: 'text'; text: string[] }
  | { role: 'assistant'; kind: 'passage'; courseId: string; lessonId: string; text: string[] }
  | { role: 'assistant'; kind: 'practice'; courseId: string; questions: number[]; picks: Record<number, string> }
  | { role: 'assistant'; kind: 'plan'; courseId: string; sessions: PlanSession[]; saved: boolean }
)

export interface Preferences {
  dailyTarget: number
  lessonText: 'regular' | 'large'
  catalogSort: string
  interests: Category[]
}

export interface Account {
  name: string
  email: string
  enrolled: Record<string, Day>
  /** Keyed "courseId/lessonId". */
  completed: Record<string, Day>
  /** Minutes studied per day. */
  activity: Record<Day, number>
  favorites: string[]
  recent: { courseId: string; day: Day }[]
  /** The lesson last opened in each course. */
  lastLesson: Record<string, string>
  attempts: Attempt[]
  goals: Goal[]
  chat: ChatMessage[]
  prefs: Preferences
}

export const lessonKey = (courseId: string, lessonId: string) => `${courseId}/${lessonId}`

export function emptyAccount(name: string, email: string, prefs: Partial<Preferences> = {}): Account {
  return {
    name,
    email,
    enrolled: {},
    completed: {},
    activity: {},
    favorites: [],
    recent: [],
    lastLesson: {},
    attempts: [],
    goals: [],
    chat: [],
    prefs: { dailyTarget: 20, lessonText: 'regular', catalogSort: 'featured', interests: [], ...prefs },
  }
}

/* ---------- The sample account ---------- */

/** Twelve weeks of minutes per day, oldest first. The last entry is today. */
export const SAMPLE_MINUTES = [
  14, 16, 0, 18, 12, 0, 0, 22, 14, 10, 16, 0, 24, 0, 20, 12, 0, 18, 20, 14, 0,
  22, 10, 12, 0, 16, 26, 0, 0, 0, 13, 18, 12, 15, 0, 20, 24, 16, 0, 14, 12, 0,
  18, 28, 14, 0, 20, 16, 12, 22, 0, 15, 18, 0, 24, 13, 10, 0, 19, 30, 0, 16, 14,
  21, 0, 18, 12, 26, 15, 0, 0, 12, 20, 0, 18, 25, 14, 22, 15, 28, 12, 24, 16, 0,
]

/** [course, days ago for each completed lesson, in lesson order] */
const SAMPLE_LESSONS: [string, number[]][] = [
  ['python-everyday', [83, 80, 76, 73, 71, 65]],
  ['writing-at-work', [64, 62, 58, 57, 53, 48]],
  ['night-sky', [47, 44, 40, 37, 35, 32]],
  ['spanish-first', [25]],
  ['statistics-clear', [29, 24, 20]],
  ['typography-fundamentals', [12, 9, 6, 2]],
]

/** What the sample learner was studying on a given day, used by the home page. */
export function sampleSubject(daysAgo: number): string {
  if (daysAgo > 64) return 'python-everyday'
  if (daysAgo > 47) return 'writing-at-work'
  if (daysAgo > 30) return 'night-sky'
  if (daysAgo > 12) return 'statistics-clear'
  return 'typography-fundamentals'
}

export function sampleActivity(now: Day): Record<Day, number> {
  const last = SAMPLE_MINUTES.length - 1
  return Object.fromEntries(
    SAMPLE_MINUTES.map((m, i) => [addDays(now, i - last), m] as const).filter(([, m]) => m > 0),
  )
}

export function sampleAccount(now: Day): Account {
  const ago = (n: number) => addDays(now, -n)
  const a = emptyAccount('Alex Morgan', 'alex@nexora.example')
  for (const [courseId, days] of SAMPLE_LESSONS) {
    a.enrolled[courseId] = ago(days[0])
    days.forEach((d, i) => (a.completed[lessonKey(courseId, `l${i + 1}`)] = ago(d)))
    a.lastLesson[courseId] = `l${Math.min(days.length + 1, 6)}`
  }
  a.activity = sampleActivity(now)
  a.favorites = ['sql-data', 'color-that-works', 'calculus-change']
  a.recent = [
    { courseId: 'typography-fundamentals', day: ago(1) },
    { courseId: 'color-that-works', day: ago(3) },
    { courseId: 'sql-data', day: ago(4) },
    { courseId: 'statistics-clear', day: ago(8) },
  ]
  a.attempts = [
    { courseId: 'night-sky', correct: 5, total: 5, seconds: 96, day: ago(31) },
    { courseId: 'writing-at-work', correct: 4, total: 5, seconds: 118, day: ago(48) },
    { courseId: 'python-everyday', correct: 4, total: 5, seconds: 131, day: ago(65) },
  ]
  a.goals = [
    { id: 'g1', text: 'Say the Spanish greeting aloud every morning this week', due: addDays(now, 2), done: false },
    { id: 'g2', text: 'Finish Typography fundamentals', due: addDays(now, 5), done: false },
    { id: 'g3', text: 'Read the lesson on margins of error', due: addDays(now, 11), done: false },
  ]
  return a
}

/** Moves every date in an account, so that the sample account always looks current. */
export function shiftAccount(a: Account, from: Day, to: Day): Account {
  const n = daysBetween(from, to)
  if (n === 0) return a
  const move = (d: Day) => addDays(d, n)
  const moveValues = (r: Record<string, Day>) =>
    Object.fromEntries(Object.entries(r).map(([k, d]) => [k, move(d)]))
  return {
    ...a,
    enrolled: moveValues(a.enrolled),
    completed: moveValues(a.completed),
    activity: Object.fromEntries(Object.entries(a.activity).map(([d, m]) => [move(d), m])),
    recent: a.recent.map((r) => ({ ...r, day: move(r.day) })),
    attempts: a.attempts.map((r) => ({ ...r, day: move(r.day) })),
    goals: a.goals.map((g) => ({ ...g, due: move(g.due) })),
  }
}
