// Run once: node optimize-hero.mjs
import sharp from 'sharp'
import { access, mkdir, stat } from 'node:fs/promises'

const MOBILE_SOURCE = 'source-images/hero.jpg'
const DESKTOP_SOURCE = 'source-images/hero-desktop.jpg'

const exists = (path) =>
  access(path).then(
    () => true,
    () => false,
  )

async function convert(source, width, output) {
  const { size } = await stat(source)
  const meta = await sharp(source).metadata()
  const info = await sharp(source)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 72 })
    .toFile(output)

  console.log(
    `${output}\n  from ${source}: ${meta.width} x ${meta.height}px, ${Math.round(size / 1024)} KB\n  to   ${info.width} x ${info.height}px, ${Math.round(info.size / 1024)} KB`,
  )
}

await mkdir('public/images', { recursive: true })
await convert(MOBILE_SOURCE, 900, 'public/images/hero-mobile.webp')

if (await exists(DESKTOP_SOURCE)) {
  await convert(DESKTOP_SOURCE, 1800, 'public/images/hero.webp')
} else {
  console.log(`No ${DESKTOP_SOURCE} found, using the mobile photo for desktop too.`)
  await convert(MOBILE_SOURCE, 1800, 'public/images/hero.webp')
}