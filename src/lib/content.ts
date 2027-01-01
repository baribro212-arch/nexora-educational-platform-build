import type { Category, CourseContent } from '../data/types'

type CategoryContent = Record<string, CourseContent>

const loaders: Record<Category, () => Promise<{ default: CategoryContent }>> = {
  Technology: () => import('../data/content/technology'),
  Business: () => import('../data/content/business'),
  Design: () => import('../data/content/design'),
  Languages: () => import('../data/content/languages'),
  Mathematics: () => import('../data/content/mathematics'),
  Science: () => import('../data/content/science'),
}

const cache = new Map<Category, Promise<CategoryContent>>()
let all: Promise<CategoryContent> | undefined

/** Lesson text and quizzes are fetched per subject. The promise is stable, so it can be passed to `use`. */
export function loadContent(category: Category): Promise<CategoryContent> {
  let p = cache.get(category)
  if (!p) {
    p = loaders[category]().then((m) => m.default)
    cache.set(category, p)
  }
  return p
}

export function loadAllContent(): Promise<CategoryContent> {
  all ??= Promise.all((Object.keys(loaders) as Category[]).map(loadContent)).then((parts) => Object.assign({}, ...parts))
  return all
}

/**
 * Forgets every download, so that the next read fetches again. Failed downloads stay cached until
 * this is called: dropping them on failure would hand React a new promise on each render, forever.
 */
export function resetContent() {
  cache.clear()
  all = undefined
}
