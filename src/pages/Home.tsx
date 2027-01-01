import { useState } from 'react'
import { Link } from 'react-router-dom'
import { button } from '../components/button'
import { CourseFacts } from '../components/CourseCard'
import { CourseFigure } from '../components/CourseFigure'
import { Options } from '../components/Options'
import { PracticeLog } from '../components/PracticeLog'
import { courseMinutes, featuredIds, getCourse, paths } from '../data/catalog'
import { SAMPLE_MINUTES, sampleSubject } from '../lib/account'
import { addDays, today } from '../lib/dates'
import { formatMinutes, formatPrice } from '../lib/format'
import { usePageTitle } from '../lib/usePageTitle'

function Hero() {
  const [days] = useState(() => {
    const last = SAMPLE_MINUTES.length - 1
    return SAMPLE_MINUTES.map((minutes, i) => ({
      day: addDays(today(), i - last),
      minutes,
      note: getCourse(sampleSubject(last - i))?.title,
    }))
  })
  const studied = days.filter((d) => d.minutes > 0).length

  return (
    <section className="wrap pt-12 md:pt-20">
      <div className="grid items-end gap-x-12 gap-y-6 lg:grid-cols-[1.45fr_1fr]">
        <h1 className="text-[2.625rem] leading-[1.04] sm:text-3xl lg:text-4xl">
          Make learning a habit. <br className="hidden sm:block" />
          Not a task.
        </h1>
        <div>
          <p className="max-w-[46ch] text-lg text-quiet">
            Build practical knowledge, develop new skills and make consistent progress with a learning experience designed around you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/courses" className={button()}>Explore courses</Link>
            <Link to="/start" className={button('secondary')}>Start learning</Link>
          </div>
        </div>
      </div>
      <figure className="mt-12 md:mt-20">
        <PracticeLog days={days} draw label="Practice log of a sample learner, 12 weeks" className="h-40 md:h-52" />
        <figcaption className="mt-4 max-w-[60ch] text-quiet">
          Twelve weeks of a sample learner: one bar for each day, {studied} days studied, {days.length - studied} without. Missing a day is part of it.
        </figcaption>
      </figure>
    </section>
  )
}

function Featured() {
  const [lead, ...rest] = featuredIds.map((id) => getCourse(id)!)
  return (
    <section className="wrap mt-24 md:mt-36">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h2 className="text-2xl">Featured courses</h2>
        <Link to="/courses" className="link font-semibold">See all courses</Link>
      </div>
      <div className="mt-8 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <article className="group relative">
          <CourseFigure course={lead} />
          <h3 className="mt-5 text-xl">
            <Link to={`/courses/${lead.id}`} className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{lead.title}</Link>
          </h3>
          <p className="mt-2 max-w-[52ch] text-quiet">{lead.overview}</p>
          <div className="mt-4 flex flex-wrap items-baseline gap-x-6">
            <span className="text-sm">{lead.instructor.name}</span>
            <CourseFacts course={lead} />
            <span className="text-sm font-semibold">{formatPrice(lead.price)}</span>
          </div>
        </article>
        <ul className="grid content-between gap-8">
          {rest.map((c) => (
            <li key={c.id} className="group relative grid grid-cols-[7.5rem_1fr] items-center gap-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
              <CourseFigure course={c} />
              <div>
                <h3 className="text-lg leading-snug">
                  <Link to={`/courses/${c.id}`} className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{c.title}</Link>
                </h3>
                <p className="mt-1 text-quiet max-sm:line-clamp-2">{c.summary}</p>
                <p className="mt-2 text-sm font-semibold">{formatPrice(c.price)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Paths() {
  return (
    <section className="wrap mt-24 md:mt-36">
      <h2 className="text-2xl">Popular learning paths</h2>
      <p className="mt-2 max-w-[56ch] text-quiet">Three courses in an order that makes sense, for when you know the goal but not the steps.</p>
      <ul className="mt-8 border-t border-ink">
        {paths.map((p) => {
          const list = p.courseIds.map((id) => getCourse(id)!)
          return (
            <li key={p.id} className="group relative grid gap-x-10 gap-y-3 border-b border-line py-7 md:grid-cols-[1.1fr_1.4fr_auto]">
              <div>
                <h3 className="text-xl">
                  <Link to={`/paths/${p.id}`} className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{p.title}</Link>
                </h3>
                <p className="mt-1 max-w-[36ch] text-quiet">{p.summary}</p>
              </div>
              <ol className="grid gap-1 md:pt-1">
                {list.map((c, i) => (
                  <li key={c.id} className="flex gap-3"><span className="w-4 text-quiet tabular-nums">{i + 1}</span>{c.title}</li>
                ))}
              </ol>
              <p className="text-sm text-quiet md:pt-1.5 md:text-right">
                {formatMinutes(list.reduce((n, c) => n + courseMinutes(c), 0))}
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const sample = {
  q: 'Five people took 2, 3, 3, 4 and 18 minutes. Which number best describes a typical person?',
  options: ['The mean, 6', 'The median, 3', 'The largest, 18', 'The total, 30'],
  answer: 'The median, 3',
  why: 'One slow person pulls the mean up to 6, which is longer than four of the five took. The median stays at 3.',
}

const steps = [
  { title: 'Read for a few minutes', text: 'Each lesson covers one idea, in plain language, and fits into a coffee break.' },
  { title: 'Do something with it', text: 'Every lesson ends with a task you can do away from the screen: draw it, say it, measure it.' },
  { title: 'Check what stayed', text: 'A short quiz explains each answer, right or wrong. Try it again a few days later.' },
]

function HowItWorks() {
  const [picked, setPicked] = useState<string | null>(null)
  return (
    <section className="mt-24 bg-green text-paper md:mt-36">
      <div className="wrap grid gap-14 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="text-2xl">How NEXORA works</h2>
          <ol className="mt-10 grid gap-8">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2rem_1fr]">
                <span className="text-lg text-sage tabular-nums">{i + 1}</span>
                <div>
                  <h3 className="text-lg">{s.title}</h3>
                  <p className="mt-1 max-w-[44ch] text-[#d7e2da]">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="[&_:focus-visible]:outline-paper">
          <h3 className="text-lg">Try a question from Statistics without the fog</h3>
          <p className="mt-3 mb-5 max-w-[48ch] text-[#d7e2da]">{sample.q}</p>
          <Options dark label={sample.q} options={sample.options} answer={sample.answer} picked={picked} revealed={picked !== null} onPick={setPicked} />
          <div aria-live="polite" className="mt-5 lg:min-h-24">
            {picked ? (
              <>
                <p className="max-w-[52ch] text-[#d7e2da]">{sample.why}</p>
                <Link to="/courses/statistics-clear/lessons/l1" className="link mt-3 inline-block py-1 font-semibold">Read the lesson on mean and median</Link>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}

const quotes = [
  {
    text: 'I do one lesson while the rice cooks. It took me most of the winter to finish the SQL course, and I still use it every Monday.',
    who: 'Marta, office manager',
  },
  {
    text: 'The practice tasks are what made it stick. I measured the line length on every menu in town for about a week.',
    who: 'Jonas, café owner',
  },
]

function Testimonials() {
  return (
    <section className="wrap mt-24 md:mt-32">
      <h2 className="text-2xl">What learners might say</h2>
      <p className="mt-2 text-quiet">Demo content. These quotes and people are invented to show the layout.</p>
      <div className="mt-10 grid gap-x-16 gap-y-12 md:grid-cols-[1.25fr_1fr]">
        {quotes.map((q, i) => (
          <figure key={q.who} className={i ? 'md:pt-16' : ''}>
            <blockquote className={`font-medium tracking-[-0.02em] ${i ? 'text-xl leading-snug' : 'text-[1.625rem] leading-[1.3] md:text-[1.875rem]'}`}>“{q.text}”</blockquote>
            <figcaption className="mt-5 text-quiet">{q.who} (demo)</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export function Home() {
  usePageTitle()
  return (
    <>
      <Hero />
      <Featured />
      <Paths />
      <HowItWorks />
      <Testimonials />
    </>
  )
}

