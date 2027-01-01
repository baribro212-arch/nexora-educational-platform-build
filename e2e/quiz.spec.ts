import { expect, test } from './fixtures'

// Questions and options are shuffled, so the test recognizes the correct answers by their text.
const correctAnswers = [
  'WHERE discount IS NULL',
  'HAVING',
  'Every row of the first table',
  'One row matched several rows',
  'No guaranteed order',
]

test('a quiz is scored, explained, recorded and can be retried', async ({ page }) => {
  await page.goto('/courses/sql-data/quiz')
  await page.getByRole('button', { name: 'Start quiz' }).click()
  const options = page.getByRole('group', { name: 'Answers' }).getByRole('button')

  for (let n = 1; n <= 5; n++) {
    await expect(page.getByText(`Question ${n} of 5`)).toBeVisible()
    await expect(options).toHaveCount(4)
    await expect(page.getByRole('button', { name: 'Check answer' })).toBeDisabled()
    // Each option's text starts with its letter.
    const texts = (await options.allTextContents()).map((t) => t.slice(1))
    const right = texts.findIndex((t) => correctAnswers.includes(t))
    expect(right).toBeGreaterThanOrEqual(0)

    // Answer the first question wrongly and the rest correctly.
    await options.nth(n === 1 ? (right + 1) % 4 : right).click()
    await page.getByRole('button', { name: 'Check answer' }).click()
    await expect(page.getByText(n === 1 ? 'Not quite.' : 'Correct.', { exact: true })).toBeVisible()
    await page.getByRole('button', { name: n === 5 ? 'See results' : 'Next question' }).click()
  }
  await expect(page.getByRole('heading', { name: '4 of 5 correct' })).toBeVisible()
  await expect(page.getByText('80% in')).toBeVisible()
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page.getByText('Question 1 of 5')).toBeVisible()

  await page.goto('/learning/quizzes')
  const row = page.getByRole('listitem').filter({ hasText: 'Asking questions with SQL' })
  await expect(row).toContainText('Best 4 of 5')
})

test('the clock waits during explanations and ends the quiz when time runs out', async ({ page }) => {
  await page.clock.install()
  await page.goto('/courses/sql-data/quiz')
  await page.getByRole('button', { name: 'Start quiz' }).click()
  await page.clock.runFor(10_000)
  await page.getByRole('group', { name: 'Answers' }).getByRole('button').first().click()
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.getByText('paused')).toBeVisible()

  const clock = page.getByText(/^Time left/)
  const before = await clock.textContent()
  await page.clock.runFor(60_000)
  await expect(clock).toHaveText(before!)

  await page.getByRole('button', { name: 'Next question' }).click()
  await page.clock.runFor(225_000)
  await expect(page.getByText('Time ran out')).toBeVisible()
  await expect(page.getByText('Not answered')).toHaveCount(4)
})
