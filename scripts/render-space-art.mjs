// Renders the procedural space artwork into public/space:
// nebulae, star tiles, planets, the hero's ambient film, and the homepage's
// descent scene (night sky, sea and shore).
//
//   node scripts/render-space-art.mjs                 everything
//   node scripts/render-space-art.mjs --no-film       images only
//   node scripts/render-space-art.mjs --only=descent  one group: nebulae,
//                                                     stars, planets, descent or film
//
// Needs Playwright (or playwright-core), ffmpeg with libsvtav1, libx265 and
// libx264, and cwebp on the machine. Set PW_CHANNEL=chrome to use an installed
// Chrome instead of Playwright's own Chromium. The artwork is generated from
// fixed seeds in scripts/space-art/generate.html, so a re-run gives the same
// pictures.
//
// Formats: nebulae and the hero still are smooth gradients, which AVIF keeps
// clean at a fraction of WebP's size (WebP is written too, as the fallback).
// Stars and planets need alpha and hard edges, so they are WebP. The film is
// AV1, with HEVC for Safari on hardware without AV1 and H.264 for the rest.

import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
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
const PAGE = pathToFileURL(join(ROOT, 'scripts', 'space-art', 'generate.html')).href;
const OUT = join(ROOT, 'public', 'space');
const TMP = mkdtempSync(join(tmpdir(), 'space-art-'));

function run(command, args) {
  return new Promise((resolve, reject) => {
    // SVT_LOG=1 keeps the AV1 encoder to errors only.
    const child = spawn(command, args, { stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, SVT_LOG: '1' } });
    child.on('error', reject);
    child.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`${command} exited ${code}`))));
  });
}
const ffmpeg = (args) => run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);

/** Lossy WebP. `width` 0 keeps the rendered size. `alphaQuality` under 100 also compresses the transparency. */
const webp = (png, file, quality, width = 0, alphaQuality = 100) =>
  run('cwebp', ['-quiet', '-q', String(quality), '-alpha_q', String(alphaQuality), '-m', '6', '-sharp_yuv', '-mt',
    ...(width ? ['-resize', String(width), '0'] : []), png, '-o', join(OUT, file)]);

/** 10-bit AVIF still: no banding in the dark gradients. Opaque images only. */
const avif = (png, file, crf) =>
  ffmpeg(['-i', png, '-frames:v', '1', '-c:v', 'libsvtav1', '-preset', '2', '-crf', String(crf),
    '-pix_fmt', 'yuv420p10le', '-svtav1-params', 'tune=0', join(OUT, file)]);

// `--only=<group>` renders that group and leaves the other files as they are.
const ONLY = process.argv.find((arg) => arg.startsWith('--only='))?.slice('--only='.length);
const want = (group) => !ONLY || ONLY === group;

const report = (file) => console.log(`wrote public/space/${file} (${(statSync(join(OUT, file)).size / 1024).toFixed(1)} KB)`);

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || undefined });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
await page.goto(PAGE);

const renderPng = async (kind, name) => {
  const url = await page.evaluate(([k, n]) => window.render(k, n), [kind, name]);
  const file = join(TMP, `${kind}-${name}.png`);
  writeFileSync(file, Buffer.from(url.split(',')[1], 'base64'));
  return file;
};

// Nebulae: opaque, blended onto the page with `screen`.
for (const name of want('nebulae') ? ['a', 'b'] : []) {
  const png = await renderPng('nebula', name);
  await avif(png, `nebula-${name}.avif`, 30);
  await webp(png, `nebula-${name}.webp`, 62);
  report(`nebula-${name}.avif`);
  report(`nebula-${name}.webp`);
}

// Star tiles: saved at twice their CSS size.
for (const name of want('stars') ? ['far', 'mid', 'near'] : []) {
  await webp(await renderPng('stars', name), `stars-${name}.webp`, 82);
  report(`stars-${name}.webp`);
}

// Planets, at the size they are rendered at. The hero's orbit shows the
// Orbitra planet small, so it has its own light copy.
for (const [name, quality] of want('planets') ? [['orbitra', 80], ['moon', 80], ['ringed', 80]] : []) {
  const png = await renderPng('planet', name);
  await webp(png, `planet-${name}.webp`, quality);
  report(`planet-${name}.webp`);
  if (name === 'orbitra') {
    await webp(png, 'planet-orbitra-core.webp', 80, 400);
    report('planet-orbitra-core.webp');
  }
}

// The descent scene behind the homepage (components/space/DescentBackdrop.tsx).
// The sky, the haze, the sea and its ripples are smooth and opaque: AVIF, with
// WebP as the fallback. Everything with transparency is WebP.
if (want('descent')) {
  for (const [name, crf, quality] of [['milkyway', 32, 58], ['haze', 30, 66], ['sea', 30, 66], ['ripples', 20, 82]]) {
    const png = await renderPng('descent', name);
    await avif(png, `descent-${name}.avif`, crf);
    await webp(png, `descent-${name}.webp`, quality);
    report(`descent-${name}.avif`);
    report(`descent-${name}.webp`);
  }
  // The soft layers are nearly all transparency, so that is where the bytes go.
  for (const [name, quality, alphaQuality] of [['shore', 70, 100], ['foam-a', 50, 60], ['foam-b', 50, 60], ['palm', 50, 60]]) {
    await webp(await renderPng('descent', name), `descent-${name}.webp`, quality, 0, alphaQuality);
    report(`descent-${name}.webp`);
  }
}

if (want('film') && !process.argv.includes('--no-film')) {
  const film = await page.evaluate(() => window.prepareFilm());
  const total = film.seconds * film.fps;
  for (let index = 0; index < total; index += 1) {
    const url = await page.evaluate((t) => {
      window.drawFilm(t);
      return document.getElementById('c').toDataURL('image/png');
    }, index / film.fps);
    writeFileSync(join(TMP, `film-${String(index).padStart(4, '0')}.png`), Buffer.from(url.split(',')[1], 'base64'));
  }
  const frames = ['-framerate', String(film.fps), '-i', join(TMP, 'film-%04d.png')];
  const tail = ['-movflags', '+faststart', '-an'];

  await ffmpeg([...frames, '-c:v', 'libsvtav1', '-preset', '3', '-crf', '40', '-g', String(total),
    '-pix_fmt', 'yuv420p10le', '-svtav1-params', 'tune=0', ...tail, join(OUT, 'hero-space.av1.mp4')]);
  await ffmpeg([...frames, '-c:v', 'libx265', '-preset', 'slow', '-crf', '30', '-pix_fmt', 'yuv420p10le',
    '-tag:v', 'hvc1', '-x265-params', 'log-level=error', ...tail, join(OUT, 'hero-space.hevc.mp4')]);
  await ffmpeg([...frames, '-vf', 'scale=1280:-2:flags=lanczos', '-c:v', 'libx264', '-preset', 'slow', '-crf', '30',
    '-pix_fmt', 'yuv420p', ...tail, join(OUT, 'hero-space.mp4')]);

  const first = join(TMP, 'film-0000.png');
  await avif(first, 'hero-space-poster.avif', 36);
  await webp(first, 'hero-space-poster.webp', 62);
  for (const file of ['hero-space.av1.mp4', 'hero-space.hevc.mp4', 'hero-space.mp4', 'hero-space-poster.avif', 'hero-space-poster.webp']) report(file);
  console.log(`film: ${total} frames at ${film.fps} fps, ${film.width}x${film.height}`);
}

await browser.close();
rmSync(TMP, { recursive: true, force: true });
