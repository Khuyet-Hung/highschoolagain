import { expect, test } from '@playwright/test'

test('EVT-003: approved script reveals the girl by moving the shared world, then restarts', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/?scene=evt003')
  const scene = page.locator('.scene')
  const advance = scene.locator('.advance')
  await expect(advance).toBeVisible()
  await page.getByRole('slider', { name: 'Tốc độ chữ' }).fill('100')
  await expect(scene.locator('.scene-layer')).toHaveCount(10)
  expect(await scene.locator('.scene-layer').evaluateAll(images => images.every(image => (image as HTMLImageElement).naturalWidth > 0 && (image as HTMLImageElement).src.includes('.webp')))).toBe(true)
  const stage = (await scene.boundingBox())!
  const girl = scene.locator('[data-layer="phuong-anh"]')
  const initialGirl = (await girl.boundingBox())!
  expect(initialGirl.x + initialGirl.width).toBeLessThan(stage.x)
  const dialogueBox = await scene.locator('.dialogue').boundingBox()
  const lines = ['Một khởi đầu mới.', 'Không biết sẽ thế nào đây.', 'Hy vọng mọi chuyện sẽ tốt.', 'Trường rộng ghê.', '10C10… Không biết nằm bên nào nữa.', 'Hay hỏi thử ai đó ta.', 'Mà thôi đi.']
  for (const line of lines) {
    if (await scene.getAttribute('data-phase') === 'typing') await advance.click()
    await expect(scene.locator('.dialogue-text')).toHaveText(line)
    await expect(scene.locator('.speaker')).toHaveCount(0)
    await advance.click()
  }
  await expect(scene).toHaveAttribute('data-phase', 'moving')
  await expect(advance).toBeDisabled()
  await advance.evaluate(button => { for (let i = 0; i < 10; i++) (button as HTMLButtonElement).click() })
  await expect(scene).toHaveAttribute('data-phase', /typing|waiting/)
  await expect(scene.locator('.dialogue-text')).toHaveText('…')
  expect(await scene.locator('.dialogue').boundingBox()).toEqual(dialogueBox)
  const revealedGirl = (await girl.boundingBox())!
  expect(revealedGirl.x).toBeGreaterThan(stage.x)
  expect(revealedGirl.x + revealedGirl.width).toBeLessThan(stage.x + stage.width * 0.35)
  const bg = (await scene.locator('[data-layer="background"]').boundingBox())!
  expect(bg.x).toBeLessThanOrEqual(stage.x + 1)
  expect(bg.x + bg.width).toBeGreaterThanOrEqual(stage.x + stage.width - 1)
  await page.screenshot({ path: 'test-results/evt-003-reveal.png' })
  for (const line of ['…', 'Bạn kia…', 'Đẹp quá nhỉ.']) {
    if (await scene.getAttribute('data-phase') === 'typing') await advance.click()
    await expect(scene.locator('.dialogue-text')).toHaveText(line)
    await advance.click()
  }
  await expect(scene).toHaveAttribute('data-phase', 'complete')
  await page.getByRole('button', { name: 'Chạy kịch bản EVT-003', exact: true }).click()
  await expect(scene).toHaveAttribute('data-phase', 'typing')
  const restartedGirl = (await girl.boundingBox())!
  expect(restartedGirl.x + restartedGirl.width).toBeLessThan(stage.x)
  expect(errors).toEqual([])
})

test('EVT-003: layout controls alter only the chosen layer and preserve aspect on narrow screens', async ({ page }) => {
  await page.goto('/?scene=evt003')
  await page.getByRole('button', { name: 'Căn khung thấy Phương Anh' }).click()
  const girl = page.locator('[data-layer="phuong-anh"]')
  const group = page.locator('[data-layer="group-01"]')
  await expect(girl).toBeVisible()
  const before = (await girl.boundingBox())!
  // Compare scene-local coordinates: Playwright scrolls to controls below the stage.
  const groupBefore = await group.evaluate(el => ({ left: (el as HTMLElement).offsetLeft, top: (el as HTMLElement).offsetTop, width: (el as HTMLElement).offsetWidth, height: (el as HTMLElement).offsetHeight }))
  await page.getByRole('slider', { name: 'Chiều cao ảnh' }).fill('14')
  await expect.poll(async () => (await girl.boundingBox())!.height).toBeLessThan(before.height)
  expect(await group.evaluate(el => ({ left: (el as HTMLElement).offsetLeft, top: (el as HTMLElement).offsetTop, width: (el as HTMLElement).offsetWidth, height: (el as HTMLElement).offsetHeight }))).toEqual(groupBefore)
  await page.getByRole('checkbox', { name: 'Hiện lớp đã chọn' }).uncheck()
  await expect(girl).toHaveCount(0)
  await page.getByRole('checkbox', { name: 'Hiện lớp đã chọn' }).check()
  await expect(girl).toHaveCount(1)
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Tải bố cục JSON' }).click()
  expect((await download).suggestedFilename()).toBe('evt-003-layout.json')
  await page.getByRole('button', { name: 'Khôi phục bố cục thử' }).click()
  await expect(page.getByRole('slider', { name: 'Chiều cao ảnh' })).toHaveValue('16.5')
  await page.getByRole('button', { name: 'Căn khung đầu' }).click()
  await page.screenshot({ path: 'test-results/evt-003-opening-layout.png' })
  await page.setViewportSize({ width: 390, height: 844 })
  const box = (await page.locator('.scene').boundingBox())!
  expect(box.width / box.height).toBeCloseTo(16 / 9, 2)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})
