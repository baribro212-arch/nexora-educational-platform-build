import { courseLessons } from '../data/catalog'
import type { Course, LessonMeta } from '../data/types'
import { lessonKey, type Account } from './account'
import { addDays, type Day } from './dates'

export interface CourseProgress {
  done: number
  total: number
  /** The first lesson not yet completed, if any. */
  next: LessonMeta | undefined
  minutesLeft: number
}

export function courseProgress(a: Pick<Account, 'completed'>, course: Course): CourseProgress {
  const lessons = courseLessons(course)
  const left = lessons.filter((l) => !a.completed[lessonKey(course.id, l.id)])
  return {
    done: lessons.length - left.length,
    total: lessons.length,
    next: left[0],
    minutesLeft: left.reduce((n, l) => n + l.minutes, 0),
  }
}

/** Where "Continue" should lead: the last opened lesson if unfinished, else the next unfinished one. */
export function resumeLesson(a: Account, course: Course): string {
  const last = a.lastLesson[course.id]
  if (last && !a.completed[lessonKey(course.id, last)]) return last
  return courseProgress(a, course).next?.id ?? 'l1'
}

/** Consecutive days with study. Today counts once studied, but does not break the streak before that. */
export function currentStreak(activity: Record<Day, number>, now: Day): number {
  let day = activity[now] ? now : addDays(now, -1)
  let n = 0
  while (activity[day]) {
    n++
    day = addDays(day, -1)
  }
  return n
}

export function longestStreak(activity: Record<Day, number>): number {
  let best = 0
  for (const day of Object.keys(activity)) {
    if (activity[addDays(day, -1)]) continue
    let n = 0
    for (let d = day; activity[d]; d = addDays(d, 1)) n++
    best = Math.max(best, n)
  }
  return best
}

/** Seven days, oldest first, ending `weeksAgo` weeks before today. */
export function weekOf(activity: Record<Day, number>, now: Day, weeksAgo = 0) {
  return Array.from({ length: 7 }, (_, i) => {
    const day = addDays(now, i - 6 - weeksAgo * 7)
    return { day, minutes: activity[day] ?? 0 }
  })
}
