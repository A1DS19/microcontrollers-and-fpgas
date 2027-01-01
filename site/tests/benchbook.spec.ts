import { expect, test } from '@playwright/test'
import { sequence } from '../src/lib/guide'
import { books, resources } from '../src/lib/library'

test('course order, undo and completion persist independently of the previous roadmap', async ({
  page,
}) => {
  await page.addInitScript(() =>
    localStorage.setItem('benchbook.steps.v1', '{"press-counter":["Trace the LED writes"]}'),
  )
  await page.goto('/')
  await expect(page.locator('.hero h2')).toHaveText(resources.arm[0])
  await expect(page.getByRole('checkbox')).toHaveCount(sequence.length)
  await expect(page.locator('a[href^="/projects/"],a[href^="/skills/"]')).toHaveCount(0)
  for (const stage of sequence) {
    await expect(page.locator('.hero a')).toHaveAttribute('href', resources[stage.id][2])
    await page
      .locator('#course-' + stage.id)
      .getByRole('checkbox')
      .click()
  }
  await page.reload()
  await expect(page.locator('.hero h2')).toHaveText('Course sequence complete')
  await page.getByRole('checkbox').nth(1).click()
  await expect(page.locator('.hero h2')).toHaveText(resources.c[0])
  await expect(page.locator('.overall')).toContainText('12 of 13 complete')
})

test('all resources have a place in the course order', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.top nav a')).toHaveText(['Roadmap', 'Hardware', 'Tools'])
  const courses = sequence.flatMap((stage) => [stage.id, ...stage.extras])
  expect(courses.sort()).toEqual(Object.keys(resources).sort())
  expect(new Set(sequence.flatMap((stage) => stage.reading.map(([book]) => book)))).toEqual(
    new Set(Object.keys(books)),
  )
  for (const { id, reading, extras } of sequence) {
    const stage = page.locator('#course-' + id)
    expect(reading.length).toBeGreaterThan(0)
    for (const [book, guidance] of reading) {
      const row = stage.locator('#book-' + id + '-' + book)
      await expect(row.locator('a')).toHaveAttribute('href', books[book][2])
      await expect(row.locator('p')).toHaveText(guidance)
    }
    for (const key of extras)
      await expect(stage.locator('#course-' + key + ' a')).toHaveAttribute(
        'href',
        resources[key][2],
      )
  }
})

test('search by book finds each matching course and old bookmarks reveal extras', async ({
  page,
}) => {
  await page.goto('/hardware/')
  await page.getByRole('button', { name: 'Toggle color theme' }).click()
  await page.keyboard.press('Control+k')
  await page.getByRole('searchbox').fill('Elecia White')
  await expect(page.locator('.results a')).toHaveCount(2)
  await page.getByRole('link', { name: /Making Embedded Systems.*DMA/ }).click()
  await expect(page.locator('.companion:target a')).toHaveText('Making Embedded Systems')
  await expect(page.locator('html')).toHaveClass(/dark/)
  await page.goto('/courses/#hal')
  await expect(page).toHaveURL(/\/#course-hal$/)
  await expect(page.locator('#course-hal')).toBeVisible()
  await page.goto('/books/#tdd')
  await expect(page.locator('.companion:target a')).toHaveText(books.tdd[0])
  await page.goto('/courses/')
  await expect(page.getByRole('heading', { name: 'Course roadmap' })).toBeVisible()
})

test('disabled storage still permits temporary course progress', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw Error()
      },
    }),
  )
  await page.goto('/')
  await expect(page.getByRole('alert')).toBeVisible()
  await page.getByRole('checkbox').first().click()
  await expect(page.locator('.hero h2')).toHaveText(resources.c[0])
})

test('tools default to number bases, including stale sections links', async ({ page }) => {
  await page.goto('/tools/#sections')
  await expect(page.locator('.tool-nav a')).toHaveText([
    'Number bases',
    'Bitwise operations',
    'Conversion practice',
  ])
  await expect(page.getByLabel('Decimal', { exact: true })).toHaveValue('45')
})

test('unsigned register, validation, shifts and bit masks', async ({ page }) => {
  await page.goto('/tools/#numbers')
  const dec = page.getByLabel('Decimal', { exact: true })
  await expect(dec).toHaveValue('45')
  await page.getByLabel('Hex', { exact: true }).fill('1FF')
  await expect(page.getByRole('alert')).toBeVisible()
  await expect(dec).toHaveValue('45')
  await page.getByRole('button', { name: '32 bits' }).click()
  await page.getByRole('button', { name: 'A bit 31', exact: true }).click()
  await expect(dec).toHaveValue('2147483693')
  await page.getByRole('link', { name: 'Bitwise operations' }).click()
  await page.getByRole('button', { name: 'LSR', exact: true }).click()
  await page.getByLabel('Shift distance').selectOption('31')
  await expect(page.locator('output')).toHaveText('0x00000001 · 1')
  await page.getByRole('button', { name: '8 bits' }).click()
  await page.getByRole('button', { name: 'AND', exact: true }).click()
  await page.getByRole('button', { name: 'Clear bit 5' }).click()
  await expect(page.locator('output')).toHaveText('0x0D · 13')
  await page.getByRole('button', { name: 'NOT', exact: true }).click()
  await expect(page.locator('output')).toHaveText('0xD2 · 210')
  await expect(page.locator('.snippets')).toContainText('0xFFFFFFD2')
})

test('conversion practice and back navigation', async ({ page }) => {
  await page.goto('/tools/#numbers')
  await page.getByRole('link', { name: 'Conversion practice' }).click()
  const answer = page.getByLabel('Your answer')
  await answer.fill('78')
  await page.getByText('Check answer').click()
  await expect(page.getByRole('status')).toContainText('Try again')
  await answer.fill('101101')
  await page.getByText('Check answer').click()
  await page.getByText('Next question').click()
  await expect(answer).toHaveValue('')
  await page.goBack()
  await expect(page.getByRole('heading', { name: 'Decimal, binary and hex' })).toBeVisible()
})

test('all pages and tool tabs fit a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  for (const path of [
    '/',
    '/hardware/',
    '/tools/',
    '/tools/#numbers',
    '/tools/#bitwise',
    '/tools/#practice',
  ]) {
    await page.goto(path)
    if (path.includes('#'))
      await expect(page.locator('.tool-nav [aria-current]')).toHaveAttribute('href', path.slice(7))
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBeLessThanOrEqual(360)
  }
})
