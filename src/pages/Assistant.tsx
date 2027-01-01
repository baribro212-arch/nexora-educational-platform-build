import { use, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { button } from '../components/button'
import { LearningNav } from '../components/Layout'
import { Options } from '../components/Options'
import { RichText } from '../components/RichText'
import { suggestions } from '../data/assistant'
import { courseLessons, courses, getCourse } from '../data/catalog'
import type { Course, CourseContent } from '../data/types'
import { lessonKey, type Account, type ChatMessage } from '../lib/account'
import { findCourse, findPassage, findStudyTopic, readIntent } from '../lib/assistant'
import { loadAllContent } from '../lib/content'
import { formatShort, formatWeekday, today } from '../lib/dates'
import { formatMinutes, plural } from '../lib/format'
import { buildPlan } from '../lib/planner'
import { courseProgress } from '../lib/progress'
import { shuffle } from '../lib/shuffle'
import { addGoal, addMessages, clearChat, getAccount, newId, replaceMessage, useAccount } from '../lib/store'
import { toast } from '../lib/toast'
import { usePageTitle } from '../lib/usePageTitle'

type Content = Record<string, CourseContent>
type Tool = 'ask' | 'explain' | 'practice' | 'plan'
type Reply = Extract<ChatMessage, { role: 'assistant' }>
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never
type Draft = DistributiveOmit<Reply, 'id' | 'role'>

const tools: { id: Tool; label: string }[] = [
  { id: 'ask', label: 'Ask' },
  { id: 'explain', label: 'Explain a lesson' },
  { id: 'practice', label: 'Practice' },
  { id: 'plan', label: 'Plan' },
]

/** Courses the learner is taking come first in every list. */
function courseOrder(a: Account) {
  const started = courses.filter((c) => c.id in a.enrolled && courseProgress(a, c).next)
  return [...started, ...courses.filter((c) => !started.includes(c))]
}

/* ---------- Replies ---------- */

const practiceReply = (course: Course, data: Content): Draft => ({
  kind: 'practice',
  courseId: course.id,
  questions: shuffle(data[course.id].quiz.map((_, i) => i)).slice(0, 3),
  picks: {},
})

function planReply(course: Course, minutesPerDay: number, weekdays: number[]): Draft {
  const a = getAccount()
  const all = courseLessons(course)
  const left = all.filter((l) => !a.completed[lessonKey(course.id, l.id)])
  return {
    kind: 'plan',
    courseId: course.id,
    saved: false,
    sessions: buildPlan({ lessons: left.length ? left : all, minutesPerDay, weekdays, start: today() }),
  }
}

function askReply(text: string, data: Content): Draft {
  const intent = readIntent(text)
  if (intent === 'practice') {
    const a = getAccount()
    const course = findCourse(text.replace(/\b(quiz|test) me|practice|sample|questions?/gi, ' ')) ?? courseOrder(a)[0]
    return practiceReply(course, data)
  }
  if (intent === 'plan') {
    return { kind: 'text', text: ['Choose a course, the days that suit you and the time you have. The form for a plan is now open below.'] }
  }
  const topic = findStudyTopic(text)
  if (topic) return { kind: 'text', text: topic }
  const passage = findPassage(text, data)
  if (passage) return { kind: 'passage', ...passage }
  return {
    kind: 'text',
    text: [
      'I have no prepared answer for that. This demo can only look things up in NEXORA’s own lessons.',
      'Try naming one idea from a course, such as “median”, “baseline”, “liaison” or “albedo”.',
    ],
  }
}

/* ---------- Page ---------- */

export function Assistant() {
  usePageTitle('Study assistant')
  const data = use(loadAllContent())
  const account = useAccount()
  const [tool, setTool] = useState<Tool>('ask')
  const [working, setWorking] = useState(false)
  const end = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const count = account.chat.length
  const before = useRef(count)

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (count > before.current || working) end.current?.scrollIntoView({ block: 'end' })
    before.current = count
  }, [count, working])

  function send(text: string, reply: () => Draft) {
    if (working) return
    addMessages({ id: newId(), role: 'user', text })
    setWorking(true)
    // A short pause keeps the question readable before the answer moves the page.
    timer.current = setTimeout(() => {
      addMessages({ id: newId(), role: 'assistant', ...reply() } as ChatMessage)
      setWorking(false)
    }, 350)
  }

  function ask(text: string) {
    send(text, () => askReply(text, data))
    if (readIntent(text) === 'plan') setTool('plan')
  }

  return (
    <>
      <LearningNav />
      <div className="wrap max-w-[54rem] pt-10 md:pt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-[2.25rem] leading-tight md:text-3xl">Study assistant</h1>
          {count > 0 ? (
            <button type="button" className="link min-h-11 text-quiet" onClick={() => { const old = account.chat; clearChat(); toast('Conversation cleared', () => addMessages(...old)) }}>Clear conversation</button>
          ) : null}
        </div>
        <p className="mt-4 bg-mist px-4 py-3">
          <strong className="font-semibold">Demo assistant.</strong> No AI service is connected. Answers are prepared in advance or taken word for word from NEXORA’s lessons.
        </p>

        <div role="log" aria-label="Conversation" className="mt-10 grid gap-10">
          {count === 0 ? (
            <div>
              <h2 className="text-xl">What are you working on?</h2>
              <ul className="mt-4 border-t border-line">
                {suggestions.map((s) => (
                  <li key={s} className="border-b border-line"><button type="button" onClick={() => ask(s)} className="min-h-12 w-full text-left hover:bg-white hover:text-green">{s}</button></li>
                ))}
              </ul>
            </div>
          ) : (
            account.chat.map((m) => (m.role === 'user' ? (
              <p key={m.id} className="ml-auto max-w-[85%] rounded-md bg-green px-4 py-2.5 break-words text-paper"><span className="sr-only">You: </span>{m.text}</p>
            ) : (
              <div key={m.id}><span className="sr-only">Assistant: </span><Answer message={m} data={data} /></div>
            )))
          )}
          {working ? <p className="text-quiet">Looking it up…</p> : null}
        </div>
        <div ref={end} className="h-8 scroll-mb-72" />

        <div className="sticky bottom-14 z-10 border-t border-ink bg-paper pb-4 md:bottom-0">
          <div role="group" aria-label="What should the assistant do?" className="no-scrollbar flex gap-6 overflow-x-auto">
            {tools.map((t) => (
              <button key={t.id} type="button" aria-pressed={tool === t.id} onClick={() => setTool(t.id)} className={`min-h-11 shrink-0 font-semibold ${tool === t.id ? 'text-ink underline decoration-green decoration-2 underline-offset-8' : 'text-quiet hover:text-ink'}`}>{t.label}</button>
            ))}
          </div>
          <div className="pt-2">
            {tool === 'ask' ? <AskForm onAsk={ask} busy={working} /> : null}
            {tool === 'explain' ? (
              <ExplainForm busy={working} onSubmit={(course, index) => {
                const lesson = courseLessons(course)[index]
                send(`Explain “${lesson.title}”`, () => ({ kind: 'passage', courseId: course.id, lessonId: lesson.id, text: data[course.id].lessons[index].body.filter((p) => !p.startsWith('code:')) }))
              }} />
            ) : null}
            {tool === 'practice' ? <PracticeForm busy={working} onSubmit={(course) => send(`Give me practice questions on ${course.title}`, () => practiceReply(course, data))} /> : null}
            {tool === 'plan' ? <PlanForm busy={working} onSubmit={(course, minutes, days) => send(`Plan ${course.title}, ${minutes} minutes on ${plural(days.length, 'day')} a week`, () => planReply(course, minutes, days))} /> : null}
          </div>
        </div>
      </div>
    </>
  )
}

/* ---------- Composer ---------- */

function AskForm({ onAsk, busy }: { onAsk: (text: string) => void; busy: boolean }) {
  const [text, setText] = useState('')
  const input = useRef<HTMLInputElement>(null)
  function submit(e: FormEvent) {
    e.preventDefault()
    if (!text.trim()) return input.current?.focus()
    onAsk(text.trim())
    setText('')
  }
  return (
    <form onSubmit={submit} className="flex gap-2">
      <label htmlFor="ask" className="sr-only">Your question</label>
      <input id="ask" ref={input} value={text} onChange={(e) => setText(e.target.value)} maxLength={200} autoComplete="off" placeholder="Ask about something in a lesson…" className="field" />
      <button className={button()} disabled={busy}>Ask</button>
    </form>
  )
}

function CourseSelect({ id, value, onChange }: { id: string; value: string; onChange: (id: string) => void }) {
  const order = courseOrder(useAccount())
  return (
    <div className="min-w-0 flex-1">
      <label htmlFor={id} className="sr-only">Course</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="field select">
        {order.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
      </select>
    </div>
  )
}

const useCourseChoice = () => useState(() => courseOrder(getAccount())[0].id)

function ExplainForm({ onSubmit, busy }: { onSubmit: (course: Course, lesson: number) => void; busy: boolean }) {
  const [courseId, setCourseId] = useCourseChoice()
  const [lesson, setLesson] = useState(0)
  const course = getCourse(courseId)!
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(course, lesson) }} className="flex flex-col gap-2 sm:flex-row">
      <CourseSelect id="explain-course" value={courseId} onChange={(id) => { setCourseId(id); setLesson(0) }} />
      <div className="min-w-0 flex-1">
        <label htmlFor="explain-lesson" className="sr-only">Lesson</label>
        <select id="explain-lesson" value={lesson} onChange={(e) => setLesson(Number(e.target.value))} className="field select">
          {courseLessons(course).map((l, i) => <option key={l.id} value={i}>{l.title}</option>)}
        </select>
      </div>
      <button className={button()} disabled={busy}>Explain</button>
    </form>
  )
}

function PracticeForm({ onSubmit, busy }: { onSubmit: (course: Course) => void; busy: boolean }) {
  const [courseId, setCourseId] = useCourseChoice()
  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(getCourse(courseId)!) }} className="flex flex-col gap-2 sm:flex-row">
      <CourseSelect id="practice-course" value={courseId} onChange={setCourseId} />
      <button className={button()} disabled={busy}>Create questions</button>
    </form>
  )
}

const weekdays = [[1, 'Mon'], [2, 'Tue'], [3, 'Wed'], [4, 'Thu'], [5, 'Fri'], [6, 'Sat'], [0, 'Sun']] as const

function PlanForm({ onSubmit, busy }: { onSubmit: (course: Course, minutes: number, days: number[]) => void; busy: boolean }) {
  const [courseId, setCourseId] = useCourseChoice()
  const [minutes, setMinutes] = useState(20)
  const [days, setDays] = useState<number[]>([1, 3, 5])
  const [error, setError] = useState(false)
  return (
    <form
      className="grid gap-2"
      onSubmit={(e) => { e.preventDefault(); if (days.length === 0) return setError(true); onSubmit(getCourse(courseId)!, minutes, days) }}
    >
      <div className="flex gap-2 max-sm:flex-wrap">
        <div className="min-w-0 flex-1 max-sm:basis-full"><CourseSelect id="plan-course" value={courseId} onChange={setCourseId} /></div>
        <div className="max-sm:flex-1">
          <label htmlFor="plan-minutes" className="sr-only">Minutes per session</label>
          <select id="plan-minutes" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="field select">
            {[10, 15, 20, 30, 45].map((m) => <option key={m} value={m}>{m} min a day</option>)}
          </select>
        </div>
        <button className={button()} disabled={busy}>Create plan</button>
      </div>
      <fieldset className="grid grid-cols-7 gap-1.5" aria-describedby="plan-error">
        <legend className="sr-only">Study days</legend>
        {weekdays.map(([n, label]) => (
          <label key={n} className="flex min-h-11 cursor-pointer items-center justify-center rounded-md border border-edge text-sm font-semibold has-checked:border-green has-checked:bg-green has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-green">
            <input type="checkbox" className="sr-only" checked={days.includes(n)} onChange={(e) => { setError(false); setDays(e.target.checked ? [...days, n] : days.filter((d) => d !== n)) }} />
            {label}
          </label>
        ))}
      </fieldset>
      <p id="plan-error" role="alert" className="text-sm text-wrong empty:hidden">{error ? 'Choose at least one day.' : ''}</p>
    </form>
  )
}

/* ---------- Answers ---------- */

function Answer({ message, data }: { message: Reply; data: Content }) {
  switch (message.kind) {
    case 'text':
      return <Paragraphs text={message.text} />
    case 'passage': {
      const course = getCourse(message.courseId)!
      const lesson = courseLessons(course).find((l) => l.id === message.lessonId)!
      const open = message.lessonId === 'l1' || course.id in getAccount().enrolled
      return (
        <>
          <h3 className="mb-2 text-lg">{lesson.title}</h3>
          <Paragraphs text={message.text} />
          <p className="mt-4 text-quiet">
            From <Link to={open ? `/courses/${course.id}/lessons/${lesson.id}` : `/courses/${course.id}`} className="link text-ink">{course.title}</Link>
          </p>
        </>
      )
    }
    case 'practice':
      return <Practice message={message} data={data} />
    case 'plan':
      return <Plan message={message} />
  }
}

const Paragraphs = ({ text }: { text: string[] }): ReactNode => (
  <div className="grid max-w-[64ch] gap-3 text-[1.0625rem]">{text.map((p) => <p key={p}><RichText text={p} /></p>)}</div>
)

function Practice({ message, data }: { message: Extract<Reply, { kind: 'practice' }>; data: Content }) {
  const { courseId, questions, picks } = message
  const quiz = data[courseId].quiz
  const correct = questions.filter((i) => picks[i] === quiz[i].options[0]).length
  const finished = questions.every((i) => i in picks)
  return (
    <>
      <h3 className="text-lg">Practice: {getCourse(courseId)!.title}</h3>
      <ol className="mt-5 grid gap-9">
        {questions.map((i, n) => {
          const item = quiz[i]
          // A fixed order per question, so that saved conversations look the same when reopened.
          const order = item.options.toSorted((a, b) => hash(a + message.id) - hash(b + message.id))
          const picked = picks[i] ?? null
          return (
            <li key={i}>
              <p className="mb-3 font-semibold">{n + 1}. {item.q}</p>
              <Options label={item.q} options={order} answer={item.options[0]} picked={picked} revealed={picked !== null}
                onPick={(option) => replaceMessage({ ...message, picks: { ...picks, [i]: option } })} />
              {picked ? <p aria-live="polite" className="mt-3 max-w-[60ch] text-quiet">{item.why}</p> : null}
            </li>
          )
        })}
      </ol>
      {finished ? (
        <p className="mt-6">{correct} of {questions.length} correct. <Link to={`/courses/${courseId}/quiz`} className="link font-semibold">Take the full quiz</Link></p>
      ) : null}
    </>
  )
}

function hash(s: string) {
  let h = 7
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x9e3779b1) >>> 0
  return h
}

function Plan({ message }: { message: Extract<Reply, { kind: 'plan' }> }) {
  const course = getCourse(message.courseId)!
  const { sessions, saved } = message
  const last = sessions.at(-1)!
  const total = sessions.flatMap((s) => s.items).reduce((n, i) => n + i.minutes, 0)
  return (
    <>
      <h3 className="text-lg">Plan: {course.title}</h3>
      <p className="mt-1 text-quiet">{plural(sessions.length, 'session')}, {formatMinutes(total)} in total. You would finish on {formatShort(last.day)}.</p>
      <ol className="mt-4 border-t border-line">
        {sessions.map((s) => (
          <li key={s.day} className="grid grid-cols-[6.5rem_1fr] gap-x-4 border-b border-line py-3 sm:grid-cols-[9rem_1fr]">
            <span className="font-semibold">{formatWeekday(s.day)}, {formatShort(s.day)}</span>
            <ul className="grid gap-1">
              {s.items.map((i) => (
                <li key={i.title} className="flex justify-between gap-4">
                  <span>{i.title}{i.note ? <span className="text-quiet"> ({i.note})</span> : null}</span>
                  <span className="shrink-0 text-quiet">{i.minutes} min</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <div className="mt-4">
        {saved ? (
          <p>Added to your goals. <Link to="/learning" className="link font-semibold">See your dashboard</Link></p>
        ) : (
          <button type="button" className={button('secondary')} onClick={() => { addGoal(`Finish ${course.title}`, last.day); replaceMessage({ ...message, saved: true }) }}>Add the finish date to my goals</button>
        )}
      </div>
    </>
  )
}
