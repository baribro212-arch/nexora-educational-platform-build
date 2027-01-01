import type { LessonMeta } from '../data/types'
import type { PlanSession } from './account'
import { addDays, toDate, type Day } from './dates'

interface PlanInput {
  lessons: LessonMeta[]
  minutesPerDay: number
  /** 0 is Sunday, as in Date.getDay(). */
  weekdays: number[]
  start: Day
}

/** Spaces lessons over the chosen weekdays. Lessons longer than a session continue on the next one. */
export function buildPlan({ lessons, minutesPerDay, weekdays, start }: PlanInput): PlanSession[] {
  if (weekdays.length === 0 || minutesPerDay <= 0) return []
  const sessions: PlanSession[] = []
  let day = start

  const nextSession = () => {
    while (!weekdays.includes(toDate(day).getDay())) day = addDays(day, 1)
    sessions.push({ day, items: [] })
    day = addDays(day, 1)
    return minutesPerDay
  }

  let room = 0
  for (const lesson of lessons) {
    let left = lesson.minutes
    while (left > 0) {
      // Do not open a lesson for only the last few minutes of a session.
      if (room < Math.min(5, left)) room = nextSession()
      const minutes = Math.min(left, room)
      const started = left < lesson.minutes
      sessions.at(-1)!.items.push({
        lessonId: lesson.id,
        title: lesson.title,
        minutes,
        note: started ? 'continued' : minutes < lesson.minutes ? 'first part' : undefined,
      })
      left -= minutes
      room -= minutes
    }
  }
  nextSession()
  sessions.at(-1)!.items.push({ lessonId: null, title: 'Course quiz and review', minutes: Math.min(10, minutesPerDay) })
  return sessions
}
