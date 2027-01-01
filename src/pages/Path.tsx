import { Link, useNavigate, useParams } from 'react-router-dom'
import { button } from '../components/button'
import { CourseFacts } from '../components/CourseCard'
import { CourseFigure } from '../components/CourseFigure'
import { LessonTicks } from '../components/LessonTicks'
import { courseMinutes, getCourse, getPath } from '../data/catalog'
import { formatMinutes, formatPrice } from '../lib/format'
import { courseProgress, resumeLesson } from '../lib/progress'
import { enroll, useAccount } from '../lib/store'
import { toast } from '../lib/toast'
import { usePageTitle } from '../lib/usePageTitle'
import { NotFound } from './NotFound'

export function Path() {
  const path = getPath(useParams().pathId)
  const account = useAccount()
  const navigate = useNavigate()
  usePageTitle(path?.title)
  if (!path) return <NotFound what="path" />

  const list = path.courseIds.map((id) => getCourse(id)!)
  const missing = list.filter((c) => !(c.id in account.enrolled))
  const price = missing.reduce((n, c) => n + c.price, 0)
  const next = list.find((c) => courseProgress(account, c).next)

  function start() {
    if (missing.length > 0) {
      enroll(...missing.map((c) => c.id))
      toast(`Enrolled in ${path!.title}`)
    }
    if (next) navigate(`/courses/${next.id}/lessons/${resumeLesson(account, next)}`)
  }

  return (
    <div className="wrap pt-10 md:pt-16">
      <div className="grid items-end gap-x-16 gap-y-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h1 className="text-[2.25rem] leading-[1.08] md:text-3xl">{path.title}</h1>
          <p className="mt-4 max-w-[48ch] text-lg text-quiet">{path.summary}</p>
        </div>
        <div className="md:text-right">
          {next || missing.length > 0 ? (
            <button type="button" onClick={start} className={button()}>{missing.length > 0 ? 'Enroll in this path' : 'Continue this path'}</button>
          ) : (
            <p className="font-semibold">You have completed this path.</p>
          )}
          <p className="mt-3 text-sm text-quiet">
            {formatMinutes(list.reduce((n, c) => n + courseMinutes(c), 0))} in total
            {missing.length > 0 ? `, ${formatPrice(price)}. No payment is taken in this demo.` : ''}
          </p>
        </div>
      </div>
      <p className="mt-10 max-w-[62ch] text-[1.0625rem]">{path.outcome}</p>

      <ol className="mt-10 border-t border-ink">
        {list.map((c, i) => {
          const p = courseProgress(account, c)
          return (
            <li key={c.id} className="group relative grid gap-x-8 gap-y-4 border-b border-line py-7 sm:grid-cols-[13rem_1fr]">
              <CourseFigure course={c} />
              <div>
                <p className="text-sm text-quiet">Course {i + 1}</p>
                <h2 className="mt-1 text-xl">
                  <Link to={`/courses/${c.id}`} className="decoration-1 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{c.title}</Link>
                </h2>
                <p className="mt-1 max-w-[56ch] text-quiet">{c.summary}</p>
                {c.id in account.enrolled ? (
                  <div className="mt-4 flex max-w-xs items-center gap-4 text-sm text-quiet"><LessonTicks done={p.done} total={p.total} className="flex-1" />{p.done} of {p.total}</div>
                ) : (
                  <CourseFacts course={c} className="mt-3" />
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
