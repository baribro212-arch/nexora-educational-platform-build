import { describe, expect, it } from 'vitest'
import { courseLessons, courses, featuredIds, getCourse, paths } from '../data/catalog'
import { sampleAccount, sampleActivity, shiftAccount } from './account'
import { findCourse, findPassage, findStudyTopic, readIntent } from './assistant'
import { loadAllContent } from './content'
import { addDays, daysBetween, toDate } from './dates'
import { buildPlan } from './planner'
import { courseProgress, currentStreak, longestStreak, resumeLesson, weekOf } from './progress'

const now = '2026-03-10'

describe('content', async () => {
  const content = await loadAllContent()
  it('covers every lesson and quiz in the catalog', () => {
    expect(Object.keys(content).sort()).toEqual(courses.map((c) => c.id).sort())
    for (const c of courses) {
      expect(content[c.id].lessons).toHaveLength(courseLessons(c).length)
      expect(content[c.id].quiz).toHaveLength(5)
      for (const q of content[c.id].quiz) expect(new Set(q.options).size).toBe(4)
    }
  })
  it('refers only to courses that exist', () => {
    for (const id of [...featuredIds, ...paths.flatMap((p) => p.courseIds)]) expect(getCourse(id)).toBeDefined()
  })

  it.each([
    ['Explain the median', 'statistics-clear', 'l1'],
    ['What does HTTPS protect?', 'how-the-web-works', 'l4'],
    ['what is a derivative?', 'calculus-change', 'l2'],
    ['How do I join tables?', 'sql-data', 'l5'],
    ['what is an eigenvector', 'linear-algebra', 'l6'],
    ['phases of the moon', 'night-sky', 'l4'],
    ['what is break-even', 'pricing-product', 'l2'],
  ])('answers "%s" from the right lesson', (q, courseId, lessonId) => {
    expect(findPassage(q, content)).toMatchObject({ courseId, lessonId })
  })
  it.each(['Who won the 1998 World Cup?', 'asdf qwerty', '???', 'best pizza in Naples'])('admits it cannot answer "%s"', (q) => {
    expect(findPassage(q, content)).toBeNull()
  })
})

describe('assistant intents', () => {
  it('tells requests apart', () => {
    expect(readIntent('Quiz me on typography')).toBe('practice')
    expect(readIntent('Create a study plan')).toBe('plan')
    expect(readIntent('What is a median?')).toBe('ask')
  })
  it('finds the course in a request', () => {
    expect(findCourse('Quiz me on typography')?.id).toBe('typography-fundamentals')
    expect(findCourse('practice questions about SQL')?.id).toBe('sql-data')
    expect(findCourse('quiz me')).toBeNull()
  })
  it('knows a few study topics', () => {
    expect(findStudyTopic('How do I remember what I study?')).not.toBeNull()
    expect(findStudyTopic('What is a codon?')).toBeNull()
  })
})

describe('streaks', () => {
  const on = (...ago: number[]) => Object.fromEntries(ago.map((n) => [addDays(now, -n), 10]))
  it('counts back from today, or from yesterday if today is still open', () => {
    expect(currentStreak(on(0, 1, 2, 4), now)).toBe(3)
    expect(currentStreak(on(1, 2), now)).toBe(2)
    expect(currentStreak(on(2, 3), now)).toBe(0)
    expect(currentStreak({}, now)).toBe(0)
  })
  it('finds the longest run', () => {
    expect(longestStreak(on(0, 1, 5, 6, 7, 8))).toBe(4)
    expect(longestStreak({})).toBe(0)
  })
  it('crosses daylight saving changes', () => {
    expect(daysBetween('2026-03-01', '2026-04-01')).toBe(31)
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
  })
})

describe('sample account', () => {
  const a = sampleAccount(now)
  it('has study time on every day a lesson was completed', () => {
    for (const day of Object.values(a.completed)) expect(a.activity[day], day).toBeGreaterThan(0)
  })
  it('records at least the minutes of the lessons completed that day', () => {
    for (const [key, day] of Object.entries(a.completed)) {
      const [courseId, lessonId] = key.split('/')
      const lesson = courseLessons(getCourse(courseId)!).find((l) => l.id === lessonId)!
      expect(a.activity[day], key).toBeGreaterThanOrEqual(lesson.minutes)
    }
  })
  it('has a streak and resumes at the next lesson', () => {
    expect(currentStreak(a.activity, now)).toBe(9)
    expect(resumeLesson(a, getCourse('typography-fundamentals')!)).toBe('l5')
    expect(courseProgress(a, getCourse('python-everyday')!).next).toBeUndefined()
  })
  it('stays current when dates are shifted', () => {
    expect(shiftAccount(a, now, addDays(now, 40)).activity).toEqual(sampleActivity(addDays(now, 40)))
  })
  it('returns seven days', () => {
    const week = weekOf(a.activity, now)
    expect(week).toHaveLength(7)
    expect(week[6].day).toBe(now)
  })
})

describe('study plan', () => {
  const lessons = courseLessons(getCourse('sql-data')!)
  it('schedules every minute on allowed days within the daily limit', () => {
    const plan = buildPlan({ lessons, minutesPerDay: 15, weekdays: [1, 3, 5], start: now })
    const study = plan.slice(0, -1)
    const total = study.flatMap((s) => s.items).reduce((n, i) => n + i.minutes, 0)
    expect(total).toBe(lessons.reduce((n, l) => n + l.minutes, 0))
    for (const s of plan) {
      expect([1, 3, 5]).toContain(toDate(s.day).getDay())
      expect(s.items.reduce((n, i) => n + i.minutes, 0)).toBeLessThanOrEqual(15)
      expect(s.items.length).toBeGreaterThan(0)
    }
  })
  it('returns nothing without days', () => {
    expect(buildPlan({ lessons, minutesPerDay: 15, weekdays: [], start: now })).toEqual([])
  })
})
