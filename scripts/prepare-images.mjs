import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const rootDir = process.cwd();
const sourceDir = path.join(rootDir, 'assets-source');
const publicImagesDir = path.join(rootDir, 'public', 'images');

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function processKeyframes() {
  const outDir = path.join(publicImagesDir, 'keyframes');
  await ensureDir(outDir);

  for (let i = 1; i <= 5; i++) {
    const input = path.join(sourceDir, 'keyframes', `k${i}.jpg`);
    await sharp(input)
      .resize({ width: 1440, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(outDir, `k${i}-desktop.webp`));

    await sharp(input)
      .resize({ width: 720, withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(path.join(outDir, `k${i}-mobile.webp`));

    console.log(`Processed keyframe k${i}`);
  }
}

async function processProducts() {
  const outDir = path.join(publicImagesDir, 'products');
  await ensureDir(outDir);

  const products = [
    'filter-media',
    'aggregates',
    'decorative-stones',
    'civil-construction',
  ];

  for (const name of products) {
    const input = path.join(sourceDir, 'products', `${name}.jpg`);
    await sharp(input)
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(outDir, `${name}-1200.webp`));

    await sharp(input)
      .resize({ width: 800, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join(outDir, `${name}-800.webp`));

    console.log(`Processed product ${name}`);
  }
}

async function generateOgImage() {
  const input = path.join(sourceDir, 'keyframes', 'k1.jpg');
  const outPath = path.join(rootDir, 'public', 'og-image.jpg');

  const overlaySvg = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#141312" stop-opacity="0.88" />
          <stop offset="55%" stop-color="#141312" stop-opacity="0.62" />
          <stop offset="100%" stop-color="#141312" stop-opacity="0.82" />
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#g)" />
      <rect x="64" y="64" width="6" height="502" fill="#2FA7A0" />
      <text x="96" y="130" fill="#D9B98A" font-family="Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="4">NAWAGAMUWA, SRI LANKA · CIDA &amp; NWSDB REGISTERED</text>
      <text x="96" y="255" fill="#F4F0E8" font-family="Arial Narrow, Arial, sans-serif" font-size="68" font-weight="800">ARIYARATHNA SUPPLIERS</text>
      <text x="96" y="330" fill="#F4F0E8" font-family="Arial Narrow, Arial, sans-serif" font-size="68" font-weight="800">&amp; CONSTRUCTION (PVT) LTD</text>
      <text x="96" y="410" fill="#D9B98A" font-family="Arial, sans-serif" font-size="28" font-weight="600">Filter Media · Graded Sand &amp; Aggregates · Decorative Stones</text>
      <text x="96" y="535" fill="#8C8A85" font-family="Arial, sans-serif" font-size="22">Trusted for Over 30 Years · WhatsApp 076 096 2574</text>
    </svg>
  `);

  await sharp(input)
    .resize(1200, 630, { fit: 'cover' })
    .composite([{ input: overlaySvg, top: 0, left: 0 }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(outPath);

  console.log('Generated public/og-image.jpg');
}

async function main() {
  await processKeyframes();
  await processProducts();
  await generateOgImage();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
