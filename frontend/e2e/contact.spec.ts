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
  await expect(page.getByRole('button', { name: 'Index' })).toBeVisible()
})

test('“Volver al inicio” salta al Hero desde el final', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Volver al inicio' }).click()
  await expect.poll(() => page.evaluate(() => scrollY), { timeout: 5000 }).toBe(0)
  await expect(page.locator('#top')).toBeFocused()
  await expect(page.locator('#jump-curtain')).toBeHidden()
})

test('TC-03 el formulario envía a Web3Forms (simulado) y confirma', async ({ page }) => {
  let sent: Record<string, string> | null = null
  await page.route('https://api.web3forms.com/submit', async (route) => {
    const raw = route.request().postData() ?? ''
    sent = Object.fromEntries([...raw.matchAll(/name="([^"]+)"\r\n\r\n([^\r]*)/g)].map((m) => [m[1], m[2]]))
    await route.fulfill({ json: { success: true, message: 'Email sent successfully!' } })
  })
  await page.goto('/')
  await page.getByLabel('Nombre').fill('Ada')
  await page.getByLabel('Email').fill('ada@example.com')
  await page.getByLabel('Mensaje').fill('Hola, necesito una web con tests.')
  await page.getByRole('button', { name: 'Enviar' }).click()
  await expect(page.locator('form').getByText('Mensaje recibido', { exact: false })).toBeVisible()
  expect(sent).toMatchObject({ name: 'Ada', email: 'ada@example.com', message: 'Hola, necesito una web con tests.' })
  expect(sent!.access_key).toBeTruthy()
})

test('índice salta directo a Proyectos', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Índice' }).click()
  await page.locator('#site-index').getByRole('link', { name: /Proyectos/ }).click()
  await expect(page.locator('#proyectos')).toBeFocused({ timeout: 5000 })
  await expect(page.locator('#proyectos')).toBeInViewport()
})

test('vista simple: sin pins y se puede volver', async ({ page }) => {
  await page.goto('/?simple=1')
  await expect(page.locator('html')).toHaveClass(/simple/)
  expect(await page.locator('.pin-spacer').count()).toBe(0)
  await page.getByRole('button', { name: /Vista animada/ }).first().click()
  await expect(page.locator('html')).not.toHaveClass(/simple/)
})
