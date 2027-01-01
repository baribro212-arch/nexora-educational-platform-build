// These tests break things on purpose, so they use the plain page that tolerates console errors.
import { expect, test } from '@playwright/test'

test('a slow page shows that it is loading', async ({ page, isMobile, viewport }) => {
  await page.route('**/assets/Courses-*.js', async (route) => {
    await new Promise((r) => setTimeout(r, 1000))
    await route.continue()
  })
  await page.goto('/')
  const phone = isMobile || viewport!.width < 768
  await page.getByRole('navigation', { name: phone ? 'Quick access' : 'Main' }).getByRole('link', { name: 'Courses' }).click()
  await expect(page.getByRole('main').getByRole('status')).toBeVisible()
  await expect(page.getByRole('article')).toHaveCount(18)
})

test('a failed lesson download is explained and can be recovered', async ({ page }) => {
  await page.route('**/assets/science-*.js', (route) => route.abort())
  await page.goto('/courses/night-sky/lessons/l1')
  await expect(page.getByRole('heading', { name: 'This page did not load' })).toBeVisible()
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page.getByRole('heading', { name: 'This page did not load' })).toBeVisible()
  await page.unroute('**/assets/science-*.js')
  await page.getByRole('button', { name: 'Reload the page' }).click()
  await expect(page.getByRole('heading', { name: 'Finding north' })).toBeVisible()
})

test('damaged or blocked storage does not break the site', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.setItem('nexora:v1', '{broken'))
  await page.goto('/learning')
  await expect(page.getByRole('heading', { name: /, Alex$/ })).toBeVisible()

  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new Error('blocked')
    }
  })
  await page.goto('/preferences')
  await page.getByLabel('Daily target').selectOption('30')
  await expect(page.getByLabel('Daily target')).toHaveValue('30')
  await expect(page.getByText('This browser is blocking storage')).toBeVisible()
})

test('the phone menu opens, navigates and closes', async ({ page, viewport }) => {
  test.skip(viewport!.width >= 768, 'The menu button exists only on small screens')
  await page.goto('/')
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.getByRole('dialog').getByRole('link', { name: 'About' }).click()
  await expect(page.getByRole('heading', { name: /A little, often/ })).toBeVisible()
  await expect(page.getByRole('dialog')).toHaveCount(0)
})
