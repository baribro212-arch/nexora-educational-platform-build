import { Link } from 'react-router-dom'
import { courseLessons, courseMinutes } from '../data/catalog'
import type { Course } from '../data/types'
import { formatMinutes, formatPrice, plural } from '../lib/format'
import { useAccount } from '../lib/store'
import { CourseFigure } from './CourseFigure'
import { SaveButton } from './SaveButton'

export function CourseFacts({ course, className = '' }: { course: Course; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-4 text-sm text-quiet ${className}`}>
      <li>{course.level}</li>
      <li>{plural(courseLessons(course).length, 'lesson')}</li>
      <li>{formatMinutes(courseMinutes(course))}</li>
    </ul>
  )
}

export function CourseCard({ course }: { course: Course }) {
  const enrolled = course.id in useAccount().enrolled
  return (
    <article className="group relative grid grid-cols-[6.5rem_1fr] content-start gap-x-4 max-sm:border-b max-sm:border-line max-sm:pb-7 sm:grid-cols-1 sm:grid-rows-[auto_1fr]">
      <CourseFigure course={course} className="max-sm:aspect-square" />
      <div className="flex min-w-0 flex-col">
        <div className="flex items-start justify-between gap-3 max-sm:-mt-2 sm:mt-4">
          <h3 className="pt-2 text-lg">
            <Link to={`/courses/${course.id}`} className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline">
              {course.title}
            </Link>
          </h3>
          <div className="relative z-10">
            <SaveButton course={course} />
          </div>
        </div>
        <p className="text-quiet sm:mt-1">{course.summary}</p>
        <div className="mt-auto pt-3 sm:pt-4">
          <p className="text-sm">{course.instructor.name}</p>
          <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4">
            <CourseFacts course={course} />
            <span className="text-sm font-semibold">{enrolled ? 'Enrolled' : formatPrice(course.price)}</span>
          </div>
        </div>
      </div>
    </article>
  )
}

/** A compact row: small figure, title and one line of detail. */
export function CourseRow({ course, detail }: { course: Course; detail: string }) {
  return (
    <div className="group relative flex items-center gap-4">
      <div className="w-24 shrink-0">
        <CourseFigure course={course} />
      </div>
      <div className="min-w-0">
        <h3 className="leading-snug">
          <Link to={`/courses/${course.id}`} className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline">
            {course.title}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm text-quiet">{detail}</p>
      </div>
    </div>
  )
}
