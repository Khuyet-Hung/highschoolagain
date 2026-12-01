import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, writeFile, access, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import sharp from 'sharp'
import { exportImage } from './export-image.mjs'

// Release file handles promptly on Windows when removing temporary fixtures.
sharp.cache(false)

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'highschool-image-'))
  t.after(() => {
    assert.equal(path.dirname(root), os.tmpdir())
    assert.ok(path.basename(root).startsWith('highschool-image-'))
    return rm(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
  })
  await mkdir(path.join(root, 'art'))
  await mkdir(path.join(root, 'tools/image-export'), { recursive: true })
  await writeFile(path.join(root, 'tools/image-export/config.json'), JSON.stringify({
    sourceRoot: 'art', outputRoot: 'game/assets/images', format: 'webp', quality: 85,
    presets: { characters: { width: 32, height: 32 } },
  }))
  const source = await sharp({ create: { width: 80, height: 40, channels: 4,
    background: { r: 80, g: 120, b: 160, alpha: 0.5 } } }).png().toBuffer()
  await writeFile(path.join(root, 'art', 'source.png'), source)
  return { root, source, options: { input: 'art/source.png', output: 'characters/example' } }
}

test('exports WebP at the bounded size, preserves alpha and leaves source intact', async t => {
  const { root, source, options } = await fixture(t)
  const result = await exportImage(options, root)
  assert.equal(result.width, 32)
  assert.equal(result.height, 16)
  const exported = await sharp(path.join(root, result.destination)).metadata()
  assert.equal(exported.format, 'webp')
  assert.equal(exported.hasAlpha, true)
  const { data } = await sharp(path.join(root, result.destination)).raw().toBuffer({ resolveWithObject: true })
  assert.ok(data[3] >= 127 && data[3] <= 129)
  assert.deepEqual(await readFile(path.join(root, options.input)), source)
})

test('dry run encodes but does not create output directories', async t => {
  const { root, options } = await fixture(t)
  const result = await exportImage({ ...options, dryRun: true }, root)
  assert.ok(result.outputBytes > 0)
  await assert.rejects(access(path.join(root, 'game')), { code: 'ENOENT' })
})

test('refuses overwrite by default and replaces only when explicitly requested', async t => {
  const { root, options } = await fixture(t)
  const result = await exportImage(options, root)
  const first = await readFile(path.join(root, result.destination))
  await assert.rejects(exportImage({ ...options, width: 16 }, root), /đã tồn tại/)
  assert.deepEqual(await readFile(path.join(root, result.destination)), first)
  const updated = await exportImage({ ...options, width: 16, overwrite: true }, root)
  assert.equal(updated.width, 16)
})

test('does not enlarge small images and supports PNG', async t => {
  const { root, options } = await fixture(t)
  const result = await exportImage({ ...options, format: 'png', width: 100, height: 100 }, root)
  assert.equal(result.width, 80)
  assert.equal(result.height, 40)
  assert.equal((await sharp(path.join(root, result.destination)).metadata()).format, 'png')
})

test('rejects invalid options and paths escaping source or destination', async t => {
  const { root, options } = await fixture(t)
  await assert.rejects(exportImage({ ...options, input: 'tools/image-export/config.json' }, root), /nguồn/)
  await assert.rejects(exportImage({ ...options, output: 'characters/../../../../escape' }, root), /vượt khỏi/)
  await assert.rejects(exportImage({ ...options, output: 'unknown/a' }, root), /bắt đầu/)
  await assert.rejects(exportImage({ ...options, quality: 101 }, root), /quality/)
  await assert.rejects(exportImage({ ...options, width: 0 }, root), /width/)
  await assert.rejects(exportImage({ ...options, output: 'characters/a.jpg' }, root), /đuôi/)
  await assert.rejects(exportImage({ ...options, format: 'jpeg' }, root), /định dạng/)
})
