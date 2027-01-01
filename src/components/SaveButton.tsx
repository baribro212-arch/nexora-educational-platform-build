import type { Course } from '../data/types'
import { toggleFavorite, useAccount } from '../lib/store'
import { toast } from '../lib/toast'
import { Icon } from './Icon'

export function SaveButton({ course, labeled }: { course: Course; labeled?: boolean }) {
  const saved = useAccount().favorites.includes(course.id)
  function toggle() {
    toggleFavorite(course.id)
    toast(saved ? 'Removed from saved courses' : 'Saved', () => toggleFavorite(course.id))
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={saved}
      aria-label={labeled ? undefined : `Save ${course.title}`}
      className={
        labeled
          ? 'inline-flex min-h-11 items-center gap-2 font-semibold hover:text-green'
          : '-mr-3 grid size-11 shrink-0 place-items-center text-ink hover:text-green'
      }
    >
      <Icon name="bookmark" filled={saved} />
      {labeled ? (saved ? 'Saved' : 'Save for later') : null}
    </button>
  )
}
