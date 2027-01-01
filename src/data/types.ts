export const CATEGORIES = [
  'Technology',
  'Business',
  'Design',
  'Languages',
  'Mathematics',
  'Science',
] as const
export type Category = (typeof CATEGORIES)[number]

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'] as const
export type Level = (typeof LEVELS)[number]

export interface LessonMeta {
  id: string
  title: string
  /** Reading plus the practice task, in minutes. */
  minutes: number
}

export interface Module {
  title: string
  lessons: LessonMeta[]
}

export interface Instructor {
  name: string
  role: string
  bio: string
}

export interface Course {
  id: string
  title: string
  category: Category
  level: Level
  /** US dollars. 0 means free. */
  price: number
  summary: string
  overview: string
  objectives: string[]
  instructor: Instructor
  modules: Module[]
  /** Used for the "Newest" sort. */
  published: string
}

export interface LessonContent {
  body: string[]
  practice: string
}

export interface QuizQuestion {
  q: string
  /** The first option is the correct one. Options are shuffled when shown. */
  options: [string, string, string, string]
  why: string
}

export interface CourseContent {
  /** In the same order as the lessons in the catalog. */
  lessons: LessonContent[]
  quiz: QuizQuestion[]
}

export interface LearningPath {
  id: string
  title: string
  summary: string
  outcome: string
  courseIds: string[]
}
