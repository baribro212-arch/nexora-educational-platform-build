import { expect, test } from './fixtures'

test.beforeEach(async ({ page }) => {
  await page.goto('/learning/assistant')
  await expect(page.getByText('No AI service is connected')).toBeVisible()
})

test('questions are answered from the lessons, or honestly declined', async ({ page }) => {
  await page.getByRole('button', { name: 'Explain the median' }).click()
  await expect(page.getByRole('heading', { name: 'Mean and median' })).toBeVisible()
  await page.getByLabel('Your question').fill('best pizza in Naples?')
  await page.keyboard.press('Enter')
  await expect(page.getByText('I have no prepared answer for that.')).toBeVisible()
})

test('a lesson can be explained on request', async ({ page }) => {
  await page.getByRole('button', { name: 'Explain a lesson' }).click()
  await page.getByLabel('Course').selectOption('sql-data')
  await page.getByLabel('Lesson', { exact: true }).selectOption({ label: 'Joining two tables' })
  await page.getByRole('button', { name: 'Explain', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Joining two tables' })).toBeVisible()
})

test('practice questions are scored, and the conversation is kept', async ({ page }) => {
  await page.getByRole('button', { name: 'Practice', exact: true }).click()
  await page.getByRole('button', { name: 'Create questions' }).click()
  const questions = page.getByRole('log').getByRole('group')
  await expect(questions).toHaveCount(3)
  for (let i = 0; i < 3; i++) await questions.nth(i).getByRole('button').first().click()
  await expect(page.getByText(/of 3 correct/)).toBeVisible()

  await page.reload()
  await expect(page.getByText(/of 3 correct/)).toBeVisible()
  await page.getByRole('button', { name: 'Clear conversation' }).click()
  await expect(page.getByText('What are you working on?')).toBeVisible()
  await page.getByRole('button', { name: 'Undo' }).click()
  await expect(page.getByText(/of 3 correct/)).toBeVisible()
})

test('a study plan can be created and added to goals', async ({ page }) => {
  await page.getByRole('button', { name: 'Plan', exact: true }).click()
  await page.getByLabel('Course').selectOption('linear-algebra')
  await page.getByRole('button', { name: 'Create plan' }).click()
  await expect(page.getByRole('heading', { name: 'Plan: Linear algebra, visually' })).toBeVisible()
  await page.getByRole('button', { name: 'Add the finish date to my goals' }).click()
  await page.getByRole('link', { name: 'See your dashboard' }).click()
  await expect(page.getByRole('checkbox', { name: /Finish Linear algebra, visually/ })).toBeVisible()
})
