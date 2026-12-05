#!/usr/bin/env node
// Writes the status meters as SVG files into assets/elements/: five levels, on white and on navy.
// The drawing is the same as the CSS in components/arcai.css (.arcai-status): five slanted steps,
// 7 wide with gaps of 2, 12 high, leaning 23 degrees; the lit steps take the gradient line's colours.
//   node tools/build-status.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'elements');
const levels = [
  ['blueprint', 1, 'Blueprint'],
  ['planned', 2, 'Planned'],
  ['in-preparation', 3, 'In preparation'],
  ['starting', 4, 'Starting'],
  ['running', 5, 'Running'],
];
const lean = 12 * Math.tan((23 * Math.PI) / 180);          // 5.09: how far the top edge sits to the right
const w = +(43 + lean).toFixed(2);
const n = (v) => +v.toFixed(2);

for (const [slug, level, name] of levels) {
  for (const navy of [false, true]) {
    const off = navy ? '#406475' : '#dbe1e4';
    const stops = navy
      ? '<stop offset="0" stop-color="#17b588"/><stop offset="1" stop-color="#1efd6e"/>'
      : '<stop offset="0" stop-color="#06547f"/><stop offset="0.5" stop-color="#17b588"/><stop offset="1" stop-color="#1efd6e"/>';
    const steps = Array.from({ length: 5 }, (_, i) => {
      const x = i * 9;
      const fill = i < level ? 'url(#g)' : off;
      return `<path d="M${n(x)} 12H${n(x + 7)}L${n(x + 7 + lean)} 0H${n(x + lean)}Z" fill="${fill}"/>`;
    }).join('');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 12" width="${w}" height="12" role="img" aria-label="Status: ${name}, level ${level} of 5"><defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="${n(lean / 2)}" y1="0" x2="${n(43 + lean / 2)}" y2="0">${stops}</linearGradient></defs>${steps}</svg>\n`;
    writeFileSync(join(out, `status-${level}-${slug}${navy ? '-on-navy' : ''}.svg`), svg);
  }
}
console.log('assets/elements/status-*.svg: 10 files');
