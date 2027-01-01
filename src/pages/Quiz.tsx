import { use, useEffect, useReducer, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { button } from '../components/button'
import { Icon } from '../components/Icon'
import { Options } from '../components/Options'
import { getCourse } from '../data/catalog'
import type { Course, QuizQuestion } from '../data/types'
import { loadContent } from '../lib/content'
import { formatAgo } from '../lib/dates'
import { formatClock } from '../lib/format'
import { shuffle } from '../lib/shuffle'
import { addAttempt, useAccount } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'
import { NotFound } from './NotFound'

const SECONDS_PER_QUESTION = 45

interface Item extends QuizQuestion {
  answer: string
  shown: string[]
}

interface Round {
  items: Item[]
  index: number
  picked: string | null
  /** The confirmed answer to each question. Shorter than `items` if time runs out. */
  answers: string[]
  secondsLeft: number
  finished: boolean
}

type Action = { type: 'pick'; option: string } | { type: 'check' } | { type: 'next' } | { type: 'tick' }

const newRound = (questions: QuizQuestion[]): Round => ({
  items: shuffle(questions).map((q) => ({ ...q, answer: q.options[0], shown: shuffle(q.options) })),
  index: 0,
  picked: null,
  answers: [],
  secondsLeft: questions.length * SECONDS_PER_QUESTION,
  finished: false,
})

const isChecked = (r: Round) => r.answers.length > r.index

function reduce(r: Round, action: Action): Round {
  if (r.finished) return r
  switch (action.type) {
    case 'pick':
      return isChecked(r) ? r : { ...r, picked: action.option }
    case 'check':
      return r.picked === null || isChecked(r) ? r : { ...r, answers: [...r.answers, r.picked] }
    case 'next':
      if (!isChecked(r)) return r
      return r.index + 1 === r.items.length ? { ...r, finished: true } : { ...r, index: r.index + 1, picked: null }
    case 'tick':
      // The clock waits while an explanation is on screen.
      if (isChecked(r)) return r
      return r.secondsLeft <= 1 ? { ...r, secondsLeft: 0, finished: true } : { ...r, secondsLeft: r.secondsLeft - 1 }
  }
}

export function Quiz() {
  const course = getCourse(useParams().courseId)
  return course ? <QuizPage key={course.id} course={course} /> : <NotFound what="course" />
}

function QuizPage({ course }: { course: Course }) {
  usePageTitle(`Quiz: ${course.title}`)
  const { quiz } = use(loadContent(course.category))[course.id]
  const [round, setRound] = useState(0)
  const start = () => setRound((n) => n + 1)
  return (
    <div className="wrap max-w-[46rem] pt-6 md:pt-10">
      <Link to={`/courses/${course.id}`} className="inline-flex min-h-11 items-center gap-1.5 text-quiet hover:text-ink">
        <Icon name="left" className="size-4" /> {course.title}
      </Link>
      {round === 0 ? <Intro course={course} count={quiz.length} onStart={start} /> : <RoundView key={round} course={course} questions={quiz} onRetry={start} />}
    </div>
  )
}

function Intro({ course, count, onStart }: { course: Course; count: number; onStart: () => void }) {
  const attempts = useAccount().attempts.filter((a) => a.courseId === course.id)
  return (
    <>
      <h1 className="mt-4 text-[2.125rem] leading-[1.1] md:text-3xl">Quiz: {course.title}</h1>
      <p className="mt-4 max-w-[54ch] text-lg text-quiet">
        {count} questions, {formatClock(count * SECONDS_PER_QUESTION)} on the clock. After each answer you will see why it is right or wrong, and the clock waits while you read.
      </p>
      <button type="button" onClick={onStart} className={button('primary', 'mt-8')}>Start quiz</button>
      {attempts.length > 0 ? (
        <section className="mt-14">
          <h2 className="text-xl">Earlier attempts</h2>
          <ul className="mt-3 border-t border-line">
            {attempts.slice(0, 5).map((a, i) => (
              <li key={i} className="flex justify-between border-b border-line py-3">
                <span>{formatAgo(a.day)}</span>
                <span className="tabular-nums">{a.correct} of {a.total}<span className="ml-5 text-quiet">{formatClock(a.seconds)}</span></span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  )
}

function RoundView({ course, questions, onRetry }: { course: Course; questions: QuizQuestion[]; onRetry: () => void }) {
  const [round, dispatch] = useReducer(reduce, questions, newRound)
  const heading = useRef<HTMLHeadingElement>(null)
  const recorded = useRef(false)
  const { items, index, picked, answers, secondsLeft, finished } = round
  const correct = answers.filter((a, i) => a === items[i].answer).length
  const seconds = items.length * SECONDS_PER_QUESTION - secondsLeft

  useEffect(() => {
    if (finished) return
    const t = setInterval(() => dispatch({ type: 'tick' }), 1000)
    return () => clearInterval(t)
  }, [finished])

  useEffect(() => { heading.current?.focus() }, [index, finished])

  useEffect(() => {
    if (!finished || recorded.current) return
    recorded.current = true
    window.scrollTo(0, 0)
    addAttempt({ courseId: course.id, correct, total: items.length, seconds })
  }, [finished, course.id, correct, items.length, seconds])

  if (finished) return <Results {...{ course, items, answers, correct, seconds, onRetry }} ranOut={secondsLeft === 0} heading={heading} />

  const item = items[index]
  const checked = isChecked(round)
  const low = secondsLeft <= 30

  return (
    <>
      <div className="mt-4 flex items-center justify-between gap-6">
        <p className="text-quiet">Question {index + 1} of {items.length}</p>
        <p className={`flex items-center gap-1.5 font-semibold tabular-nums ${low ? 'text-wrong' : ''}`}>
          <Icon name="clock" className="size-4" /><span className="sr-only">Time left</span>{formatClock(secondsLeft)}
          {checked ? <span className="text-sm font-normal text-quiet">paused</span> : null}
        </p>
        <span role="status" className="sr-only">{secondsLeft === 30 ? '30 seconds left' : ''}</span>
      </div>
      <div role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={answers.length} className="mt-3 flex gap-[3px]">
        {items.map((_, i) => <span key={i} className={`h-1.5 flex-1 ${i < answers.length ? 'bg-green' : i === index ? 'bg-edge' : 'bg-[#d3d0c7]'}`} />)}
      </div>

      <h1 ref={heading} tabIndex={-1} className="mt-10 mb-6 text-xl outline-none md:text-[1.75rem]">{item.q}</h1>
      <Options label="Answers" options={item.shown} answer={item.answer} picked={picked} revealed={checked} onPick={(option) => dispatch({ type: 'pick', option })} />

      <div aria-live="polite">
        {checked ? (
          <p className="mt-6 max-w-[60ch]"><span className="font-semibold">{picked === item.answer ? 'Correct.' : 'Not quite.'}</span> {item.why}</p>
        ) : null}
      </div>
      {checked ? (
        <button type="button" className={button('primary', 'mt-6')} onClick={() => dispatch({ type: 'next' })}>{index + 1 === items.length ? 'See results' : 'Next question'}</button>
      ) : (
        <button type="button" className={button('primary', 'mt-6')} disabled={picked === null} onClick={() => dispatch({ type: 'check' })}>Check answer</button>
      )}
    </>
  )
}

interface ResultsProps {
  course: Course
  items: Item[]
  answers: string[]
  correct: number
  seconds: number
  ranOut: boolean
  onRetry: () => void
  heading: React.RefObject<HTMLHeadingElement | null>
}

function Results({ course, items, answers, correct, seconds, ranOut, onRetry, heading }: ResultsProps) {
  const share = correct / items.length
  const advice =
    share === 1
      ? 'Every answer was right. Try again in a week to see whether it has stayed.'
      : share >= 0.6
        ? 'A good base. Read the explanations below, then try again in a few days.'
        : 'These ideas need another look. Go back to the lessons before you try again.'
  return (
    <>
      <h1 ref={heading} tabIndex={-1} className="mt-4 text-3xl outline-none md:text-4xl">{correct} of {items.length} correct</h1>
      <p className="mt-4 max-w-[54ch] text-lg text-quiet">{ranOut ? 'Time ran out, so unanswered questions count as missed. ' : ''}{advice}</p>
      <p className="mt-2 text-quiet">{Math.round(share * 100)}% in {formatClock(seconds)}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <button type="button" onClick={onRetry} className={button()}>Try again</button>
        <Link to={`/courses/${course.id}`} className={button('secondary')}>Review the lessons</Link>
      </div>

      <h2 className="mt-14 text-xl">Your answers</h2>
      <ol className="mt-4 border-t border-ink">
        {items.map((item, i) => {
          const given = answers[i]
          const right = given === item.answer
          return (
            <li key={item.q} className="grid grid-cols-[1.75rem_1fr] border-b border-line py-5">
              <Icon name={right ? 'check' : 'close'} className={`mt-0.5 size-5 ${right ? 'text-green' : 'text-wrong'}`} />
              <div>
                <h3 className="leading-snug tracking-normal">{item.q}</h3>
                <p className="mt-2">{given ? 'You answered' : 'Not answered'}{given ? `: ${given}` : ''}</p>
                {right ? null : <p>Correct answer: <span className="font-semibold">{item.answer}</span></p>}
                <p className="mt-2 max-w-[60ch] text-quiet">{item.why}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </>
  )
}
