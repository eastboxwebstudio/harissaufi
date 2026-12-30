/**
 * prepare-images.mjs
 * ------------------------------------------------------------------
 * Derives every production image asset from the two original source
 * files supplied by the firm:
 *
 *   logo.png   — firm monogram + wordmark (grey on white)
 *   saufi.png  — photograph of Saufi Nasir, Peguam Syarie
 *
 * Run:  SRC_LOGO=/path/to/logo.png SRC_PHOTO=/path/to/saufi.png node scripts/prepare-images.mjs
 *
 * The originals are never modified. Output goes to public/images/.
 * ------------------------------------------------------------------
 */
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const SRC_LOGO = process.env.SRC_LOGO;
const SRC_PHOTO = process.env.SRC_PHOTO;
if (!SRC_LOGO || !SRC_PHOTO) {
  console.error(
    'Usage: SRC_LOGO=/path/to/logo.png SRC_PHOTO=/path/to/saufi.png node scripts/prepare-images.mjs'
  );
  process.exit(1);
}
const OUT = path.resolve('public/images');

const NAVY = { r: 0x14, g: 0x24, b: 0x3a };
const IVORY = { r: 0xf7, g: 0xf5, b: 0xef };

await mkdir(path.join(OUT, 'brand'), { recursive: true });
await mkdir(path.join(OUT, 'portrait'), { recursive: true });

/* ------------------------------------------------------------------ *
 * 1. Brand marks
 *    The supplied logo is a solid monochrome mark on an opaque white
 *    field. We convert luminance into an alpha channel so the mark can
 *    sit on ivory, white or navy without a visible plate, then tint it.
 * ------------------------------------------------------------------ */
async function tintedLogo(input, { left, top, width, height }, color, outFile, scale = 2) {
  const region = { left, top, width, height };
  const { data, info } = await sharp(input)
    .extract(region)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, p = 0; i < data.length; i += info.channels, p += 4) {
    const lum = (data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114) / 255;
    const alpha = Math.round(Math.min(1, Math.max(0, (1 - lum) * 1.06)) * 255);
    out[p] = color.r;
    out[p + 1] = color.g;
    out[p + 2] = color.b;
    out[p + 3] = alpha;
  }

  await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .resize({ width: Math.round(info.width * scale), kernel: 'lanczos3' })
    .trim({ threshold: 2 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, 'brand', outFile));

  console.log('  ✓', outFile);
}

const MONOGRAM = { left: 206, top: 42, width: 330, height: 256 };
const FULL = { left: 83, top: 42, width: 576, height: 423 };

console.log('Brand marks:');
// 256px wide is ample for the largest on-screen use (86px) at 3x density.
await tintedLogo(SRC_LOGO, MONOGRAM, NAVY, 'mark-navy.png', 256 / MONOGRAM.width);
await tintedLogo(SRC_LOGO, MONOGRAM, IVORY, 'mark-ivory.png', 256 / MONOGRAM.width);
await tintedLogo(SRC_LOGO, FULL, NAVY, 'logo-navy.png', 2.2);
await tintedLogo(SRC_LOGO, FULL, IVORY, 'logo-ivory.png', 2.2);

/* ------------------------------------------------------------------ *
 * 2. Portrait of Saufi Nasir
 *    Crops are compositional, not generative: no retouching of facial
 *    identity, no synthetic content.
 * ------------------------------------------------------------------ */
const portraitCrop = { left: 130, top: 0, width: 751, height: 939 }; // 4:5
const wideCrop = { left: 0, top: 150, width: 919, height: 613 };     // 3:2

console.log('Portrait:');
for (const w of [560, 760, 1100]) {
  const buf = await sharp(SRC_PHOTO)
    .extract(portraitCrop)
    .resize({ width: w, kernel: 'lanczos3' })
    .sharpen({ sigma: 0.6 })
    .toFormat('webp', { quality: 82, effort: 6 })
    .toBuffer();
  const name = `portrait/saufi-nasir-${w}.webp`;
  await sharp(buf).toFile(path.join(OUT, name));
  console.log('  ✓', name);
}

for (const w of [720, 1080, 1400]) {
  const buf = await sharp(SRC_PHOTO)
    .extract(wideCrop)
    .resize({ width: w, kernel: 'lanczos3' })
    .sharpen({ sigma: 0.6 })
    .toFormat('webp', { quality: 82, effort: 6 })
    .toBuffer();
  const name = `portrait/saufi-nasir-wide-${w}.webp`;
  await sharp(buf).toFile(path.join(OUT, name));
  console.log('  ✓', name);
}

/* ------------------------------------------------------------------ *
 * 3. Social sharing card — brand mark on navy, no invented copy.
 * ------------------------------------------------------------------ */
console.log('Open Graph card:');
const ogSvg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0D1928"/>
  <g stroke="#B49A69" stroke-opacity="0.16" fill="none">
    ${Array.from({ length: 14 }, (_, i) => `<line x1="${i * 90}" y1="0" x2="${i * 90 - 300}" y2="630"/>`).join('')}
  </g>
  <rect x="56" y="56" width="1088" height="518" fill="none" stroke="#B49A69" stroke-opacity="0.35"/>
</svg>`;
const ogBase = await sharp(Buffer.from(ogSvg)).png().toBuffer();
const mark = await sharp(path.join(OUT, 'brand', 'mark-ivory.png')).resize({ width: 300 }).toBuffer();
const markMeta = await sharp(mark).metadata();
await sharp(ogBase)
  .composite([{ input: mark, left: Math.round((1200 - markMeta.width) / 2), top: Math.round((630 - markMeta.height) / 2) }])
  .toFormat('jpeg', { quality: 88 })
  .toFile(path.join(OUT, 'og-default.jpg'));
console.log('  ✓ og-default.jpg');

/* ------------------------------------------------------------------ *
 * 4. Favicon — monogram only, square canvas.
 * ------------------------------------------------------------------ */
const favMark = await sharp(path.join(OUT, 'brand', 'mark-navy.png')).resize({ width: 340, height: 340, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
await sharp({ create: { width: 512, height: 512, channels: 4, background: '#14243A' } })
  .composite([{ input: await sharp(path.join(OUT, 'brand', 'mark-ivory.png')).resize({ width: 340, height: 340, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer(), gravity: 'center' }])
  .png()
  .toFile(path.join(OUT, 'icon-512.png'));
console.log('  ✓ icon-512.png');

console.log('\nDone.');
