import { studyTopics } from '../data/assistant'
import { courseLessons, courses } from '../data/catalog'
import type { Course, CourseContent } from '../data/types'

/*
 * The demo assistant. It is a keyword search over NEXORA's own lessons plus a few
 * prepared answers about studying. No AI service is involved, and the interface says so.
 */

const STOPWORDS = new Set(
  'a an and are as at be between by can could difference do does explain for from give have help how i in is it its learn like me mean means my of on or please should show so tell than that the them there this to understand us was we what when where which who why will with work works would you your about'.split(' '),
)

const stem = (w: string) => (w.length > 3 ? w.replace(/(?<=[^s])s$/, '') : w)

export function keywords(text: string): string[] {
  const words = text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .match(/[a-z0-9]+/g)
  return [...new Set((words ?? []).filter((w) => w.length > 1 && !STOPWORDS.has(w)).map(stem))]
}

const countIn = (word: string, text: string) => keywordsList(text).filter((w) => w === word).length
const listCache = new Map<string, string[]>()
function keywordsList(text: string): string[] {
  let list = listCache.get(text)
  if (!list) {
    list = (text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9]+/g) ?? []).map(stem)
    listCache.set(text, list)
  }
  return list
}

export interface Passage {
  courseId: string
  lessonId: string
  text: string[]
}

/** The lesson that best matches a question, or null if nothing matches well enough. */
export function findPassage(question: string, content: Record<string, CourseContent>): Passage | null {
  const words = keywords(question)
  if (words.length === 0) return null

  const entries = courses.flatMap((course) =>
    courseLessons(course).map((lesson, i) => {
      const body = content[course.id].lessons[i].body.filter((p) => !p.startsWith('code:'))
      return { course, lesson, body, text: body.join(' ') }
    }),
  )
  // Rare words say more about the topic than common ones.
  const weight = new Map(
    words.map((w) => {
      const hits = entries.filter((e) => countIn(w, `${e.lesson.title} ${e.text}`) > 0).length
      return [w, hits ? Math.log(1 + entries.length / hits) : 0]
    }),
  )
  const known = words.filter((w) => weight.get(w)! > 0)
  if (known.length < words.length / 2) return null

  let best = { score: 0, entry: entries[0] }
  for (const entry of entries) {
    let score = 0
    for (const w of known) {
      const hits =
        Math.min(3, countIn(w, entry.text)) + 3 * countIn(w, entry.lesson.title) + countIn(w, entry.course.title)
      score += hits * weight.get(w)!
    }
    if (score > best.score) best = { score, entry }
  }
  if (best.score < 4) return null
  return { courseId: best.entry.course.id, lessonId: best.entry.lesson.id, text: best.entry.body.slice(0, 2) }
}

export function findStudyTopic(question: string): string[] | null {
  const words = keywordsList(question)
  const match = studyTopics.find((t) => t.keywords.some((k) => words.includes(stem(k))))
  return match?.text ?? null
}

/** Finds a course named, even loosely, in a sentence such as "quiz me on typography". */
export function findCourse(text: string): Course | null {
  const words = keywords(text)
  let best: { score: number; course: Course | null } = { score: 0, course: null }
  for (const course of courses) {
    const title = keywordsList(course.title)
    const subject = keywordsList(course.category)
    const lessons = courseLessons(course).flatMap((l) => keywordsList(l.title))
    const score = words.reduce(
      (n, w) => n + (title.includes(w) ? 3 : 0) + (subject.includes(w) ? 1 : 0) + (lessons.includes(w) ? 1 : 0),
      0,
    )
    if (score > best.score) best = { score, course }
  }
  return best.course
}

export type Intent = 'practice' | 'plan' | 'ask'

export function readIntent(text: string): Intent {
  if (/\b(quiz|test) me\b|\b(practice|sample|quiz) questions?\b/i.test(text)) return 'practice'
  if (/\b(study|learning|weekly) (plan|schedule)\b|\b(make|create|build) (me )?a (plan|schedule)\b/i.test(text)) return 'plan'
  return 'ask'
}
