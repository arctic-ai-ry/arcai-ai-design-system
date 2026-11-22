// Minimal headless-Chrome driver for the render tools.
// No npm packages: talks the Chrome DevTools Protocol over Node's built-in WebSocket (Node 22 or newer).
// Works with Google Chrome, Chromium or Microsoft Edge. Set CHROME_PATH to pick a specific browser.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const CANDIDATES = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
];

export function findChrome() {
  const found = [process.env.CHROME_PATH, ...CANDIDATES].filter(Boolean).find((p) => existsSync(p));
  if (!found) throw new Error('No Chrome, Chromium or Edge found. Set the CHROME_PATH environment variable to the browser executable.');
  return found;
}

/** Turn a file path or URL into something Chrome can open. Keeps any ?query on a file path. */
export function toUrl(target) {
  if (/^(https?|file):/i.test(target)) return target;
  const [file, query] = target.split('?');
  return pathToFileURL(resolve(file)).href + (query ? '?' + query : '');
}

export function addQuery(url, query) {
  return url + (url.includes('?') ? '&' : '?') + query;
}

/** Launch a headless browser with one page. Returns { send, on, goto, evaluate, screenshot, pdf, setViewport, close }. */
export async function launch({ width = 1280, height = 800, scale = 1 } = {}) {
  if (typeof WebSocket === 'undefined') throw new Error('This tool needs Node 22 or newer (built-in WebSocket).');
  const profile = mkdtempSync(join(tmpdir(), 'arcai-chrome-'));
  const proc = spawn(findChrome(), [
    '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--hide-scrollbars', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--force-color-profile=srgb', '--allow-file-access-from-files',
    `--window-size=${width},${height}`, 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'] });

  const port = await new Promise((res, rej) => {
    let log = '';
    const timer = setTimeout(() => rej(new Error('Chrome did not start within 20 s.\n' + log)), 20000);
    proc.stderr.on('data', (chunk) => {
      log += chunk;
      const m = log.match(/DevTools listening on ws:\/\/[^:]+:(\d+)\//);
      if (m) { clearTimeout(timer); res(Number(m[1])); }
    });
    proc.on('exit', (code) => { clearTimeout(timer); rej(new Error('Chrome exited early (code ' + code + ').\n' + log)); });
  });

  let target;
  for (let i = 0; i < 50 && !target; i++) {
    const list = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json()).catch(() => []);
    target = list.find((t) => t.type === 'page');
    if (!target) await new Promise((r) => setTimeout(r, 100));
  }
  if (!target) throw new Error('Chrome started but no page target appeared.');

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('Could not connect to Chrome.')); });
  let nextId = 1;
  const pending = new Map();
  const listeners = new Map();
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
    } else if (msg.method && listeners.has(msg.method)) {
      for (const fn of listeners.get(msg.method).splice(0)) fn(msg.params);
    }
  };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const id = nextId++;
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const once = (method) => new Promise((res) => {
    if (!listeners.has(method)) listeners.set(method, []);
    listeners.get(method).push(res);
  });

  const setViewport = (w, h, s = scale) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: s, mobile: false });
  await send('Page.enable');
  await send('Runtime.enable');
  await setViewport(width, height, scale);

  return {
    send,
    setViewport,
    async goto(url) {
      const loaded = once('Page.loadEventFired');
      await send('Page.navigate', { url });
      await loaded;
    },
    async evaluate(expression) {
      const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error('Page error: ' + (r.exceptionDetails.exception?.description ?? r.exceptionDetails.text));
      return r.result.value;
    },
    /** PNG as a Buffer. clip: { x, y, width, height } in CSS px. */
    async screenshot(clip) {
      const params = { format: 'png', captureBeyondViewport: true };
      if (clip) params.clip = { ...clip, scale: 1 };
      const r = await send('Page.captureScreenshot', params);
      return Buffer.from(r.data, 'base64');
    },
    async pdf(options = {}) {
      const r = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, ...options });
      return Buffer.from(r.data, 'base64');
    },
    async close() {
      try { await send('Browser.close'); } catch { /* already gone */ }
      await new Promise((r) => setTimeout(r, 300));
      try { proc.kill(); } catch { /* already gone */ }
      try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* temp folder: the OS cleans it up */ }
    },
  };
}

/** Wait until fonts and images are in, and find the artboard (.arcai-canvas, or .page on the A4 sheets). */
export async function prepare(page) {
  await page.evaluate(`(async () => {
    if (window.arcaiReady) await window.arcaiReady;
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    await Promise.all([...document.images].map((img) => img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; })));
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  })()`);
  return page.evaluate(`(() => {
    const el = document.querySelector('.arcai-canvas, .page') || document.documentElement;
    const r = el.getBoundingClientRect();
    return { x: Math.round(r.left + scrollX), y: Math.round(r.top + scrollY), width: Math.round(r.width), height: Math.round(r.height), duration: window.arcaiDuration || null, canSeek: typeof window.arcaiSeek === 'function' };
  })()`);
}

/** Tiny argument parser: positional args plus --key value / --flag. */
export function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('--')) args[a.slice(2)] = true;
      else { args[a.slice(2)] = next; i++; }
    } else args._.push(a);
  }
  return args;
}
