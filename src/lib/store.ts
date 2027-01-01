import { useSyncExternalStore } from 'react'
import { courseLessons, getCourse } from '../data/catalog'
import {
  emptyAccount,
  lessonKey,
  sampleAccount,
  shiftAccount,
  type Account,
  type Attempt,
  type ChatMessage,
  type Preferences,
} from './account'
import { today, type Day } from './dates'

const KEY = 'nexora:v1'
const SAMPLE = 'sample'

interface State {
  /** "sample", or the email address of a profile saved on this device. */
  active: string
  accounts: Record<string, Account>
  sampleDay: Day
}

const freshState = (): State => ({
  active: SAMPLE,
  accounts: { [SAMPLE]: sampleAccount(today()) },
  sampleDay: today(),
})

function parse(raw: string | null): State {
  if (!raw) return freshState()
  try {
    const s = JSON.parse(raw) as State
    if (!s.accounts?.[SAMPLE] || !s.accounts[s.active]) return freshState()
    const now = today()
    return {
      ...s,
      sampleDay: now,
      accounts: { ...s.accounts, [SAMPLE]: shiftAccount(s.accounts[SAMPLE], s.sampleDay, now) },
    }
  } catch {
    return freshState()
  }
}

// Storage can be blocked (private windows, embedded pages). The app then works
// normally for the visit, and `storageWorks` lets Preferences say so.
let storageWorks = true
function readStorage(): string | null {
  try {
    return localStorage.getItem(KEY)
  } catch {
    storageWorks = false
    return null
  }
}

let state = parse(readStorage())
const listeners = new Set<() => void>()

function setState(next: State) {
  state = next
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    storageWorks = false
  }
  listeners.forEach((l) => l())
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY) return
    state = parse(e.newValue)
    listeners.forEach((l) => l())
  })
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export const getAccount = () => state.accounts[state.active]
export const useAccount = () => useSyncExternalStore(subscribe, getAccount)
export const useIsSample = () => useSyncExternalStore(subscribe, () => state.active === SAMPLE)
export const isStorageWorking = () => storageWorks

function update(change: (a: Account) => Partial<Account>) {
  const a = getAccount()
  setState({ ...state, accounts: { ...state.accounts, [state.active]: { ...a, ...change(a) } } })
}

/* ---------- Learning ---------- */

export const enroll = (...courseIds: string[]) =>
  update((a) => {
    const enrolled = { ...a.enrolled }
    for (const id of courseIds) enrolled[id] ??= today()
    return { enrolled }
  })

export const leaveCourse = (courseId: string) =>
  update((a) => {
    const { [courseId]: _, ...enrolled } = a.enrolled
    return { enrolled }
  })

export const toggleFavorite = (courseId: string) =>
  update((a) => ({
    favorites: a.favorites.includes(courseId)
      ? a.favorites.filter((id) => id !== courseId)
      : [courseId, ...a.favorites],
  }))

export const recordView = (courseId: string) =>
  update((a) => ({
    recent: [{ courseId, day: today() }, ...a.recent.filter((r) => r.courseId !== courseId)].slice(0, 6),
  }))

export const openLesson = (courseId: string, lessonId: string) =>
  update((a) => ({ lastLesson: { ...a.lastLesson, [courseId]: lessonId } }))

function addMinutes(a: Account, day: Day, minutes: number) {
  const { [day]: before = 0, ...rest } = a.activity
  const after = Math.max(0, before + minutes)
  return after > 0 ? { ...rest, [day]: after } : rest
}

/** Completing a lesson adds its minutes to today. Undoing takes them off the day they were added. */
export const setLessonDone = (courseId: string, lessonId: string, done: boolean) =>
  update((a) => {
    const key = lessonKey(courseId, lessonId)
    const course = getCourse(courseId)
    const minutes = course ? (courseLessons(course).find((l) => l.id === lessonId)?.minutes ?? 0) : 0
    const { [key]: doneOn, ...rest } = a.completed
    if (done === Boolean(doneOn)) return {}
    return done
      ? { completed: { ...rest, [key]: today() }, activity: addMinutes(a, today(), minutes) }
      : { completed: rest, activity: addMinutes(a, doneOn, -minutes) }
  })

export const addAttempt = (attempt: Omit<Attempt, 'day'>) =>
  update((a) => ({
    attempts: [{ ...attempt, day: today() }, ...a.attempts].slice(0, 60),
    activity: addMinutes(a, today(), Math.max(1, Math.round(attempt.seconds / 60))),
  }))

/* ---------- Goals ---------- */

export const newId = () => Math.random().toString(36).slice(2, 10)

export const addGoal = (text: string, due: Day) =>
  update((a) => ({ goals: [...a.goals, { id: newId(), text, due, done: false }] }))

export const toggleGoal = (id: string) =>
  update((a) => ({ goals: a.goals.map((g) => (g.id === id ? { ...g, done: !g.done } : g)) }))

export const removeGoal = (id: string) => update((a) => ({ goals: a.goals.filter((g) => g.id !== id) }))

/* ---------- Assistant ---------- */

export const addMessages = (...messages: ChatMessage[]) =>
  update((a) => ({ chat: [...a.chat, ...messages].slice(-40) }))

export const replaceMessage = (message: ChatMessage) =>
  update((a) => ({ chat: a.chat.map((m) => (m.id === message.id ? message : m)) }))

export const clearChat = () => update(() => ({ chat: [] }))

/* ---------- Profile ---------- */

export const setPrefs = (prefs: Partial<Preferences>) => update((a) => ({ prefs: { ...a.prefs, ...prefs } }))

export const setName = (name: string) => update(() => ({ name }))

const normalize = (email: string) => email.trim().toLowerCase()

export const hasProfile = (email: string) => {
  const key = normalize(email)
  return key !== SAMPLE && Object.hasOwn(state.accounts, key)
}

/** Starts an empty profile, keeping courses the visitor picked while browsing the sample account. */
export function createProfile(name: string, email: string, prefs: Partial<Preferences>) {
  const account = emptyAccount(name.trim(), normalize(email), prefs)
  if (state.active === SAMPLE) {
    const visitor = state.accounts[SAMPLE]
    const seed = sampleAccount(today())
    account.favorites = visitor.favorites.filter((id) => !seed.favorites.includes(id))
    for (const [id, day] of Object.entries(visitor.enrolled)) {
      if (id in seed.enrolled) continue
      account.enrolled[id] = day
      for (const [key, doneOn] of Object.entries(visitor.completed)) {
        if (!key.startsWith(`${id}/`)) continue
        account.completed[key] = doneOn
        const lesson = courseLessons(getCourse(id)!).find((l) => key.endsWith(`/${l.id}`))
        account.activity = addMinutes(account, doneOn, lesson?.minutes ?? 0)
      }
    }
  }
  setState({
    ...state,
    active: account.email,
    accounts: { ...state.accounts, [SAMPLE]: sampleAccount(today()), [account.email]: account },
  })
}

export function signIn(email: string): boolean {
  if (!hasProfile(email)) return false
  setState({ ...state, active: normalize(email) })
  return true
}

export const signOut = () => setState({ ...state, active: SAMPLE })

/** Clears progress. The sample account returns to its starting data. */
export function resetProgress() {
  const a = getAccount()
  const account = state.active === SAMPLE ? sampleAccount(today()) : emptyAccount(a.name, a.email, a.prefs)
  setState({ ...state, accounts: { ...state.accounts, [state.active]: account } })
}

export function deleteProfile() {
  if (state.active === SAMPLE) return
  const { [state.active]: _, ...accounts } = state.accounts
  setState({ ...state, active: SAMPLE, accounts })
}
