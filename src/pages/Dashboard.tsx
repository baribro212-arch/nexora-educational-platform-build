import { lazy, Suspense, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { button } from '../components/button'
import { CourseRow } from '../components/CourseCard'
import { CourseFigure } from '../components/CourseFigure'
import { Icon } from '../components/Icon'
import { LearningNav } from '../components/Layout'
import { LessonTicks } from '../components/LessonTicks'
import { PracticeLog } from '../components/PracticeLog'
import { EmptyState } from '../components/States'
import { courseLessons, courses, getCourse } from '../data/catalog'
import { CATEGORIES, type Course } from '../data/types'
import { addDays, formatAgo, formatDue, today } from '../lib/dates'
import { formatMinutes, formatPrice, plural } from '../lib/format'
import { courseProgress, currentStreak, longestStreak, resumeLesson, weekOf } from '../lib/progress'
import { addGoal, removeGoal, toggleGoal, useAccount, useIsSample } from '../lib/store'
import { toast } from '../lib/toast'
import { usePageTitle } from '../lib/usePageTitle'

// The chart library is large, so it loads after the rest of the dashboard.
const WeekChart = lazy(() => import('../components/WeekChart'))

function greeting() {
  const h = new Date().getHours()
  return h < 5 ? 'Good evening' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

function streakMessage(streak: number, studiedToday: boolean) {
  if (streak === 0) return 'One lesson today starts a new streak.'
  if (studiedToday) return `That is ${plural(streak, 'day')} in a row, including today.`
  return `You have studied ${plural(streak, 'day')} in a row. One lesson today makes it ${streak + 1}.`
}

export function Dashboard() {
  usePageTitle('Your learning')
  const account = useAccount()
  const isSample = useIsSample()
  const now = today()
  const streak = currentStreak(account.activity, now)
  const week = weekOf(account.activity, now)
  const weekMinutes = week.reduce((n, d) => n + d.minutes, 0)

  const mine = Object.entries(account.enrolled)
    .toSorted(([, a], [, b]) => b.localeCompare(a))
    .map(([id]) => getCourse(id)!)
  const active = mine.filter((c) => courseProgress(account, c).next)
  const finished = mine.filter((c) => !courseProgress(account, c).next)
  const recent = account.recent.slice(0, 4).map((r) => ({ course: getCourse(r.courseId)!, day: r.day }))
  const current = recent.map((r) => r.course).find((c) => active.includes(c)) ?? active[0]
  const firstName = account.name.split(' ')[0]

  return (
    <>
      <LearningNav />
      <div className="wrap pt-8 md:pt-12">
        {isSample ? (
          <p className="mb-8 bg-mist px-4 py-3 text-[0.9375rem]">
            You are looking at a sample account with demo data. <Link to="/start" className="link font-semibold">Start your own</Link>
          </p>
        ) : null}

        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <h1 className="text-[2.25rem] leading-[1.08] break-words md:text-3xl">{greeting()}, {firstName}</h1>
            <p className="mt-3 max-w-[42ch] text-lg text-quiet">{streakMessage(streak, Boolean(account.activity[now]))}</p>
          </div>
          {current ? <ContinueCard course={current} /> : null}
        </div>

        <dl className="mt-10 grid grid-cols-2 border-y border-line md:mt-14 md:grid-cols-4">
          {[
            ['Current streak', plural(streak, 'day')],
            ['Last 7 days', formatMinutes(weekMinutes)],
            ['Completed lessons', String(Object.keys(account.completed).length)],
            ['Courses in progress', String(active.length)],
          ].map(([k, v], i) => (
            <div key={k} className={`flex flex-col-reverse justify-end py-5 ${i % 2 ? 'border-l border-line pl-5' : ''} ${i > 1 ? 'border-t border-line md:border-t-0' : ''} ${i === 2 ? 'md:border-l md:pl-5' : ''}`}>
              <dt className="text-sm text-quiet">{k}</dt>
              <dd className="text-xl font-semibold tracking-[-0.02em]">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid gap-x-16 gap-y-14 lg:grid-cols-[1.5fr_1fr]">
          <section>
            <h2 className="text-xl">Courses in progress</h2>
            {active.length > 0 ? (
              <ul className="mt-5 border-t border-line">{active.map((c) => <ActiveCourse key={c.id} course={c} />)}</ul>
            ) : (
              <div className="mt-5">
                <EmptyState title={finished.length ? 'Nothing in progress' : 'No courses yet'} action={<Link to="/courses" className={button()}>Find a course</Link>}>
                  {finished.length ? 'You have finished everything you enrolled in. Pick something new when you are ready.' : 'Courses you enroll in appear here, with the next lesson ready to open.'}
                </EmptyState>
              </div>
            )}
          </section>
          <Goals />
        </div>

        <div className="mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-[1.5fr_1fr]">
          <WeeklyActivity />
          <SubjectProgress />
        </div>

        <section className="mt-16">
          <h2 className="text-xl">Your last twelve weeks</h2>
          <p className="mt-1 mb-6 text-quiet">
            {Object.keys(account.activity).length > 0
              ? `Your longest streak is ${plural(longestStreak(account.activity), 'day')}.`
              : 'Each day you study adds a bar. Yours begins with the first lesson you complete.'}
          </p>
          <PracticeLog
            label="Your practice log, 12 weeks"
            className="h-28"
            days={Array.from({ length: 84 }, (_, i) => { const day = addDays(now, i - 83); return { day, minutes: account.activity[day] ?? 0 } })}
          />
        </section>

        <div className="mt-16 grid gap-x-16 gap-y-14 md:grid-cols-2">
          <section>
            <h2 className="text-xl">Recently viewed</h2>
            {recent.length > 0 ? (
              <ul className="mt-5 grid gap-5">{recent.map((r) => <li key={r.course.id}><CourseRow course={r.course} detail={formatAgo(r.day)} /></li>)}</ul>
            ) : (
              <p className="mt-3 text-quiet">Courses you look at will be listed here.</p>
            )}
          </section>
          <section>
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xl">Saved for later</h2>
              {account.favorites.length > 4 ? <Link to="/courses?saved=1" className="link font-semibold">See all {account.favorites.length}</Link> : null}
            </div>
            {account.favorites.length > 0 ? (
              <ul className="mt-5 grid gap-5">
                {account.favorites.slice(0, 4).map((id) => { const c = getCourse(id)!; return <li key={id}><CourseRow course={c} detail={`${c.level}, ${formatPrice(c.price).toLowerCase()}`} /></li> })}
              </ul>
            ) : (
              <p className="mt-3 text-quiet">Press the bookmark on a course to keep it here.</p>
            )}
          </section>
        </div>

        {finished.length > 0 ? (
          <section className="mt-16">
            <h2 className="text-xl">Completed courses</h2>
            <ul className="mt-4 border-t border-line">
              {finished.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-x-6 border-b border-line py-2">
                  <Link to={`/courses/${c.id}`} className="flex min-h-11 items-center gap-3 font-semibold hover:underline"><Icon name="check" className="size-4 text-green" />{c.title}</Link>
                  <Link to={`/courses/${c.id}/quiz`} className="link shrink-0 py-2">{account.attempts.some((a) => a.courseId === c.id) ? 'Retake quiz' : 'Take quiz'}</Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </>
  )
}

function useResume(course: Course) {
  const account = useAccount()
  const id = resumeLesson(account, course)
  return { lesson: courseLessons(course).find((l) => l.id === id)!, href: `/courses/${course.id}/lessons/${id}` }
}

function ContinueCard({ course }: { course: Course }) {
  const { lesson, href } = useResume(course)
  const started = courseProgress(useAccount(), course).done > 0
  return (
    <section aria-label="Continue learning" className="grid grid-cols-[6.5rem_1fr] items-center gap-5 sm:grid-cols-[13rem_1fr] sm:gap-7">
      <CourseFigure course={course} className="max-sm:aspect-square" />
      <div>
        <p className="text-sm text-quiet">{course.title}</p>
        <h2 className="mt-1 text-xl">{lesson.title}</h2>
        <Link to={href} className={button('primary', 'mt-4')}>{started ? 'Continue' : 'Start'}, {lesson.minutes} min</Link>
      </div>
    </section>
  )
}

function ActiveCourse({ course }: { course: Course }) {
  const progress = courseProgress(useAccount(), course)
  const { lesson, href } = useResume(course)
  return (
    <li className="grid gap-x-6 gap-y-2 border-b border-line py-5 sm:grid-cols-[1fr_9rem] sm:items-center">
      <div>
        <h3><Link to={`/courses/${course.id}`} className="decoration-1 underline-offset-4 hover:underline">{course.title}</Link></h3>
        <p className="text-quiet">Next: <Link to={href} className="link text-ink">{lesson.title}</Link></p>
      </div>
      <div>
        <LessonTicks done={progress.done} total={progress.total} />
        <p className="mt-2 text-sm text-quiet">{progress.done} of {progress.total}, {formatMinutes(progress.minutesLeft)} left</p>
      </div>
    </li>
  )
}

function Goals() {
  const { goals } = useAccount()
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState('')
  const now = today()
  const sorted = goals.toSorted((a, b) => Number(a.done) - Number(b.done) || a.due.localeCompare(b.due))

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const text = String(data.get('goal')).trim()
    const due = String(data.get('due'))
    if (!text || !due) {
      setError(text ? 'Choose a date for this goal.' : 'Write what you want to get done.')
      ;(form.elements.namedItem(text ? 'due' : 'goal') as HTMLInputElement).focus()
      return
    }
    addGoal(text, due)
    setError('')
    setAdding(false)
  }

  return (
    <section>
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-xl">Upcoming goals</h2>
        {adding ? null : <button type="button" onClick={() => setAdding(true)} className="link -my-2 min-h-11 font-semibold">Add a goal</button>}
      </div>
      {adding ? (
        <form onSubmit={submit} noValidate className="mt-5 grid gap-3 border-y border-line py-5">
          <label className="grid gap-1.5"><span className="text-sm font-semibold">Goal</span>
            <input name="goal" autoFocus autoComplete="off" maxLength={120} placeholder="Finish module 2…" aria-invalid={error.startsWith('Write')} aria-describedby="goal-error" className="field" /></label>
          <label className="grid gap-1.5"><span className="text-sm font-semibold">Due</span>
            <input name="due" type="date" min={now} defaultValue={addDays(now, 7)} aria-invalid={error.startsWith('Choose')} aria-describedby="goal-error" className="field" /></label>
          <p id="goal-error" role="alert" className="text-sm text-wrong empty:hidden">{error}</p>
          <div className="flex gap-3">
            <button className={button()}>Save goal</button>
            <button type="button" className={button('secondary')} onClick={() => { setAdding(false); setError('') }}>Cancel</button>
          </div>
        </form>
      ) : null}
      {sorted.length > 0 ? (
        <ul className="mt-5 border-t border-line">
          {sorted.map((g) => (
            <li key={g.id} className="flex items-start gap-1 border-b border-line py-2">
              <label className="flex min-h-11 flex-1 cursor-pointer items-start gap-3 py-2">
                <input type="checkbox" checked={g.done} onChange={() => toggleGoal(g.id)} className="mt-1 size-4.5 shrink-0 accent-green" />
                <span className="min-w-0 break-words">
                  <span className={g.done ? 'text-quiet line-through' : ''}>{g.text}</span>
                  <span className={`block text-sm ${!g.done && g.due < now ? 'text-wrong' : 'text-quiet'}`}>{g.done ? 'Done' : formatDue(g.due, now)}</span>
                </span>
              </label>
              <button type="button" aria-label={`Delete goal: ${g.text}`} className="-mr-3 grid size-11 shrink-0 place-items-center text-quiet hover:text-ink"
                onClick={() => { removeGoal(g.id); toast('Goal deleted', () => addGoal(g.text, g.due)) }}>
                <Icon name="trash" className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      ) : adding ? null : (
        <p className="mt-5 border-t border-line pt-4 text-quiet">No goals yet. A small one with a date works best, such as “Finish module 1 by Friday”.</p>
      )}
    </section>
  )
}

function WeeklyActivity() {
  const { activity, prefs } = useAccount()
  const [weeksAgo, setWeeksAgo] = useState(0)
  const week = weekOf(activity, today(), weeksAgo)
  const total = week.reduce((n, d) => n + d.minutes, 0)
  const before = weekOf(activity, today(), weeksAgo + 1).reduce((n, d) => n + d.minutes, 0)
  const met = week.filter((d) => d.minutes >= prefs.dailyTarget).length
  const change = total - before
  const arrow = 'grid size-11 place-items-center rounded-md hover:bg-white disabled:opacity-35'

  return (
    <section>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl">Weekly activity</h2>
        <div className="-mr-3 flex">
          <button type="button" aria-label="Previous week" disabled={weeksAgo >= 11} onClick={() => setWeeksAgo(weeksAgo + 1)} className={arrow}><Icon name="left" className="size-4" /></button>
          <button type="button" aria-label="Next week" disabled={weeksAgo === 0} onClick={() => setWeeksAgo(weeksAgo - 1)} className={arrow}><Icon name="right" className="size-4" /></button>
        </div>
      </div>
      <p aria-live="polite" className="max-w-[56ch] text-quiet">
        {total === 0
          ? 'No study time in these seven days.'
          : `${formatMinutes(total)} in seven days, ${before === 0 ? 'after none the week before' : change === 0 ? 'the same as the week before' : `${formatMinutes(Math.abs(change))} ${change > 0 ? 'more' : 'less'} than the week before`}. You reached your ${prefs.dailyTarget}-minute target on ${plural(met, 'day')}.`}
      </p>
      <Suspense fallback={<div className="pulse mt-6 h-60 bg-line/60" role="status"><span className="sr-only">Loading chart…</span></div>}>
        <WeekChart week={week} target={prefs.dailyTarget} />
      </Suspense>
    </section>
  )
}

function SubjectProgress() {
  const account = useAccount()
  const rows = CATEGORIES.map((category) => {
    const enrolled = courses.filter((c) => c.category === category && c.id in account.enrolled)
    const done = enrolled.reduce((n, c) => n + courseProgress(account, c).done, 0)
    return { category, done, total: enrolled.reduce((n, c) => n + courseLessons(c).length, 0) }
  }).filter((r) => r.total > 0)

  return (
    <section>
      <h2 className="flex min-h-11 items-center text-xl">Progress by subject</h2>
      <p className="text-quiet">Lessons completed in the courses you enrolled in.</p>
      {rows.length > 0 ? (
        <ul className="mt-6 grid gap-5">
          {rows.map((r) => (
            <li key={r.category}>
              <p className="mb-2 flex justify-between"><span>{r.category}</span><span className="text-quiet tabular-nums">{r.done} of {r.total}</span></p>
              <LessonTicks done={r.done} total={r.total} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 border-t border-line pt-4 text-quiet">Subjects appear here once you enroll in a course.</p>
      )}
    </section>
  )
}

