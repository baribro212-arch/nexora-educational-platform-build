import { Link } from 'react-router-dom'
import { button } from '../components/button'
import { courseLessons, courses } from '../data/catalog'
import { usePageTitle } from '../lib/usePageTitle'

const principles = [
  ['Short enough to start', 'A lesson takes between 9 and 22 minutes, practice included. Starting is the hard part, so we make it small.'],
  ['Something to do each time', 'Reading about a thing is not the same as doing it. Every lesson closes with a task, and most need only paper.'],
  ['Explanations, not just scores', 'A quiz tells you why an answer is right. The score matters less than the sentence underneath it.'],
  ['Honest records', 'Your practice log shows the days you missed beside the days you studied. No badges, no points and no guilt.'],
]

export function About() {
  usePageTitle('About')
  const lessons = courses.reduce((n, c) => n + courseLessons(c).length, 0)
  const instructors = [...new Map(courses.map((c) => [c.instructor.name, c.instructor])).values()]
  return (
    <div className="wrap pt-12 md:pt-20">
      <h1 className="max-w-[20ch] text-[2.25rem] leading-[1.08] md:text-3xl">A little, often, with something to show for it</h1>
      <div className="mt-8 grid max-w-[62ch] gap-5 text-lg md:mt-10">
        <p>NEXORA is a library of short courses for people who learn around the edges of a full day. There are {courses.length} courses and {lessons} lessons in six subjects.</p>
        <p className="text-quiet">The idea behind it is plain: twenty minutes on most days will take you further than one heroic Sunday a month. So everything here, from the length of a lesson to the log on your dashboard, is arranged around coming back tomorrow.</p>
      </div>

      <section className="mt-20">
        <h2 className="text-2xl">How we decide things</h2>
        <dl className="mt-8 grid gap-x-16 md:grid-cols-2">
          {principles.map(([t, d]) => (
            <div key={t} className="border-t border-line py-6"><dt className="text-lg font-semibold">{t}</dt><dd className="mt-1 max-w-[48ch] text-quiet">{d}</dd></div>
          ))}
        </dl>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl">Who teaches</h2>
        <p className="mt-2 text-quiet">These instructors are invented for the demo.</p>
        <ul className="mt-8 border-t border-ink">
          {instructors.map((p) => {
            const theirs = courses.filter((c) => c.instructor.name === p.name)
            return (
              <li key={p.name} className="grid gap-x-10 gap-y-1 border-b border-line py-5 md:grid-cols-[1fr_1.6fr]">
                <div><h3>{p.name}</h3><p className="text-quiet">{p.role}</p></div>
                <ul className="flex flex-wrap gap-x-5">{theirs.map((c) => <li key={c.id}><Link to={`/courses/${c.id}`} className="link inline-block py-1.5">{c.title}</Link></li>)}</ul>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="mt-16 flex flex-wrap items-center justify-between gap-6">
        <h2 className="text-2xl">Pick something small and begin</h2>
        <Link to="/courses" className={button()}>Explore courses</Link>
      </section>
    </div>
  )
}
