import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { button } from '../components/button'
import { CourseFigure } from '../components/CourseFigure'
import { Icon } from '../components/Icon'
import { LessonTicks } from '../components/LessonTicks'
import { SaveButton } from '../components/SaveButton'
import { courseLessons, courseMinutes, getCourse, paths } from '../data/catalog'
import type { Course } from '../data/types'
import { lessonKey } from '../lib/account'
import { formatMinutes, formatPrice, plural } from '../lib/format'
import { courseProgress, resumeLesson } from '../lib/progress'
import { enroll, leaveCourse, recordView, useAccount } from '../lib/store'
import { toast } from '../lib/toast'
import { usePageTitle } from '../lib/usePageTitle'
import { NotFound } from './NotFound'

export function CourseDetails() {
  const course = getCourse(useParams().courseId)
  return course ? <Details key={course.id} course={course} /> : <NotFound what="course" />
}

function Enrollment({ course }: { course: Course }) {
  const account = useAccount()
  const navigate = useNavigate()
  const progress = courseProgress(account, course)

  if (!(course.id in account.enrolled)) {
    return (
      <>
        <p className="text-xl font-semibold">{formatPrice(course.price)}</p>
        <button
          type="button"
          className={button('primary', 'mt-4 w-full')}
          onClick={() => {
            enroll(course.id)
            toast(`Enrolled in ${course.title}`)
            navigate(`/courses/${course.id}/lessons/${resumeLesson(account, course)}`)
          }}
        >
          Enroll and start
        </button>
        <p className="mt-3 text-sm text-quiet">
          {course.price > 0 ? 'This is a demo, so no payment is taken.' : 'Free, with every lesson and the quiz included.'}
        </p>
      </>
    )
  }

  return (
    <>
      <p className="mb-3 flex justify-between font-semibold">
        <span>{progress.next ? 'In progress' : 'Completed'}</span>
        <span className="font-normal text-quiet">{progress.done} of {progress.total} lessons</span>
      </p>
      <LessonTicks done={progress.done} total={progress.total} />
      <Link to={progress.next ? `/courses/${course.id}/lessons/${resumeLesson(account, course)}` : `/courses/${course.id}/quiz`} className={button('primary', 'mt-5 w-full')}>
        {!progress.next ? 'Take the quiz' : progress.done ? 'Continue learning' : 'Start the first lesson'}
      </Link>
      <button
        type="button"
        className="link mt-3 min-h-11 text-sm text-quiet"
        onClick={() => {
          leaveCourse(course.id)
          toast('You left the course. Your progress is kept.', () => enroll(course.id))
        }}
      >
        Leave this course
      </button>
    </>
  )
}

function Details({ course }: { course: Course }) {
  usePageTitle(course.title)
  useEffect(() => recordView(course.id), [course.id])
  const { enrolled, completed } = useAccount()
  const isEnrolled = course.id in enrolled
  const lessons = courseLessons(course)
  const inPaths = paths.filter((p) => p.courseIds.includes(course.id))

  const facts = [
    ['Level', course.level],
    ['Duration', formatMinutes(courseMinutes(course))],
    ['Lessons', `${lessons.length}, in ${plural(course.modules.length, 'module')}`],
    ['Quiz', '5 questions'],
  ]

  return (
    <div className="wrap pt-6 md:pt-10">
      <Link to={`/courses?category=${course.category}`} className="inline-flex min-h-11 items-center gap-1.5 text-quiet hover:text-ink">
        <Icon name="left" className="size-4" /> {course.category}
      </Link>
      <div className="mt-2 grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_22rem]">
        <header>
          <h1 className="text-[2.25rem] leading-[1.08] md:text-3xl">{course.title}</h1>
          <p className="mt-4 max-w-[48ch] text-lg text-quiet">{course.summary}</p>
        </header>

        <aside className="lg:row-span-2">
          <div className="lg:sticky lg:top-24">
            <CourseFigure course={course} />
            <div className="mt-5"><Enrollment course={course} /></div>
            <dl className="mt-4 border-t border-line">
              {facts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-line py-2.5"><dt className="text-quiet">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <div className="mt-2"><SaveButton course={course} labeled /></div>
          </div>
        </aside>

        <div className="grid gap-14">
          <section>
            <h2 className="text-xl">Overview</h2>
            <p className="mt-3 max-w-[62ch] text-[1.0625rem]">{course.overview}</p>
          </section>

          <section>
            <h2 className="text-xl">What you will be able to do</h2>
            <ul className="mt-4 grid gap-x-10 gap-y-3 sm:grid-cols-2">
              {course.objectives.map((o) => (
                <li key={o} className="flex gap-3"><Icon name="check" className="mt-1 size-4 text-green" />{o}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl">Curriculum</h2>
            {isEnrolled ? null : <p className="mt-2 text-quiet">The first lesson is open to everyone. Enroll to open the rest.</p>}
            <div className="mt-6 grid gap-8">
              {course.modules.map((m, i) => (
                <div key={m.title}>
                  <h3 className="flex justify-between gap-4 border-b border-ink pb-2">
                    <span>Module {i + 1}: {m.title}</span>
                    <span className="text-sm leading-6 font-normal tracking-normal text-quiet">{formatMinutes(m.lessons.reduce((n, l) => n + l.minutes, 0))}</span>
                  </h3>
                  <ul>
                    {m.lessons.map((l) => {
                      const open = isEnrolled || l.id === 'l1'
                      const done = Boolean(completed[lessonKey(course.id, l.id)])
                      const row = (
                        <>
                          <span className="grid w-5 shrink-0 place-items-center">
                            {done ? <><Icon name="check" className="size-4 text-green" /><span className="sr-only">Completed:</span></> : <span aria-hidden="true" className="size-1.5 bg-edge" />}
                          </span>
                          <span className="min-w-0 flex-1">{l.title}</span>
                          {!isEnrolled && open ? <span className="text-sm font-semibold text-green">Open lesson</span> : null}
                          <span className="w-14 text-right text-sm text-quiet">{l.minutes} min</span>
                        </>
                      )
                      const look = 'flex min-h-12 items-center gap-3 border-b border-line py-2'
                      return (
                        <li key={l.id}>
                          {open ? (
                            <Link to={`/courses/${course.id}/lessons/${l.id}`} className={`${look} hover:bg-white`}>{row}</Link>
                          ) : (
                            <div className={`${look} text-quiet`}>{row}</div>
                          )}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl">Your instructor</h2>
            <p className="mt-4 text-lg font-semibold">{course.instructor.name}</p>
            <p className="text-quiet">{course.instructor.role}</p>
            <p className="mt-3 max-w-[62ch]">{course.instructor.bio}</p>
          </section>

          {inPaths.length > 0 ? (
            <section>
              <h2 className="text-xl">Part of a path</h2>
              {inPaths.map((p) => (
                <p key={p.id} className="mt-3 max-w-[62ch]">
                  <Link to={`/paths/${p.id}`} className="link font-semibold">{p.title}</Link>
                  <span className="text-quiet">, course {p.courseIds.indexOf(course.id) + 1} of {p.courseIds.length}</span>
                </p>
              ))}
            </section>
          ) : null}
        </div>
      </div>
    </div>
  )
}
