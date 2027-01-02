// Renders the story film from scripts/story-video/scene.html into public/video.
//
//   node scripts/render-story-video.mjs
//
// Needs Playwright (Chromium) and ffmpeg on the machine; neither is a project
// dependency, because the rendered files are committed. The scene is seeked
// frame by frame, so the output is the same on every run.

import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SCENE = join(ROOT, 'scripts', 'story-video', 'scene.html');
const OUT = join(ROOT, 'public', 'video');
const FPS = 30;
const WIDTH = 1280;
const HEIGHT = 720;
// The frame used as the poster: the orbit with all four satellites in place.
const POSTER_AT = 15.5;

function ffmpeg(args, frames) {
  return new Promise((resolve, reject) => {
    const child = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], {
      stdio: ['pipe', 'inherit', 'inherit'],
    });
    child.on('error', reject);
    child.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`ffmpeg exited ${code}`))));
    if (frames) {
      for (const frame of frames) child.stdin.write(frame);
    }
    child.stdin.end();
  });
}

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(SCENE).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

const duration = await page.evaluate(() => window.DURATION);
const total = Math.round(duration * FPS);
const frames = [];
for (let index = 0; index < total; index += 1) {
  await page.evaluate((seconds) => window.seek(seconds), index / FPS);
  frames.push(await page.screenshot({ type: 'png' }));
  if (index % 90 === 0) console.log(`frame ${index}/${total}`);
}

await page.evaluate((seconds) => window.seek(seconds), POSTER_AT);
const poster = await page.screenshot({ type: 'png' });
await browser.close();

const input = ['-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-'];

console.log('encoding mp4');
await ffmpeg(
  [...input, '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart', '-an', join(OUT, 'orbitra-story.mp4')],
  frames,
);

console.log('writing poster');
await ffmpeg(
  ['-f', 'image2pipe', '-c:v', 'png', '-i', '-', '-frames:v', '1', '-c:v', 'libwebp', '-quality', '80',
    join(OUT, 'orbitra-story-poster.webp')],
  [poster],
);

console.log(`done: ${total} frames, ${duration}s`);
