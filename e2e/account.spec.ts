import type { Page } from '@playwright/test'
import { expect, test } from './fixtures'

async function createProfile(page: Page) {
  await page.goto('/start')
  await page.getByLabel('Name').fill('Kim Park')
  await page.getByLabel('Email').fill('kim@test.example')
  await page.getByLabel(/10 minutes/).check()
  await page.getByRole('button', { name: 'Create profile' }).click()
  await expect(page.getByRole('heading', { name: 'Welcome, Kim' })).toBeVisible()
}

test('a new profile starts empty but keeps courses chosen while browsing', async ({ page }) => {
  await page.goto('/paths/work-with-data')
  await page.getByRole('button', { name: 'Enroll in this path' }).click()
  await page.waitForURL('**/lessons/*')
  await createProfile(page)
  await page.goto('/learning')
  await expect(page.getByText('You are looking at a sample account')).toHaveCount(0)
  await expect(page.getByRole('main').locator('dd')).toHaveText(['0 days', '0 min', '0', '1'])
  await expect(page.getByRole('link', { name: 'Asking questions with SQL' })).toBeVisible()
  await expect(page.getByText('No goals yet.')).toBeVisible()
})

test('forms explain what is missing', async ({ page }) => {
  await page.goto('/start')
  await page.getByRole('button', { name: 'Create profile' }).click()
  await expect(page.getByText('Enter a name.')).toBeVisible()
  await expect(page.getByLabel('Name')).toBeFocused()
  await page.goto('/sign-in')
  await page.getByLabel('Email').fill('nobody@test.example')
  await page.getByRole('main').getByRole('button', { name: 'Sign in' }).click()
  await expect(page.getByText('There is no profile with this email')).toBeVisible()
})

test('preferences persist, and a profile can be left, reopened and deleted', async ({ page }) => {
  await createProfile(page)
  await page.goto('/preferences')
  await page.getByLabel('Daily target').selectOption('45')
  await page.getByLabel('Lesson text size').selectOption('large')
  await page.reload()
  await expect(page.getByLabel('Daily target')).toHaveValue('45')
  await expect(page.getByLabel('Lesson text size')).toHaveValue('large')

  await page.getByRole('button', { name: 'Sign out' }).click()
  await expect(page.getByRole('heading', { name: /Make learning a habit/ })).toBeVisible()
  await page.goto('/sign-in')
  await page.getByLabel('Email').fill('KIM@test.example')
  await page.getByRole('main').getByRole('button', { name: 'Sign in' }).click()
  await expect(page.getByRole('heading', { name: /, Kim$/ })).toBeVisible()

  await page.goto('/preferences')
  await page.getByRole('button', { name: 'Delete this profile' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Delete profile' }).click()
  await expect(page.getByText('Profile deleted')).toBeVisible()
  await page.goto('/learning')
  await expect(page.getByText('You are looking at a sample account')).toBeVisible()
})
