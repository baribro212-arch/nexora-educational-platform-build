import { expect, test } from './fixtures'

test('a course can be taken from enrollment to the last lesson', async ({ page }) => {
  await page.goto('/courses/climate-systems/lessons/l3')
  await expect(page.getByRole('heading', { name: 'Enroll to open this lesson' })).toBeVisible()

  await page.goto('/courses/climate-systems')
  await page.getByRole('button', { name: 'Enroll and start' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Weather and climate' })).toBeVisible()
  for (const title of ['Energy in, energy out', 'The greenhouse effect', 'What oceans do', 'Feedbacks', 'Reading the record']) {
    await page.getByRole('button', { name: 'Complete and continue' }).click()
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()
  }
  await page.getByRole('button', { name: 'Complete lesson' }).click()
  await expect(page.getByText('You have completed all 6 lessons')).toBeVisible()
  await page.reload()
  await expect(page.getByText('You have completed all 6 lessons')).toBeVisible()

  // Undoing and redoing a lesson must not count its minutes twice.
  await page.getByRole('button', { name: 'Mark as not completed' }).click()
  await page.getByRole('button', { name: 'Complete lesson' }).click()

  await page.goto('/learning')
  const figures = page.getByRole('main').locator('dd')
  await expect(figures).toHaveText(['10 days', '3 hr 27 min', '32', '3'])
})

test('goals can be added, completed and deleted', async ({ page }) => {
  await page.goto('/learning')
  await page.getByRole('button', { name: 'Add a goal' }).click()
  await page.getByRole('button', { name: 'Save goal' }).click()
  await expect(page.getByText('Write what you want to get done.')).toBeVisible()
  await page.getByLabel('Goal', { exact: true }).fill('Draw the energy budget')
  await page.getByRole('button', { name: 'Save goal' }).click()
  await page.getByRole('checkbox', { name: /Draw the energy budget/ }).check()
  await page.reload()
  await expect(page.getByRole('checkbox', { name: /Draw the energy budget/ })).toBeChecked()
  await page.getByRole('button', { name: 'Delete goal: Draw the energy budget' }).click()
  await expect(page.getByText('Draw the energy budget')).toHaveCount(0)
})

test('the charts can be read without a mouse', async ({ page }) => {
  await page.goto('/learning')
  await expect(page.getByRole('table', { name: 'Minutes studied per day' }).getByRole('row')).toHaveCount(8)
  await page.getByRole('button', { name: 'Previous week' }).click()
  await expect(page.getByRole('button', { name: 'Next week' })).toBeEnabled()

  const log = page.getByRole('slider', { name: /practice log/ })
  await log.focus()
  const before = await log.getAttribute('aria-valuetext')
  await page.keyboard.press('ArrowLeft')
  await expect(log).not.toHaveAttribute('aria-valuetext', before!)
})
