#!/usr/bin/env node
// Render an animated HTML template to video, frame by frame, so the result is smooth and identical every time.
//
//   node tools/render-video.mjs templates/motion/story-1080x1920.html
//   node tools/render-video.mjs templates/motion/square-1080.html --out launch.mp4 --fps 30
//   node tools/render-video.mjs templates/motion/square-1080.html --out launch.gif          (GIF: 15 fps, half size by default)
//   node tools/render-video.mjs templates/motion/landscape-1920x1080.html --out hero.webm
//   node tools/render-video.mjs my-animation.html --frames out/frames                        (PNG sequence, no ffmpeg needed)
//
// Options: --lang en (English text; Finnish is the default)   --fps 30   --duration <seconds> (default: the template's own)   --scale 1   --crf 18
//
// The page must use components/motion.js (ArcaiMotion.run), which exposes window.arcaiSeek(seconds).
// Needs Node 22+, Chrome/Chromium/Edge, and ffmpeg on the PATH (or FFMPEG_PATH) for mp4 / webm / gif.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';
import { launch, prepare, toUrl, addQuery, parseArgs } from './lib/chrome.mjs';

const args = parseArgs(process.argv.slice(2));
const input = args._[0];
if (!input) {
  console.error('Usage: node tools/render-video.mjs <animated-page.html> [--out file.mp4|.webm|.gif] [--fps 30] [--duration s] [--scale 1] [--frames dir]');
  process.exit(1);
}
const stem = basename(input.split('?')[0], extname(input.split('?')[0]));
const framesDir = args.frames ? resolve(String(args.frames)) : null;
const out = framesDir ? null : resolve(args.out ?? stem + '.mp4');
const kind = out ? extname(out).slice(1).toLowerCase() : 'frames';
const fps = Number(args.fps ?? (kind === 'gif' ? 15 : 30));
const scale = Number(args.scale ?? 1);
const ffmpegBin = process.env.FFMPEG_PATH || 'ffmpeg';

function encoderArgs(width, height) {
  const input = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-'];
  if (kind === 'mp4') return [...input, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', String(args.crf ?? 18), '-preset', 'slow', '-movflags', '+faststart', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', out];
  if (kind === 'webm') return [...input, '-c:v', 'libvpx-vp9', '-pix_fmt', 'yuv420p', '-crf', String(args.crf ?? 30), '-b:v', '0', out];
  if (kind === 'gif') {
    const w = Math.round((width * scale) / (args.scale ? 1 : 2));
    return [...input, '-vf', `scale=${w}:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=sierra2_4a`, '-loop', '0', out];
  }
  throw new Error(`Unknown output type ".${kind}". Use .mp4, .webm or .gif, or --frames <dir>.`);
}

const page = await launch({ width: 1600, height: 1200, scale });
try {
  await page.goto(addQuery(toUrl(input), 'capture' + (args.lang ? '&lang=' + args.lang : '')));
  let box = await prepare(page);
  if (!box.canSeek) throw new Error('This page has no window.arcaiSeek(). Build the animation with components/motion.js and start it with ArcaiMotion.run(timeline).');
  await page.setViewport(Math.max(box.x + box.width, 320), Math.max(box.y + box.height, 320), scale);
  box = await prepare(page);
  const duration = Number(args.duration ?? box.duration ?? 8);
  const total = Math.round(duration * fps);
  const clip = { x: box.x, y: box.y, width: box.width, height: box.height };

  let encoder = null, encoderDone = null, encoderError = '';
  if (framesDir) mkdirSync(framesDir, { recursive: true });
  else {
    encoder = spawn(ffmpegBin, encoderArgs(box.width, box.height), { stdio: ['pipe', 'ignore', 'pipe'] });
    encoder.stderr.on('data', (d) => { encoderError += d; });
    encoderDone = new Promise((res, rej) => {
      encoder.on('error', () => rej(new Error('ffmpeg not found. Install ffmpeg (or set FFMPEG_PATH), or use --frames <dir> to get a PNG sequence.')));
      encoder.on('close', (code) => (code === 0 ? res() : rej(new Error('ffmpeg failed:\n' + encoderError))));
    });
    encoder.stdin.on('error', () => { /* reported through encoderDone */ });
  }

  console.log(`${box.width * scale} × ${box.height * scale} px, ${duration} s at ${fps} fps = ${total} frames`);
  for (let i = 0; i < total; i++) {
    await page.evaluate(`window.arcaiSeek(${(i / fps).toFixed(5)})`);
    const png = await page.screenshot(clip);
    if (framesDir) writeFileSync(join(framesDir, String(i).padStart(5, '0') + '.png'), png);
    else if (!encoder.stdin.write(png)) await new Promise((r) => encoder.stdin.once('drain', r));
    if (i % fps === 0 || i === total - 1) process.stdout.write(`\r  frame ${i + 1} / ${total}`);
  }
  process.stdout.write('\n');
  if (encoder) { encoder.stdin.end(); await encoderDone; }
  console.log(framesDir ? `PNG sequence in ${framesDir}` : out);
} finally {
  await page.close();
}
