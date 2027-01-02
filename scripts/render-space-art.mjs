// Renders the procedural space artwork into public/space:
// nebulae, star tiles, planets, and the hero's ambient film.
//
//   node scripts/render-space-art.mjs            everything
//   node scripts/render-space-art.mjs --no-film  images only
//
// Needs Playwright (Chromium) and ffmpeg on the machine. The artwork is
// generated from fixed seeds in scripts/space-art/generate.html, so a re-run
// gives the same pictures.

import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PAGE = pathToFileURL(join(ROOT, 'scripts', 'space-art', 'generate.html')).href;
const OUT = join(ROOT, 'public', 'space');
const FPS = 24;

function ffmpeg(args, buffers) {
  return new Promise((resolve, reject) => {
    const child = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], {
      stdio: ['pipe', 'inherit', 'inherit'],
    });
    child.on('error', reject);
    child.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`))));
    for (const buffer of buffers) child.stdin.write(buffer);
    child.stdin.end();
  });
}

const fromDataUrl = (url) => Buffer.from(url.split(',')[1], 'base64');

// [kind, name, file, webp quality, output width (0 keeps the rendered size)]
const IMAGES = [
  ['nebula', 'a', 'nebula-a.webp', 60, 960],
  ['nebula', 'b', 'nebula-b.webp', 60, 960],
  ['stars', 'far', 'stars-far.webp', 80, 0],
  ['stars', 'mid', 'stars-mid.webp', 80, 0],
  ['stars', 'near', 'stars-near.webp', 80, 0],
  ['planet', 'orbitra', 'planet-orbitra.webp', 78, 720],
  ['planet', 'moon', 'planet-moon.webp', 78, 320],
  ['planet', 'ringed', 'planet-ringed.webp', 78, 640],
];

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
await page.goto(PAGE);

for (const [kind, name, file, quality, width] of IMAGES) {
  const png = fromDataUrl(await page.evaluate(([k, n]) => window.render(k, n), [kind, name]));
  const scale = width ? ['-vf', `scale=${width}:-1:flags=lanczos`] : [];
  await ffmpeg(
    ['-f', 'image2pipe', '-c:v', 'png', '-i', '-', '-frames:v', '1', ...scale, '-c:v', 'libwebp',
      '-quality', String(quality), join(OUT, file)],
    [png],
  );
  console.log(`wrote public/space/${file}`);
}

if (!process.argv.includes('--no-film')) {
  const film = await page.evaluate(() => window.prepareFilm());
  await page.setViewportSize({ width: film.width, height: film.height });
  const total = film.seconds * FPS;
  const frames = [];
  for (let index = 0; index < total; index += 1) {
    await page.evaluate((t) => window.drawFilm(t), index / FPS);
    frames.push(await page.locator('#c').screenshot({ type: 'png' }));
  }
  await ffmpeg(
    ['-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-', '-c:v', 'libx264', '-preset',
      'slow', '-crf', '31', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', join(OUT, 'hero-space.mp4')],
    frames,
  );
  await ffmpeg(
    ['-f', 'image2pipe', '-c:v', 'png', '-i', '-', '-frames:v', '1', '-c:v', 'libwebp', '-quality', '60',
      join(OUT, 'hero-space-poster.webp')],
    [frames[0]],
  );
  console.log(`wrote public/space/hero-space.mp4 (${total} frames) and its poster`);
}

await browser.close();
