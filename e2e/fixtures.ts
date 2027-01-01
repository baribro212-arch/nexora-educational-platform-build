import { expect, test as base } from '@playwright/test'

/** A page that fails its test if the browser console reports an error or warning. */
export const test = base.extend({
  page: async ({ page }, use) => {
    const problems: string[] = []
    page.on('console', (m) => {
      if (m.type() === 'error' || m.type() === 'warning') problems.push(m.text())
    })
    page.on('pageerror', (e) => problems.push(e.message))
    await use(page)
    expect(problems, 'browser console').toEqual([])
  },
})

export { expect }
