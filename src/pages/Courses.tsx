import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { button } from '../components/button'
import { CourseCard } from '../components/CourseCard'
import { Icon } from '../components/Icon'
import { EmptyState } from '../components/States'
import { courseMinutes, courses, featuredIds } from '../data/catalog'
import { CATEGORIES, LEVELS, type Course } from '../data/types'
import { plural } from '../lib/format'
import { setPrefs, useAccount } from '../lib/store'
import { usePageTitle } from '../lib/usePageTitle'

const rank = (c: Course) => (featuredIds.includes(c.id) ? featuredIds.indexOf(c.id) : 99)

const sorts: Record<string, { label: string; compare: (a: Course, b: Course) => number }> = {
  featured: { label: 'Featured', compare: (a, b) => rank(a) - rank(b) },
  newest: { label: 'Newest', compare: (a, b) => b.published.localeCompare(a.published) },
  shortest: { label: 'Shortest', compare: (a, b) => courseMinutes(a) - courseMinutes(b) },
  price: { label: 'Price, low to high', compare: (a, b) => a.price - b.price },
  title: { label: 'Title, A to Z', compare: (a, b) => a.title.localeCompare(b.title) },
}

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '')
const searchText = new Map(
  courses.map((c) => [
    c.id,
    fold([c.title, c.summary, c.category, c.level, c.instructor.name, ...c.modules.flatMap((m) => [m.title, ...m.lessons.map((l) => l.title)])].join(' ')),
  ]),
)

export function Courses() {
  usePageTitle('Courses')
  const [params, setParams] = useSearchParams()
  const { favorites, prefs } = useAccount()

  // The router updates the address as a low-priority change, so the field keeps its own value while typing.
  const [query, setQuery] = useState(params.get('q') ?? '')
  const category = params.get('category') ?? ''
  const level = params.get('level') ?? ''
  const savedOnly = params.has('saved')
  const sort = prefs.catalogSort in sorts ? prefs.catalogSort : 'featured'

  const set = (key: string, value: string) =>
    setParams((p) => { value ? p.set(key, value) : p.delete(key); return p }, { replace: true })
  const search = (text: string) => {
    setQuery(text)
    set('q', text)
  }
  const clear = () => {
    setQuery('')
    setParams({}, { replace: true })
  }

  const words = fold(query).split(/\s+/).filter(Boolean)
  // Everything except the category, so that each category can show its own count.
  const pool = courses.filter(
    (c) =>
      (!level || c.level === level) &&
      (!savedOnly || favorites.includes(c.id)) &&
      words.every((w) => searchText.get(c.id)!.includes(w)),
  )
  const results = pool.filter((c) => !category || c.category === category).toSorted(sorts[sort].compare)
  const filtered = Boolean(query || category || level || savedOnly)
  const nothingSaved = savedOnly && favorites.length === 0

  return (
    <div className="wrap pt-10 md:pt-16">
      <div className="grid items-end gap-6 md:grid-cols-[1fr_24rem]">
        <h1 className="text-[2.25rem] leading-tight md:text-3xl">Courses</h1>
        <div className="relative">
          <label htmlFor="search" className="sr-only">Search courses</label>
          <Icon name="search" className="pointer-events-none absolute left-3.5 top-3 size-5 text-quiet" />
          <input id="search" name="q" type="search" autoComplete="off" value={query} onChange={(e) => search(e.target.value)} placeholder="Search by topic, lesson or instructor…" className="field pl-11" />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-x-8 gap-y-4 border-b border-line lg:flex-row lg:items-end lg:justify-between">
        <div role="group" aria-label="Category" className="no-scrollbar -mx-5 flex gap-6 overflow-x-auto px-5 max-lg:order-2 max-lg:w-[calc(100%+2.5rem)] md:mx-0 md:w-full md:px-0 lg:w-auto">
          {['', ...CATEGORIES].map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => set('category', c)} className={`-mb-px min-h-12 shrink-0 border-b-2 font-medium ${category === c ? 'border-green' : 'border-transparent text-quiet hover:text-ink'}`}>
              {c || 'All'}{' '}
              <span className="text-sm text-quiet">{c ? pool.filter((x) => x.category === c).length : pool.length}</span>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex lg:mb-3">
          <div>
            <label htmlFor="level" className="sr-only">Difficulty</label>
            <select id="level" value={level} onChange={(e) => set('level', e.target.value)} className="field select">
              <option value="">Any level</option>
              {LEVELS.map((l) => <option key={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="sort" className="sr-only">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => setPrefs({ catalogSort: e.target.value })} className="field select">
              {Object.entries(sorts).map(([id, s]) => <option key={id} value={id}>{s.label}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-5 flex min-h-11 flex-wrap items-center justify-between gap-x-6">
        <p aria-live="polite" className="text-quiet">
          {plural(results.length, 'course')}
          {filtered ? <button type="button" onClick={clear} className="link ml-4 min-h-11 font-semibold text-ink">Clear filters</button> : null}
        </p>
        <button type="button" aria-pressed={savedOnly} onClick={() => set('saved', savedOnly ? '' : '1')} className={`inline-flex min-h-11 items-center gap-2 font-semibold hover:text-green ${savedOnly ? 'text-green' : ''}`}>
          <Icon name="bookmark" filled={savedOnly} className="size-4" />
          Saved only
        </button>
      </div>

      {results.length > 0 ? (
        <ul className="mt-5 grid gap-x-8 gap-y-8 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-3">
          {results.map((c) => <li key={c.id} className="grid"><CourseCard course={c} /></li>)}
        </ul>
      ) : (
        <div className="mt-5">
          <EmptyState
            title={nothingSaved ? 'No saved courses yet' : 'No courses match'}
            action={<button type="button" onClick={clear} className={button('secondary')}>Show all courses</button>}
          >
            {nothingSaved
              ? 'Press the bookmark on any course to keep it here for later.'
              : 'Try a broader word, such as “design” or “numbers”, or remove one of the filters.'}
          </EmptyState>
        </div>
      )}
    </div>
  )
}
