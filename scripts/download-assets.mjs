import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, '..', 'public');

const BASE_URL = 'https://cogito.md';

const ASSETS = [
  '/assets/glyph-raw-dark-nopadding.png',
  '/assets/glyph-raw-light-nopadding.png',
  '/assets/app-icon-light.png',
  '/assets/app-icon-dark.png',
  '/assets/hero-source-light.png',
  '/assets/hero-source-dark.png',
  '/assets/hero-preview-light.png',
  '/assets/hero-preview-dark.png',
  '/assets/section-writing-light.png',
  '/assets/section-writing-dark.png',
  '/assets/section-navigation-light.png',
  '/assets/section-navigation-dark.png',
  '/assets/section-agents-light.png',
  '/assets/section-agents-dark.png',
  '/assets/section-details-light.png',
  '/assets/section-details-dark.png',
  '/assets/section-info-light.png',
  '/assets/section-info-dark.png',
  '/assets/section-wikilinks-light.png',
  '/assets/section-wikilinks-dark.png',
  '/assets/section-typefully-light.png',
  '/assets/section-typefully-dark.png',
];

async function downloadAsset(path) {
  const url = BASE_URL + path;
  const destPath = join(publicDir, path);
  const destDir = dirname(destPath);

  if (!existsSync(destDir)) {
    await mkdir(destDir, { recursive: true });
  }

  if (existsSync(destPath)) {
    console.log(`✓ Already exists: ${path}`);
    return;
  }

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buffer = await res.arrayBuffer();
    await writeFile(destPath, Buffer.from(buffer));
    console.log(`✓ Downloaded: ${path}`);
  } catch (err) {
    console.error(`✗ Failed: ${path} — ${err.message}`);
  }
}

// Download 4 at a time
async function downloadAll() {
  console.log(`Downloading ${ASSETS.length} assets from ${BASE_URL}...\n`);
  for (let i = 0; i < ASSETS.length; i += 4) {
    const batch = ASSETS.slice(i, i + 4);
    await Promise.all(batch.map(downloadAsset));
  }
  console.log('\nDone!');
}

downloadAll();
