import { mkdir, readFile, realpath, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import sharp from 'sharp'

const projectRoot = fileURLToPath(new URL('../../', import.meta.url))

function inside(root, file) {
  const relative = path.relative(root, file)
  return relative !== '' && relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative)
}

function integer(value, name, max = 32768) {
  const number = Number(value)
  if (!Number.isInteger(number) || number < 1 || number > max) {
    throw new Error(`${name} phải là số nguyên từ 1 đến ${max}.`)
  }
  return number
}

// Resolve existing ancestors too, so a linked output directory cannot redirect writes.
async function physicalPath(file) {
  try {
    return await realpath(file)
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
    const parent = path.dirname(file)
    if (parent === file) throw error
    return path.join(await physicalPath(parent), path.basename(file))
  }
}

export async function exportImage(options, rootDir = projectRoot) {
  const config = JSON.parse(await readFile(path.join(rootDir, 'tools/image-export/config.json'), 'utf8'))
  const sourceRoot = path.resolve(rootDir, config.sourceRoot)
  const outputRoot = path.resolve(rootDir, config.outputRoot)
  if (!inside(rootDir, sourceRoot) || !inside(rootDir, outputRoot)) {
    throw new Error('Thư mục nguồn và đích phải nằm trong dự án.')
  }
  if (sourceRoot === outputRoot || inside(sourceRoot, outputRoot) || inside(outputRoot, sourceRoot)) {
    throw new Error('Thư mục nguồn và đích phải tách biệt.')
  }
  if (!options.input || !options.output) throw new Error('Cần chỉ định --input và --output.')
  const source = path.resolve(rootDir, options.input)
  if (!inside(sourceRoot, source) || !inside(await physicalPath(sourceRoot), await realpath(source))) {
    throw new Error('Ảnh nguồn phải nằm trong thư mục art đã cấu hình.')
  }
  const relativeOutput = options.output.replaceAll('\\', '/')
  const category = relativeOutput.split('/')[0]
  if (!Object.hasOwn(config.presets, category)) {
    throw new Error(`Đích phải bắt đầu bằng: ${Object.keys(config.presets).join(', ')}.`)
  }
  const preset = config.presets[category]
  const width = integer(options.width ?? preset.width, 'width')
  const height = integer(options.height ?? preset.height, 'height')
  const quality = integer(options.quality ?? config.quality, 'quality', 100)
  const format = options.format ?? config.format
  if (!['webp', 'png'].includes(format)) throw new Error('Chỉ hỗ trợ định dạng webp hoặc png.')
  const extension = path.extname(relativeOutput).toLowerCase()
  if (extension && extension !== `.${format}`) throw new Error(`Tên ảnh đích phải có đuôi .${format} hoặc không có đuôi.`)
  const destination = path.resolve(outputRoot, extension ? relativeOutput : `${relativeOutput}.${format}`)
  const physicalDestination = await physicalPath(destination)
  if (!inside(outputRoot, destination) || !inside(await physicalPath(outputRoot), physicalDestination)) {
    throw new Error('Đường dẫn đích vượt khỏi thư mục xuất ảnh.')
  }
  if (await realpath(source) === physicalDestination) throw new Error('Không được ghi đè ảnh nguồn.')
  try {
    await stat(destination)
    if (!options.overwrite) throw new Error('Ảnh đích đã tồn tại. Dùng --overwrite nếu muốn thay bản trong game.')
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }
  const metadata = await sharp(source).metadata()
  if (!['png', 'jpeg', 'webp', 'avif'].includes(metadata.format) || (metadata.pages ?? 1) > 1) {
    throw new Error('Chỉ nhận ảnh tĩnh PNG, JPEG, WebP hoặc AVIF.')
  }
  let pipeline = sharp(source).rotate().resize({ width, height, fit: 'inside', withoutEnlargement: true })
  pipeline = format === 'png'
    ? pipeline.png({ compressionLevel: 9 })
    : pipeline.webp({ quality, alphaQuality: 100, lossless: Boolean(options.lossless), effort: 6 })
  const { data, info } = await pipeline.toBuffer({ resolveWithObject: true })
  const sourceBytes = (await stat(source)).size
  if (!options.dryRun) {
    await mkdir(path.dirname(destination), { recursive: true })
    await writeFile(destination, data, { flag: options.overwrite ? 'w' : 'wx' })
  }
  return {
    source: path.relative(rootDir, source),
    destination: path.relative(rootDir, destination),
    width: info.width, height: info.height,
    sourceBytes, outputBytes: data.length,
    savedPercent: Math.round((1 - data.length / sourceBytes) * 1000) / 10,
    dryRun: Boolean(options.dryRun),
  }
}

async function main() {
  const { values } = parseArgs({ options: {
    input: { type: 'string' }, output: { type: 'string' },
    width: { type: 'string' }, height: { type: 'string' },
    quality: { type: 'string' }, format: { type: 'string' },
    lossless: { type: 'boolean' }, overwrite: { type: 'boolean' },
    'dry-run': { type: 'boolean' }, help: { type: 'boolean' },
  } })
  if (values.help) {
    console.log(`Xuất ảnh từ art/ sang game/assets/images/ (đường dẫn tính từ gốc dự án).

npm.cmd run image:export -- --input art/characters/huy/sprites/huy-sprite-neutral-v001.png --output characters/huy/dong-phuc-neutral

--output       Đường dẫn trong thư mục xuất: characters/, objects/, backgrounds/, scenes/
--width        Chiều rộng tối đa (pixel)
--height       Chiều cao tối đa (pixel)
--quality      Chất lượng WebP 1–100 (mặc định 85)
--format       webp hoặc png (mặc định webp)
--lossless     Nén WebP không mất dữ liệu sau bước thu nhỏ
--overwrite    Cho phép thay ảnh đích đã tồn tại
--dry-run      Nén thử và báo dung lượng; không tạo thư mục hay lưu ảnh

Giữ tỷ lệ, nền trong suốt; không cắt, không phóng lớn, không sửa ảnh nguồn.
Giới hạn kích thước mặc định nằm trong tools/image-export/config.json.`)
    return
  }
  const result = await exportImage({ ...values, dryRun: values['dry-run'] })
  console.log(JSON.stringify(result, null, 2))
  if (result.outputBytes >= result.sourceBytes) console.log('Lưu ý: bản xuất không nhỏ hơn bản gốc; hãy điều chỉnh kích thước hoặc quality.')
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => { console.error(`Không xuất được ảnh: ${error.message}`); process.exitCode = 1 })
}
