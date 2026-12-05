/*! The Arctic AI Alliance as a small graph, for still pictures and print.
 *  The same drawing as the figure on arcai.fi/en/alliance/ (AllianceFigure.astro), at rest:
 *  the logo is the hub; around it sit the seven kinds of organisation we are looking for, each a labelled dot
 *  on a dashed link to the logo. Small dots are single organisations; a small dot between two groups belongs
 *  to both, and a ring is a place nobody has taken yet. Lines are navy hairlines; the dots take the gradient
 *  line's colours, running from lower left to upper right.
 *
 *  ArcaiAllianceNet(target, labels, logoSrc)   labels: seven entries, each an array of lines
 */
(function (root) {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var hub = { x: 240, y: 240 };
  var logo = { width: 126, height: (126 * 830) / 1381 };
  var outline = [[0.007, 0.765], [0.129, 0.406], [0.291, 0.232], [0.737, 0.053], [0.993, 0.012], [0.988, 0.22], [0.938, 0.988], [0.116, 0.988]]
    .map(function (p) { return { x: hub.x + (p[0] - 0.5) * logo.width, y: hub.y + (p[1] - 0.5) * logo.height }; });
  var air = 11, gap = 5, lineHeight = 18;
  var ramp = { x1: 70, y1: 430, x2: 420, y2: 60 };
  var places = [
    { x: 338, y: 98, r: 11, label: 'above' },
    { x: 160, y: 104, r: 9, label: 'above' },
    { x: 102, y: 200, r: 9.5, label: 'left' },
    { x: 104, y: 340, r: 8, label: 'left' },
    { x: 206, y: 402, r: 8.5, label: 'below' },
    { x: 384, y: 222, r: 8, label: 'right' },
    { x: 344, y: 352, r: 9.5, label: 'below' }
  ];
  var bits = [
    { x: 252, y: 138, r: 4, of: [1, 0] },
    { x: 352, y: 164, r: 4, of: [0, 5] },
    { x: 270, y: 346, r: 4, of: [6, 4] },
    { x: 130, y: 270, r: 4, of: [3, 2] },
    { x: 402, y: 122, r: 3.5, of: [0] },
    { x: 440, y: 98, r: 3, of: [0], after: 4, open: true },
    { x: 430, y: 178, r: 3.5, of: [5], open: true },
    { x: 418, y: 332, r: 3.5, of: [6] },
    { x: 148, y: 400, r: 3.5, of: [4], open: true },
    { x: 80, y: 392, r: 3.5, of: [3] },
    { x: 62, y: 148, r: 3.5, of: [2] },
    { x: 92, y: 110, r: 3.5, of: [1], open: true }
  ];
  var pairs = [[4, 3], [2, 1], [5, 6]];

  function round(v) { return Math.round(v * 100) / 100; }
  function between(a, ra, b, rb) {
    var len = Math.hypot(b.x - a.x, b.y - a.y), dx = (b.x - a.x) / len, dy = (b.y - a.y) / len;
    return { x1: round(a.x + dx * (ra + gap)), y1: round(a.y + dy * (ra + gap)), x2: round(b.x - dx * (rb + gap)), y2: round(b.y - dy * (rb + gap)) };
  }
  function reach(dx, dy) {
    return outline.reduce(function (far, a, n) {
      var b = outline[(n + 1) % outline.length], ex = b.x - a.x, ey = b.y - a.y, across = dx * ey - dy * ex;
      if (!across) return far;
      var out = ((a.x - hub.x) * ey - (a.y - hub.y) * ex) / across, on = ((a.x - hub.x) * dy - (a.y - hub.y) * dx) / across;
      return out > 0 && on >= 0 && on <= 1 ? Math.max(far, out) : far;
    }, 0);
  }
  function fromHub(p, r) {
    var len = Math.hypot(p.x - hub.x, p.y - hub.y), dx = (p.x - hub.x) / len, dy = (p.y - hub.y) / len, edge = reach(dx, dy) + air;
    return { x1: round(hub.x + dx * edge), y1: round(hub.y + dy * edge), x2: round(p.x - dx * (r + gap)), y2: round(p.y - dy * (r + gap)) };
  }
  function labelAt(place, lines) {
    var tall = (lines - 1) * lineHeight;
    if (place.label === 'above') return { x: place.x, y: place.y - place.r - 10 - tall, anchor: 'middle' };
    if (place.label === 'below') return { x: place.x, y: place.y + place.r + 21, anchor: 'middle' };
    if (place.label === 'left') return { x: place.x - place.r - 10, y: place.y + 5.5 - tall / 2, anchor: 'end' };
    return { x: place.x + place.r + 10, y: place.y + 5.5 - tall / 2, anchor: 'start' };
  }
  function el(name, attrs, parent) {
    var node = document.createElementNS(NS, name);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(node);
    return node;
  }

  root.ArcaiAllianceNet = function (target, labels, logoSrc) {
    var box = typeof target === 'string' ? document.querySelector(target) : target;
    var svg = el('svg', { viewBox: '0 0 480 470', role: 'img', class: 'net' });
    var defs = el('defs', {}, svg);
    var grad = el('linearGradient', { id: 'net-ramp', gradientUnits: 'userSpaceOnUse', x1: ramp.x1, y1: ramp.y1, x2: ramp.x2, y2: ramp.y2 }, defs);
    el('stop', { offset: 0, 'stop-color': '#06547f' }, grad);
    el('stop', { offset: 0.45, 'stop-color': '#17b588' }, grad);
    el('stop', { offset: 0.82, 'stop-color': '#1efd6e' }, grad);

    var hair = { fill: 'none', stroke: '#013047' };
    // ties between groups
    bits.filter(function (b) { return b.of.length === 2; }).forEach(function (b) {
      b.of.forEach(function (g) { el('line', Object.assign({ 'stroke-width': 1, opacity: 0.3 }, hair, between(places[g], places[g].r, b, b.r)), svg); });
      el('circle', { cx: b.x, cy: b.y, r: b.r, fill: 'url(#net-ramp)' }, svg);
    });
    pairs.forEach(function (p) { el('line', Object.assign({ 'stroke-width': 1, opacity: 0.3 }, hair, between(places[p[0]], places[p[0]].r, places[p[1]], places[p[1]].r)), svg); });
    // groups
    places.forEach(function (place, index) {
      var lines = labels[index] || [];
      el('line', Object.assign({ 'stroke-width': 1.25, 'stroke-dasharray': '3 5', opacity: 0.6 }, hair, fromHub(place, place.r)), svg);
      bits.filter(function (b) { return b.of.length === 1 && b.of[0] === index; }).forEach(function (b) {
        var parent = b.after === undefined ? place : bits[b.after];
        el('line', Object.assign({ 'stroke-width': 1, opacity: 0.3 }, hair, between(parent, parent.r, b, b.r)), svg);
        el('circle', b.open ? { cx: b.x, cy: b.y, r: b.r, fill: '#fefefe', stroke: '#013047', 'stroke-width': 1.25 } : { cx: b.x, cy: b.y, r: b.r, fill: 'url(#net-ramp)' }, svg);
      });
      el('circle', { cx: place.x, cy: place.y, r: place.r, fill: 'url(#net-ramp)' }, svg);
      var at = labelAt(place, lines.length);
      var text = el('text', { x: at.x, y: round(at.y), 'text-anchor': at.anchor, fill: '#013047', 'font-size': 16, 'font-weight': 600, 'letter-spacing': '-0.005em' }, svg);
      lines.forEach(function (line, n) { el('tspan', { x: at.x, dy: n ? lineHeight : 0 }, text).textContent = line; });
    });
    el('image', { href: logoSrc, x: round(hub.x - logo.width / 2), y: round(hub.y - logo.height / 2), width: logo.width, height: round(logo.height) }, svg);
    box.appendChild(svg);
    return svg;
  };
})(window);
