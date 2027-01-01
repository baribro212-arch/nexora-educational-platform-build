import { expect, test } from './fixtures'

test.beforeEach(async ({ page }) => {
  await page.goto('/courses')
  await expect(page.getByRole('article')).toHaveCount(18)
})

test('search ignores accents and offers a way out when nothing matches', async ({ page }) => {
  const search = page.getByLabel('Search courses')
  const cards = page.getByRole('article')
  await search.fill('lucia')
  await expect(cards).toHaveCount(2)
  await search.clear()
  await search.pressSequentially('zzzz', { delay: 5 })
  await expect(search).toHaveValue('zzzz')
  await expect(page.getByText('No courses match')).toBeVisible()
  await page.getByRole('button', { name: 'Show all courses' }).click()
  await expect(cards).toHaveCount(18)
  await expect(search).toHaveValue('')
})

test('filters combine and survive a reload', async ({ page }) => {
  const cards = page.getByRole('article')
  await page.getByRole('button', { name: /^Science/ }).click()
  await expect(cards).toHaveCount(3)
  await page.getByLabel('Difficulty').selectOption('Intermediate')
  await expect(cards).toHaveCount(1)
  await page.reload()
  await expect(cards).toHaveCount(1)
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(cards).toHaveCount(18)
})

test('the chosen sort order is applied and remembered', async ({ page }) => {
  await page.getByLabel('Sort by').selectOption('title')
  await expect(page.getByRole('article').first()).toContainText('A beginner’s night sky')
  await page.reload()
  await expect(page.getByLabel('Sort by')).toHaveValue('title')
  await expect(page.getByRole('article').first()).toContainText('A beginner’s night sky')
})

test('a course can be saved, found again and unsaved', async ({ page }) => {
  // The sample account starts with three saved courses.
  await page.getByRole('button', { name: 'Save How cells work' }).click()
  await page.getByRole('button', { name: 'Saved only' }).click()
  await expect(page.getByRole('article')).toHaveCount(4)
  await page.reload()
  await expect(page.getByRole('article')).toHaveCount(4)
  await page.getByRole('button', { name: 'Save How cells work' }).click()
  await expect(page.getByRole('article')).toHaveCount(3)
  await page.getByRole('button', { name: 'Undo' }).click()
  await expect(page.getByRole('article')).toHaveCount(4)
})
