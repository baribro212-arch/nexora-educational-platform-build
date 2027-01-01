import { Link } from 'react-router-dom'
import { LearningNav } from '../components/Layout'
import { courses } from '../data/catalog'
import type { Course } from '../data/types'
import { formatAgo } from '../lib/dates'
import { useAccount } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'

export function Quizzes() {
  usePageTitle('Quizzes')
  const { attempts, enrolled } = useAccount()
  const mine = courses.filter((c) => c.id in enrolled)
  const others = courses.filter((c) => !(c.id in enrolled))

  const row = (c: Course) => {
    const tries = attempts.filter((a) => a.courseId === c.id)
    const best = Math.max(0, ...tries.map((a) => a.correct))
    return (
      <li key={c.id} className="group relative flex items-center justify-between gap-6 border-b border-line py-4">
        <div>
          <h3><Link to={`/courses/${c.id}/quiz`} className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{c.title}</Link></h3>
          <p className="text-sm text-quiet">{c.category}</p>
        </div>
        <p className="shrink-0 text-right">
          {tries.length > 0 ? (
            <><span className="font-semibold">Best {best} of {tries[0].total}</span><span className="block text-sm text-quiet">{formatAgo(tries[0].day)}</span></>
          ) : (
            <span className="text-quiet">Not taken</span>
          )}
        </p>
      </li>
    )
  }

  return (
    <>
      <LearningNav />
      <div className="wrap max-w-[54rem] pt-10 md:pt-14">
        <h1 className="text-[2.25rem] leading-tight md:text-3xl">Quizzes</h1>
        <p className="mt-3 max-w-[54ch] text-lg text-quiet">Five questions for each course. You can take any of them, even before the lessons, to find out what you already know.</p>
        {mine.length > 0 ? (
          <section className="mt-12"><h2 className="text-xl">From your courses</h2><ul className="mt-4 border-t border-ink">{mine.map(row)}</ul></section>
        ) : null}
        <section className="mt-12"><h2 className="text-xl">{mine.length > 0 ? 'Other courses' : 'All courses'}</h2><ul className="mt-4 border-t border-ink">{others.map(row)}</ul></section>
      </div>
    </>
  )
}
