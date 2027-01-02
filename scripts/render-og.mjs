// Renders the 1200x630 social cards in public/og from scripts/og/template.html.
//
//   node scripts/render-og.mjs
//
// Needs Playwright (or playwright-core) on the machine; set PW_CHANNEL=chrome
// to use an installed Chrome. Run it again after changing the headline, a
// service page's title, or a product's name or tagline, then commit the images.

import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
function loadPlaywright() {
  try {
    return require('playwright');
  } catch {
    return require('playwright-core');
  }
}
const { chromium } = loadPlaywright();

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const TEMPLATE = pathToFileURL(join(ROOT, 'scripts', 'og', 'template.html')).href;
const OUT = join(ROOT, 'public', 'og');

const SERVICE_SUB = 'Fixed price, agreed in writing. Built by the founders.';

const PRODUCT_EYEBROW = 'A product by Orbitra Tech';

// Keep in step with HERO in lib/home-content.ts, SERVICE_PAGES in
// lib/service-pages.ts, and PRODUCT_DETAILS in lib/product-data.ts (title,
// tagline, logo).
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
  {
    file: 'callnet.png',
    eyebrow: PRODUCT_EYEBROW,
    title: 'Callnet',
    sub: 'Find a person. Tap call. Connect.',
    logo: '../../public/callnet-logo.png',
  },
  {
    file: 'worknet.png',
    eyebrow: PRODUCT_EYEBROW,
    title: 'Worknet',
    sub: "Find a worker. Find work. Build reputation. Manage today's jobs.",
    logo: '../../public/worknet-logo.png',
  },
  {
    file: 'gemfort.png',
    eyebrow: PRODUCT_EYEBROW,
    title: 'GemFort',
    sub: 'Trusted gems. Clear records. Real connections.',
    logo: '../../public/gemfort-icon.png',
  },
  {
    file: 'hermade.png',
    eyebrow: PRODUCT_EYEBROW,
    title: 'Hermade',
    sub: 'Start small. Become discoverable. Build something stronger.',
    logo: '../../public/hermade-logo.png',
  },
];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const { file, ...fields } of CARDS) {
  await page.goto(`${TEMPLATE}?${new URLSearchParams(fields)}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(OUT, file), type: 'png' });
  console.log(`wrote public/og/${file}`);
}
await browser.close();
