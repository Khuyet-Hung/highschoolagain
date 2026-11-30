import { chromium, expect, test } from '@playwright/test'

const origin = 'http://127.0.0.1:5188/'

test('reopens a persistent browser profile offline and continues playing from IndexedDB', async ({}, info) => {
  const profile = info.outputPath('browser-profile')
  let context = await chromium.launchPersistentContext(profile, { channel: 'msedge', headless: true, viewport: { width: 1440, height: 1100 } })
  try {
    let page = context.pages()[0]
    await page.goto(origin)
    await expect(page.getByRole('complementary', { name: 'Trạng thái offline' })).toHaveAttribute('data-ready', 'true', { timeout: 30_000 })
    await page.getByRole('button', { name: 'Thử lưu và tải', exact: true }).click()
    await expect(page.getByRole('status')).toContainText('Kho lưu đã sẵn sàng')
    await page.getByRole('button', { name: 'Xác nhận ngủ', exact: true }).click()
    await expect(page.getByTestId('save-world')).toContainText('08/01/2000 · 06:00')
    await page.getByRole('article', { name: 'Ô thủ công 1', exact: true }).getByRole('button', { name: 'Lưu', exact: true }).click()
    await expect(page.getByRole('status')).toContainText('Đã lưu ô thủ công 1')
    await context.close()

    // A new browser process and window with the same disk profile, offline before navigation.
    context = await chromium.launchPersistentContext(profile, { channel: 'msedge', headless: true, viewport: { width: 1440, height: 1100 } })
    await context.setOffline(true)
    page = context.pages()[0]
    await page.goto(origin)
    const status = page.getByRole('complementary', { name: 'Trạng thái offline' })
    await expect(status).toHaveAttribute('data-ready', 'true', { timeout: 15_000 })
    await expect(status).toContainText('Đang ngắt mạng')
    await expect(page.locator('.advance')).toBeVisible()
    expect(await page.locator('.scene-layer').evaluateAll(images => images.every(image => (image as HTMLImageElement).naturalWidth > 0))).toBe(true)
    await page.getByRole('button', { name: 'Thử kịch bản Ink', exact: true }).click()
    await page.locator('.advance').click()
    await page.locator('.advance').click()
    await expect(page.locator('.speaker')).toHaveText('Huy')
    await page.locator('.advance').click()
    await page.locator('.advance').click()
    await page.getByRole('button', { name: 'Kiểm tra nhánh B', exact: true }).click()
    await page.locator('.advance').click()
    await expect(page.locator('.dialogue-text')).toContainText('nhánh B')
    await page.getByRole('button', { name: 'Thử lưu và tải', exact: true }).click()
    await page.getByRole('article', { name: 'Ô thủ công 1', exact: true }).getByRole('button', { name: 'Tải', exact: true }).click()
    await expect(page.getByTestId('save-world')).toContainText('08/01/2000 · 06:00')
    await page.getByLabel('Giờ báo thức', { exact: true }).fill('08:00')
    await page.getByRole('button', { name: 'Xác nhận ngủ', exact: true }).click()
    await expect(page.getByTestId('save-world')).toContainText('08/01/2000 · 08:00')
    await page.screenshot({ path: info.outputPath('offline-reopened.png') })
  } finally { await context.close() }
})

test('detects a missing cached asset, stays unready offline and repairs it online', async ({ page, context }) => {
  await page.goto(origin)
  const status = page.getByRole('complementary', { name: 'Trạng thái offline' })
  await expect(status).toHaveAttribute('data-ready', 'true', { timeout: 30_000 })
  const deleted = await page.evaluate(async () => {
    for (const name of await caches.keys()) {
      const cache = await caches.open(name)
      const request = (await cache.keys()).find(request => request.url.includes('huy-sprite') && request.url.includes('.png'))
      if (request) return cache.delete(request)
    }
    return false
  })
  expect(deleted).toBe(true)
  await context.setOffline(true)
  await expect(status).toHaveAttribute('data-ready', 'false')
  await page.getByRole('button', { name: 'Tải/kiểm tra nội dung offline', exact: true }).click()
  await expect(status).toContainText('Chưa tải đủ nội dung')
  await expect(status).toHaveAttribute('data-ready', 'false')
  await context.setOffline(false)
  await expect(page.getByRole('button', { name: 'Tải/kiểm tra nội dung offline', exact: true })).toBeEnabled()
  await page.getByRole('button', { name: 'Tải/kiểm tra nội dung offline', exact: true }).click()
  await expect(status).toHaveAttribute('data-ready', 'true', { timeout: 15_000 })
  await context.setOffline(true)
  await page.reload()
  await expect(status).toHaveAttribute('data-ready', 'true')
  await expect(page.locator('.advance')).toBeVisible()
  expect(await page.locator('[data-layer="huy"]').evaluate(image => (image as HTMLImageElement).naturalWidth > 0)).toBe(true)
})
