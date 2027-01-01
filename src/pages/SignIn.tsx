import { useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { button } from '../components/button'
import { signIn, signOut, useAccount, useIsSample } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'

export function SignIn() {
  usePageTitle('Sign in')
  const navigate = useNavigate()
  const isSample = useIsSample()
  const { name } = useAccount()
  const [error, setError] = useState('')
  const input = useRef<HTMLInputElement>(null)

  if (!isSample) {
    return (
      <div className="wrap max-w-[34rem] min-h-[50vh] pt-16">
        <h1 className="text-2xl break-words">You are signed in as {name}</h1>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/learning" className={button()}>Go to your learning</Link>
          <button type="button" className={button('secondary')} onClick={signOut}>Sign out</button>
        </div>
      </div>
    )
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const email = input.current!.value.trim()
    if (!/^\S+@\S+\.\S+$/.test(email)) setError('Enter an email address, such as name@example.com.')
    else if (signIn(email)) return navigate('/learning')
    else setError('There is no profile with this email on this device. Check the spelling, or create one below.')
    input.current!.focus()
  }

  return (
    <div className="wrap max-w-[34rem] min-h-[60vh] pt-12 md:pt-20">
      <h1 className="text-[2.25rem] leading-tight md:text-3xl">Sign in</h1>
      <p className="mt-3 text-quiet">This demo has no server, so there is no password. Your profile is stored in this browser only.</p>
      <form onSubmit={submit} noValidate className="mt-8 grid gap-4">
        <div>
          <label htmlFor="email" className="mb-1.5 block font-semibold">Email</label>
          <input id="email" ref={input} name="email" type="email" autoComplete="email" spellCheck={false} aria-invalid={Boolean(error)} aria-describedby="email-error" className="field" />
          <p id="email-error" role="alert" className="mt-2 text-wrong empty:hidden">{error}</p>
        </div>
        <button className={button()}>Sign in</button>
      </form>
      <div className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
        <Link to="/start" className={button('secondary')}>Create a profile</Link>
        <Link to="/learning" className={button('secondary')}>Look at the sample account</Link>
      </div>
    </div>
  )
}
