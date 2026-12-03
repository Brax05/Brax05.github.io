import { expect, test } from '@playwright/test'

test('TC-01 contacto rechaza un email inválido', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Email').fill('brax@@tinta')
  await page.getByLabel('Nombre').fill('Ada')
  await page.getByLabel('Mensaje').fill('Hola, necesito una web con tests.')
  await page.getByRole('button', { name: 'Enviar' }).click()
  // dentro del form: la escena QA también muestra este texto en su snippet de código
  await expect(page.locator('form').getByText('Email inválido', { exact: true })).toBeVisible()
})

test('TC-02 /projects usa respaldo si la API cae', async ({ page }) => {
  await page.route('**/projects', (r) => r.abort())
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Microverse' })).toBeAttached()
})

test('cada viñeta enlaza a la demo o a GitHub', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('link', { name: /Microverse — /i })).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=com.microverse.app')
  await expect(page.getByRole('link', { name: /^Cloe — /i })).toHaveAttribute('href', /github\.com\/Brax05\//)
})

test('el Hero carga primero', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'BRAX' })).toBeVisible()
})

test('toggle de idioma cambia a inglés', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch to English' }).click()
  await expect(page.getByRole('button', { name: 'Contact' })).toBeVisible()
})

test('“Volver al inicio” salta al Hero desde el final', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Volver al inicio' }).click()
  await expect.poll(() => page.evaluate(() => scrollY), { timeout: 5000 }).toBe(0)
  await expect(page.locator('#top')).toBeFocused()
  await expect(page.locator('#jump-curtain')).toBeHidden()
})
