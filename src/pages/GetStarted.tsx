import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { button } from '../components/button'
import { CourseCard } from '../components/CourseCard'
import { courses } from '../data/catalog'
import { CATEGORIES, type Category } from '../data/types'
import { createProfile, hasProfile, useAccount, useIsSample } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'

const targets = [
  [10, 'One short lesson a day'],
  [20, 'A lesson and its practice task'],
  [30, 'A lesson, practice and some review'],
] as const

const choice =
  'flex min-h-12 cursor-pointer items-center gap-3 rounded-md border border-edge px-4 py-2.5 hover:border-ink has-checked:border-green has-checked:bg-white has-checked:outline-1 has-checked:outline-green has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-green'

export function GetStarted() {
  const isSample = useIsSample()
  return isSample ? <ProfileForm /> : <FirstCourses />
}

function ProfileForm() {
  usePageTitle('Get started')
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [exists, setExists] = useState(false)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name')).trim()
    const email = String(data.get('email')).trim()
    const found: typeof errors = {}
    if (!name) found.name = 'Enter a name. It is used to greet you.'
    if (!/^\S+@\S+\.\S+$/.test(email)) found.email = 'Enter an email address, such as name@example.com.'
    const taken = !found.email && hasProfile(email)
    if (taken) found.email = 'A profile with this email is already on this device.'
    setErrors(found)
    setExists(taken)
    const first = found.name ? 'name' : found.email ? 'email' : null
    if (first) return (form.elements.namedItem(first) as HTMLInputElement).focus()
    createProfile(name, email, { dailyTarget: Number(data.get('target')), interests: data.getAll('interest') as Category[] })
    window.scrollTo(0, 0)
  }

  return (
    <div className="wrap max-w-[44rem] pt-12 md:pt-20">
      <h1 className="text-[2.25rem] leading-tight md:text-3xl">Set up your learning</h1>
      <p className="mt-3 max-w-[54ch] text-lg text-quiet">Three questions, then your first course. Everything stays in this browser.</p>
      <form onSubmit={submit} noValidate className="mt-10 grid gap-12">
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-4 text-xl font-semibold tracking-[-0.02em]">Who is learning?</legend>
          <div>
            <label htmlFor="name" className="mb-1.5 block font-semibold">Name</label>
            <input id="name" name="name" autoComplete="name" maxLength={60} aria-invalid={Boolean(errors.name)} aria-describedby="name-error" className="field" />
            <p id="name-error" role="alert" className="mt-2 text-wrong empty:hidden">{errors.name}</p>
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block font-semibold">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" spellCheck={false} aria-invalid={Boolean(errors.email)} aria-describedby="email-error" className="field" />
            <p id="email-error" role="alert" className="mt-2 text-wrong empty:hidden">{errors.email}</p>
            {exists ? <Link to="/sign-in" className="link font-semibold">Sign in instead</Link> : null}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-1 text-xl font-semibold tracking-[-0.02em]">How much on a normal day?</legend>
          <p className="mb-4 text-quiet">Choose what you could manage on a bad day. You can change it later.</p>
          <div className="grid gap-2">
            {targets.map(([m, text]) => (
              <label key={m} className={choice}>
                <input type="radio" name="target" value={m} defaultChecked={m === 20} className="size-4.5 shrink-0 accent-green" />
                <span><span className="font-semibold">{m} minutes</span> <span className="text-quiet max-sm:block">{text}</span></span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-1 text-xl font-semibold tracking-[-0.02em]">What interests you?</legend>
          <p className="mb-4 text-quiet">Pick any number, or none.</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {CATEGORIES.map((c) => <label key={c} className={`${choice} max-sm:px-3`}><input type="checkbox" name="interest" value={c} className="size-4.5 shrink-0 accent-green" />{c}</label>)}
          </div>
        </fieldset>
        <div><button className={button('primary', 'max-sm:w-full')}>Create profile</button></div>
      </form>
    </div>
  )
}

function FirstCourses() {
  usePageTitle('Choose a first course')
  const { name, prefs } = useAccount()
  // One beginner course from each chosen subject, free ones first.
  const interests: readonly Category[] = prefs.interests.length ? prefs.interests : CATEGORIES
  const picks = interests
    .map((i) => courses.filter((c) => c.category === i).toSorted((a, b) => Number(b.level === 'Beginner') - Number(a.level === 'Beginner') || a.price - b.price)[0])
    .toSorted((a, b) => a.price - b.price)
    .slice(0, 3)
  return (
    <div className="wrap pt-12 md:pt-20">
      <h1 className="text-[2.25rem] leading-tight break-words md:text-3xl">Welcome, {name.split(' ')[0]}</h1>
      <p className="mt-3 max-w-[54ch] text-lg text-quiet">
        Your target is {prefs.dailyTarget} minutes a day. Here {picks.length === 1 ? 'is a good place' : 'are some good places'} to begin{prefs.interests.length ? ', based on what you picked' : ''}.
      </p>
      <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{picks.map((c) => <li key={c.id} className="grid"><CourseCard course={c} /></li>)}</ul>
      <div className="mt-12 flex flex-wrap gap-3">
        <Link to="/courses" className={button('secondary')}>See all courses</Link>
        <Link to="/learning" className={button('secondary')}>Go to my dashboard</Link>
      </div>
    </div>
  )
}
