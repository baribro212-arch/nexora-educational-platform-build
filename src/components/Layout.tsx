import { Suspense, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAccount, useIsSample } from '../lib/store'
import { dismissToast, useToast } from '../lib/toast'
import { button } from './button'
import { Icon } from './Icon'
import { Modal } from './Modal'
import { ErrorBoundary, Loading } from './States'

const navigation = [
  { to: '/', label: 'Home', end: true },
  { to: '/courses', label: 'Courses' },
  { to: '/learning', label: 'Learning' },
  { to: '/about', label: 'About' },
]
const tabs = [
  { to: '/', label: 'Home', end: true },
  { to: '/courses', label: 'Courses' },
  { to: '/learning', label: 'Learning', end: true },
  { to: '/learning/assistant', label: 'Assistant' },
]
const learningLinks = [
  { to: '/learning', label: 'Dashboard', end: true },
  { to: '/learning/quizzes', label: 'Quizzes' },
  { to: '/learning/assistant', label: 'Study assistant' },
]

export function Logo() {
  return (
    <Link to="/" translate="no" aria-label="NEXORA, home" className="text-[1.1875rem] font-extrabold tracking-[-0.045em]">
      NEXORA
    </Link>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  const isSample = useIsSample()
  const { name } = useAccount()
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  const close = () => setOpen(false)
  const menuLink = 'flex min-h-14 items-center border-b border-line text-lg font-semibold'

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="wrap flex h-14 items-center justify-between md:h-[4.5rem]">
        <Logo />
        <nav aria-label="Main" className="hidden h-full gap-8 md:flex">
          {navigation.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `-mb-px flex items-center border-b-2 font-medium ${isActive ? 'border-green' : 'border-transparent text-quiet hover:text-ink'}`}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-6 md:flex">
          {isSample ? (
            <>
              <Link to="/sign-in" className="font-medium hover:text-green">Sign in</Link>
              <Link to="/start" className={button('primary', 'px-4')}>Get started</Link>
            </>
          ) : (
            <Link to="/preferences" className="max-w-48 truncate font-medium hover:text-green">{name}</Link>
          )}
        </div>
        <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className="-mr-3 grid size-11 place-items-center md:hidden">
          <Icon name="menu" />
        </button>
      </div>

      <Modal open={open} onClose={close} label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none">
        <div className="wrap flex h-14 items-center justify-between border-b border-line">
          <Logo />
          <button type="button" aria-label="Close menu" onClick={close} className="-mr-3 grid size-11 place-items-center"><Icon name="close" /></button>
        </div>
        <nav aria-label="Menu" className="wrap pt-2" onClick={(e) => (e.target as Element).closest('a') && close()}>
          {[...navigation, learningLinks[1], learningLinks[2], { to: '/preferences', label: 'Preferences' }].map((n) => (
            <NavLink key={n.to} to={n.to} end className={({ isActive }) => `${menuLink} ${isActive ? 'text-green' : ''}`}>{n.label}</NavLink>
          ))}
          {isSample ? (
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Link to="/sign-in" className={button('secondary')}>Sign in</Link>
              <Link to="/start" className={button()}>Get started</Link>
            </div>
          ) : null}
        </nav>
      </Modal>
    </header>
  )
}

function Footer() {
  const column = 'grid content-start gap-2.5 text-quiet [&_a]:w-fit [&_a:hover]:text-ink [&_a:hover]:underline [&_a]:underline-offset-4'
  return (
    <footer className="mt-auto border-t border-line">
      <div className="wrap grid grid-cols-2 gap-10 py-12 sm:grid-cols-3 md:grid-cols-[2fr_1fr_1fr_1.4fr] md:py-16">
        <div className="col-span-2 sm:col-span-3 md:col-span-1">
          <Logo />
          <p className="mt-3 max-w-[32ch] text-quiet">Short lessons, each with something to do. Six subjects, one steady pace.</p>
        </div>
        <nav aria-label="Learn" className={column}>
          <h2 className="text-base tracking-normal text-ink">Learn</h2>
          <Link to="/courses">All courses</Link>
          <Link to="/learning">Your learning</Link>
          <Link to="/learning/quizzes">Quizzes</Link>
          <Link to="/learning/assistant">Study assistant</Link>
        </nav>
        <nav aria-label="Company" className={column}>
          <h2 className="text-base tracking-normal text-ink">NEXORA</h2>
          <Link to="/about">About</Link>
          <Link to="/preferences">Preferences</Link>
          <Link to="/sign-in">Sign in</Link>
        </nav>
        <div className={`${column} max-sm:col-span-2`}>
          <h2 className="text-base tracking-normal text-ink">Contact</h2>
          <a href="mailto:hello@nexora.example">hello@nexora.example</a>
          <a href="tel:+15550142">+1 555 0142</a>
        </div>
      </div>
      <div className="wrap">
        <p className="border-t border-line py-6 text-sm text-quiet">
          NEXORA is a demonstration. Its instructors, quotes and contact details are invented, and no payments are taken.
        </p>
      </div>
    </footer>
  )
}

function TabBar() {
  return (
    <nav aria-label="Quick access" className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="grid grid-cols-4">
        {tabs.map((t) => (
          <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => `-mt-px flex h-14 items-center justify-center border-t-2 text-sm font-semibold ${isActive ? 'border-green text-green' : 'border-transparent text-quiet'}`}>
            {t.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export function Toaster() {
  const t = useToast()
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-20 z-40 flex justify-center md:bottom-8">
      {t ? (
        <div key={t.id} className="pointer-events-auto flex min-h-12 items-center gap-5 rounded-md bg-ink px-4 text-paper">
          <span>{t.text}</span>
          {t.undo ? (
            <button type="button" className="min-h-11 font-semibold text-sage hover:text-paper focus-visible:outline-paper" onClick={() => { t.undo!(); dismissToast() }}>Undo</button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

/** After navigation, start at the top and move focus to the new page for keyboard and screen reader users. */
export function usePageChange() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)
  const first = useRef(pathname)
  useEffect(() => {
    if (first.current === pathname) return
    first.current = ''
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [pathname])
  return { main, pathname }
}

export function SkipLink() {
  return (
    <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only z-50 bg-ink px-4 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
      Skip to content
    </a>
  )
}

export function Layout() {
  const { main, pathname } = usePageChange()
  return (
    <div className="flex min-h-dvh flex-col pb-14 md:pb-0">
      <SkipLink />
      <Header />
      <main id="main" ref={main} tabIndex={-1} className="pb-20 md:pb-28">
        <ErrorBoundary resetKey={pathname}>
          {/* The key shows the loading state for a slow page; without it the router keeps the old page on screen. */}
          <Suspense key={pathname} fallback={<Loading />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      <TabBar />
      <Toaster />
    </div>
  )
}

/** Secondary navigation shared by the dashboard, quizzes and assistant. */
export function LearningNav() {
  return (
    <nav aria-label="Learning" className="border-b border-line">
      <div className="wrap no-scrollbar flex gap-6 overflow-x-auto">
        {learningLinks.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `-mb-px flex min-h-12 shrink-0 items-center border-b-2 font-medium ${isActive ? 'border-green' : 'border-transparent text-quiet hover:text-ink'}`}>
            {l.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
