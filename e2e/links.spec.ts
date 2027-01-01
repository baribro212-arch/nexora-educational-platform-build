import { expect, test } from './fixtures'

test('every internal link leads to a complete page that fits the screen', async ({ page, context }) => {
  test.setTimeout(90_000)
  const seen = new Set(['/'])
  const queue = ['/']
  const problems: string[] = []
  let busy = 0

  // A few pages crawl at once; the fixture's page is the first of them.
  async function crawl(p: typeof page) {
    p.on('pageerror', (e) => problems.push(e.message))
    while (queue.length > 0 || busy > 0) {
      const url = queue.shift()
      if (!url) {
        await p.waitForTimeout(30)
        continue
      }
      busy++
      await p.goto(url)
      await p.locator('main h1').first().waitFor()
      const found = await p.evaluate(() => ({
        links: [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute('href')!),
        headings: [...document.querySelectorAll('main h1')].map((h) => h.textContent ?? ''),
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        unnamed: [...document.querySelectorAll('a, button')].filter((e) => !e.textContent?.trim() && !e.ariaLabel).length,
      }))
      if (found.headings.length !== 1) problems.push(`${url}: ${found.headings.length} main headings`)
      if (/^There is no|did not load/.test(found.headings[0])) problems.push(`${url}: ${found.headings[0]}`)
      if (found.overflow > 0) problems.push(`${url}: scrolls sideways by ${found.overflow}px`)
      if (found.unnamed > 0) problems.push(`${url}: ${found.unnamed} links or buttons without a name`)
      for (const link of found.links) {
        if (seen.has(link)) continue
        seen.add(link)
        queue.push(link)
      }
      busy--
    }
  }

  await Promise.all([crawl(page), crawl(await context.newPage()), crawl(await context.newPage())])
  expect(problems).toEqual([])
  // 18 courses and their quizzes alone are 36 pages, so fewer means the crawl stopped early.
  expect(seen.size).toBeGreaterThan(36)
})

test('an unknown address explains itself', async ({ page }) => {
  await page.goto('/nowhere/at-all')
  await expect(page.getByRole('heading', { name: 'There is no page here' })).toBeVisible()
  await page.getByRole('link', { name: 'Browse courses' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Courses' })).toBeVisible()
})
