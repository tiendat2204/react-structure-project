import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('redirects to login, signs in and lists examples', async ({ page }) => {
  await page.goto('/examples')
  await expect(page).toHaveURL(/\/login/)

  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page).toHaveURL(/\/examples/)
  await expect(page.getByRole('heading', { name: 'Examples', level: 1 })).toBeVisible()
  await expect(page.getByRole('cell', { name: 'Example 1', exact: true })).toBeVisible()
})

test('login page has no serious accessibility violations', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible()
  // The card fades in; measuring contrast mid-fade reports false violations, so wait for full opacity.
  await expect(page.getByRole('heading', { name: 'Sign in' }).locator('xpath=ancestor::*[@style][1]')).toHaveCSS(
    'opacity',
    '1'
  )

  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
  const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')

  expect(serious).toEqual([])
})
