// Renders the 1200x630 social cards in public/og from scripts/og/template.html.
//
//   node scripts/render-og.mjs
//
// Needs Playwright (Chromium) on the machine. Run it again after changing the
// headline or a service page's title, then commit the images.

import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TEMPLATE = pathToFileURL(join(ROOT, 'scripts', 'og', 'template.html')).href;
const OUT = join(ROOT, 'public', 'og');

const SERVICE_SUB = 'Fixed price, agreed in writing. Built by the founders.';

// Keep in step with HERO in lib/home-content.ts and SERVICE_PAGES in lib/service-pages.ts.
const CARDS = [
  {
    file: 'home.png',
    eyebrow: 'Website & app development in Sri Lanka',
    title: 'Your business at the centre.',
    accent: 'Software built around it.',
    sub: '',
  },
  {
    file: 'website-development-sri-lanka.png',
    eyebrow: 'Orbitra Tech · Beruwala, Sri Lanka',
    title: 'Website development',
    accent: 'in Sri Lanka',
    sub: SERVICE_SUB,
    active: 'website',
  },
  {
    file: 'mobile-app-development-sri-lanka.png',
    eyebrow: 'Orbitra Tech · Beruwala, Sri Lanka',
    title: 'Mobile app development',
    accent: 'in Sri Lanka',
    sub: SERVICE_SUB,
    active: 'mobile',
  },
  {
    file: 'ecommerce-development-sri-lanka.png',
    eyebrow: 'Orbitra Tech · Beruwala, Sri Lanka',
    title: 'E-commerce development',
    accent: 'in Sri Lanka',
    sub: SERVICE_SUB,
    active: 'store',
  },
  {
    file: 'digital-transformation-sri-lanka.png',
    eyebrow: 'Orbitra Tech · Beruwala, Sri Lanka',
    title: 'Business automation',
    accent: 'in Sri Lanka',
    sub: SERVICE_SUB,
    active: 'automation',
  },
];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const { file, ...fields } of CARDS) {
  await page.goto(`${TEMPLATE}?${new URLSearchParams(fields)}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(OUT, file), type: 'png' });
  console.log(`wrote public/og/${file}`);
}
await browser.close();
