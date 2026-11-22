#!/usr/bin/env node
// Render an HTML layout to a PNG (social, screen) or a PDF (print).
//
//   node tools/render-still.mjs templates/still/social-square-1080.html
//   node tools/render-still.mjs templates/still/social-square-1080.html --out my-post.png --scale 2
//   node tools/render-still.mjs templates/still/print-a4-open-to-everyone.html --out sheet.pdf
//   node tools/render-still.mjs templates/still/social-square-1080.html --lang en --out post-en.png   (English text)
//   node tools/render-still.mjs templates/motion/story-1080x1920.html --t 6 --out poster.png      (one frame of an animation)
//   node tools/render-still.mjs "components/aurora-still.html?w=1920&h=1080&t=1.4" --transparent --out aurora.png
//
// The image is cropped to the artboard (.arcai-canvas, or .page on the A4 sheets).
// --scale multiplies the pixel size: 1 = the canvas size, 3 on an A4 sheet = about 290 dpi.
// Needs Node 22+ and Chrome, Chromium or Edge. No npm install.
import { writeFileSync } from 'node:fs';
import { basename, extname, resolve } from 'node:path';
import { launch, prepare, toUrl, addQuery, parseArgs } from './lib/chrome.mjs';

const args = parseArgs(process.argv.slice(2));
const input = args._[0];
if (!input) {
  console.error('Usage: node tools/render-still.mjs <page.html> [--out file.png|file.pdf] [--lang fi|en] [--scale 1] [--t seconds]');
  process.exit(1);
}
const out = resolve(args.out ?? basename(input.split('?')[0], extname(input.split('?')[0])) + '.png');
const scale = Number(args.scale ?? 1);
let url = toUrl(input);
if (args.t !== undefined) url = addQuery(url, 't=' + args.t);
if (args.lang) url = addQuery(url, 'lang=' + args.lang);

const page = await launch({ width: 1600, height: 1200, scale });
try {
  if (args.transparent) await page.send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  await page.goto(url);
  let box = await prepare(page);
  if (out.toLowerCase().endsWith('.pdf')) {
    writeFileSync(out, await page.pdf());
  } else {
    await page.setViewport(Math.max(box.x + box.width, 320), Math.max(box.y + box.height, 320), scale);
    box = await prepare(page);
    writeFileSync(out, await page.screenshot({ x: box.x, y: box.y, width: box.width, height: box.height }));
  }
  console.log(`${out}  (${out.toLowerCase().endsWith('.pdf') ? 'PDF' : `${box.width * scale} × ${box.height * scale} px`})`);
} finally {
  await page.close();
}
