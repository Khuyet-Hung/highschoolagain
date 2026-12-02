import { chromium, expect, test } from '@playwright/test'

const origin = 'http://127.0.0.1:5188/'

test('reopens the game menu offline, preserves preferences and starts the cached story', async ({}, info) => {
  const profile = info.outputPath('browser-profile')
  let context = await chromium.launchPersistentContext(profile, { channel: 'msedge', headless: true, viewport: { width: 1440, height: 900 } })
  try {
    let page = context.pages()[0]
    await page.goto(origin)
    await page.getByRole('button', { name: 'Cài đặt', exact: true }).click()
    await expect(page.getByRole('complementary', { name: 'Trạng thái offline' })).toHaveAttribute('data-ready', 'true', { timeout: 30_000 })
    await page.getByRole('combobox', { name: 'Tốc độ chữ' }).selectOption('15')
    await context.close()
    context = await chromium.launchPersistentContext(profile, { channel: 'msedge', headless: true, viewport: { width: 1440, height: 900 } })
    await context.setOffline(true)
    page = context.pages()[0]
    await page.goto(origin)
    await expect(page.getByRole('navigation', { name: 'Menu game' })).toBeVisible()
    await page.getByRole('button', { name: 'Cài đặt', exact: true }).click()
    const status = page.getByRole('complementary', { name: 'Trạng thái offline' })
    await expect(status).toHaveAttribute('data-ready', 'true', { timeout: 15_000 })
    await expect(status).toContainText('Đang ngắt mạng')
    await expect(page.getByRole('combobox', { name: 'Tốc độ chữ' })).toHaveValue('15')
    await page.keyboard.press('Escape')
    await page.getByRole('button', { name: 'Bắt đầu', exact: true }).click()
    await expect(page.locator('.advance')).toBeVisible()
    expect(await page.locator('.scene-layer').evaluateAll(images => images.every(image => (image as HTMLImageElement).naturalWidth > 0))).toBe(true)
    await page.screenshot({ path: info.outputPath('offline-opening.png') })
  } finally { await context.close() }
})

test('detects a missing menu background and repairs the cache online', async ({ page, context }) => {
  await page.goto(origin)
  await page.getByRole('button', { name: 'Cài đặt', exact: true }).click()
  const status = page.getByRole('complementary', { name: 'Trạng thái offline' })
  await expect(status).toHaveAttribute('data-ready', 'true', { timeout: 30_000 })
  const deleted = await page.evaluate(async () => {
    for (const name of await caches.keys()) {
      const cache = await caches.open(name)
      const request = (await cache.keys()).find(request => request.url.includes('/background-') && request.url.includes('.webp'))
      if (request) return cache.delete(request)
    }
    return false
  })
  expect(deleted).toBe(true)
  await context.setOffline(true)
  await expect(status).toHaveAttribute('data-ready', 'false')
  await page.getByRole('button', { name: 'Tải/kiểm tra nội dung offline', exact: true }).click()
  await expect(status).toContainText('Chưa tải đủ nội dung')
  await context.setOffline(false)
  await expect(page.getByRole('button', { name: 'Tải/kiểm tra nội dung offline', exact: true })).toBeEnabled()
  await page.getByRole('button', { name: 'Tải/kiểm tra nội dung offline', exact: true }).click()
  await expect(status).toHaveAttribute('data-ready', 'true', { timeout: 15_000 })
  await context.setOffline(true)
  await page.reload()
  expect(await page.locator('.menu-background').evaluate(image => (image as HTMLImageElement).naturalWidth > 0)).toBe(true)
})
