import { use, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { button } from '../components/button'
import { Icon } from '../components/Icon'
import { LessonTicks } from '../components/LessonTicks'
import { RichText } from '../components/RichText'
import { courseLessons, getCourse } from '../data/catalog'
import type { Course, LessonMeta } from '../data/types'
import { lessonKey } from '../lib/account'
import { loadContent } from '../lib/content'
import { formatPrice } from '../lib/format'
import { courseProgress } from '../lib/progress'
import { enroll, openLesson, setLessonDone, setPrefs, useAccount } from '../lib/store'
import { toast } from '../lib/toast'
import { usePageTitle } from '../lib/usePageTitle'
import { NotFound } from './NotFound'

export function Lesson() {
  const { courseId, lessonId } = useParams()
  const course = getCourse(courseId)
  const { enrolled } = useAccount()
  if (!course) return <NotFound what="course" />
  const index = courseLessons(course).findIndex((l) => l.id === lessonId)
  if (index < 0) return <NotFound what="lesson" />
  if (index > 0 && !(course.id in enrolled)) return <Locked course={course} />
  return <LessonView course={course} index={index} />
}

function Locked({ course }: { course: Course }) {
  usePageTitle(course.title)
  return (
    <div className="wrap min-h-[50vh] pt-16">
      <h1 className="text-2xl">Enroll to open this lesson</h1>
      <p className="mt-3 max-w-[52ch] text-quiet">
        The first lesson of {course.title} is open to everyone. The rest open when you enroll
        {course.price ? ` (${formatPrice(course.price)}, though no payment is taken in this demo)` : ', which is free'}.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className={button()} onClick={() => { enroll(course.id); toast(`Enrolled in ${course.title}`) }}>Enroll</button>
        <Link to={`/courses/${course.id}`} className={button('secondary')}>About the course</Link>
      </div>
    </div>
  )
}

function Contents({ course, current }: { course: Course; current: string }) {
  const { completed, enrolled } = useAccount()
  const isEnrolled = course.id in enrolled
  const row = 'flex min-h-11 items-center gap-2.5 py-1.5 pr-2'
  return (
    <nav aria-label="Lessons" className="grid gap-6">
      {course.modules.map((m) => (
        <div key={m.title}>
          <h2 className="pb-1 text-sm tracking-normal text-quiet">{m.title}</h2>
          <ul>
            {m.lessons.map((l) => {
              const done = Boolean(completed[lessonKey(course.id, l.id)])
              const inner = (
                <>
                  <span className="grid w-4 shrink-0 place-items-center">
                    {done ? <Icon name="check" className="size-4 text-green" /> : <span aria-hidden="true" className="size-1.5 bg-edge" />}
                  </span>
                  <span>{l.title}</span>
                  {done ? <span className="sr-only">(completed)</span> : null}
                </>
              )
              return (
                <li key={l.id}>
                  {isEnrolled || l.id === 'l1' ? (
                    <Link to={`/courses/${course.id}/lessons/${l.id}`} aria-current={l.id === current ? 'page' : undefined} className={`${row} ${l.id === current ? 'font-semibold' : 'text-quiet hover:text-ink'}`}>{inner}</Link>
                  ) : (
                    <span className={`${row} text-quiet`}>{inner}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}

function LessonView({ course, index }: { course: Course; index: number }) {
  const account = useAccount()
  const navigate = useNavigate()
  const lessons = courseLessons(course)
  const lesson = lessons[index]
  const content = use(loadContent(course.category))[course.id].lessons[index]
  const progress = courseProgress(account, course)
  const isEnrolled = course.id in account.enrolled
  const done = Boolean(account.completed[lessonKey(course.id, lesson.id)])
  const large = account.prefs.lessonText === 'large'
  const previous = lessons[index - 1]
  const next: LessonMeta | undefined = lessons[index + 1]
  const href = (l: LessonMeta) => `/courses/${course.id}/lessons/${l.id}`

  usePageTitle(`${lesson.title}, ${course.title}`)
  useEffect(() => { if (isEnrolled) openLesson(course.id, lesson.id) }, [course.id, lesson.id, isEnrolled])

  function complete() {
    if (!isEnrolled) {
      enroll(course.id)
      toast(`Enrolled in ${course.title}`)
    }
    setLessonDone(course.id, lesson.id, true)
    if (next) navigate(href(next))
  }

  return (
    <div className="wrap pt-6 md:pt-10">
      <Link to={`/courses/${course.id}`} className="inline-flex min-h-11 items-center gap-1.5 text-quiet hover:text-ink">
        <Icon name="left" className="size-4" /> {course.title}
      </Link>
      <div className="mt-2 grid gap-x-16 gap-y-8 lg:grid-cols-[15rem_1fr]">
        <aside className="max-lg:hidden">
          <div className="sticky top-24">
            <LessonTicks done={progress.done} total={progress.total} />
            <p className="mt-2 mb-6 text-sm text-quiet">{progress.done} of {progress.total} completed</p>
            <Contents course={course} current={lesson.id} />
          </div>
        </aside>

        <details key={lesson.id} className="group border-y border-line lg:hidden">
          <summary className="flex min-h-14 list-none items-center gap-4 [&::-webkit-details-marker]:hidden">
            <span className="shrink-0 font-semibold">Lesson {index + 1} of {lessons.length}</span>
            <LessonTicks done={progress.done} total={progress.total} className="flex-1" />
            <Icon name="down" className="size-4 transition-transform group-open:rotate-180" />
          </summary>
          <div className="pt-2 pb-5"><Contents course={course} current={lesson.id} /></div>
        </details>

        <article className="max-w-[42rem]">
          <h1 className="text-[2.125rem] leading-[1.1] md:text-3xl">{lesson.title}</h1>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 text-quiet">
            <p>{lesson.minutes} min, including practice</p>
            <button type="button" aria-pressed={large} onClick={() => setPrefs({ lessonText: large ? 'regular' : 'large' })} className="link min-h-11 text-sm">
              {large ? 'Use regular text' : 'Use larger text'}
            </button>
          </div>

          <div className={`mt-6 grid gap-5 ${large ? 'text-[1.3125rem] leading-[1.65]' : 'text-[1.0625rem] leading-[1.7]'}`}>
            {content.body.map((p) =>
              p.startsWith('code:') ? (
                <pre key={p} tabIndex={0} translate="no" className="overflow-x-auto rounded-sm bg-ink px-5 py-4 font-mono text-[0.9375rem] leading-relaxed text-paper">{p.slice(5)}</pre>
              ) : (
                <p key={p}><RichText text={p} /></p>
              ),
            )}
          </div>

          <section className="mt-10 bg-mist px-5 py-6 md:px-7">
            <h2 className="text-lg">Practice</h2>
            <p className={`mt-2 ${large ? 'text-[1.1875rem]' : ''}`}><RichText text={content.practice} /></p>
          </section>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            {done ? (
              <>
                {next ? (
                  <Link to={href(next)} className={button()}>Next: {next.title}</Link>
                ) : (
                  <Link to={`/courses/${course.id}/quiz`} className={button()}>Take the quiz</Link>
                )}
                <button type="button" className="link min-h-11 text-quiet" onClick={() => setLessonDone(course.id, lesson.id, false)}>Mark as not completed</button>
              </>
            ) : (
              <button type="button" className={button('primary', 'max-sm:w-full')} onClick={complete}>
                {!isEnrolled ? 'Enroll and continue' : next ? 'Complete and continue' : 'Complete lesson'}
              </button>
            )}
          </div>

          <div aria-live="polite">
            {done && !progress.next ? (
              <p className="mt-6 max-w-[56ch] text-quiet">You have completed all {progress.total} lessons in this course. The quiz takes about five minutes.</p>
            ) : done && !next && progress.next ? (
              <p className="mt-6 text-quiet">
                This is the last lesson, but you skipped one: <Link to={href(progress.next)} className="link text-ink">{progress.next.title}</Link>.
              </p>
            ) : null}
          </div>

          <nav aria-label="Previous and next lesson" className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-5">
            {previous ? (
              <Link to={href(previous)} className="group min-h-11"><span className="block text-sm text-quiet">Previous</span><span className="font-semibold group-hover:underline">{previous.title}</span></Link>
            ) : <span />}
            {next && isEnrolled ? (
              <Link to={href(next)} className="group min-h-11 text-right"><span className="block text-sm text-quiet">Next</span><span className="font-semibold group-hover:underline">{next.title}</span></Link>
            ) : null}
          </nav>
        </article>
      </div>
    </div>
  )
}
