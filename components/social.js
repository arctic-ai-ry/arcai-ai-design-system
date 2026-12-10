/*! Arctic AI social style: the shared pieces of the social post, the photo overlay and the store images.
 *  Needs aurora.js loaded first.
 *
 *  ArcaiSocial.size(canvas)            reads ?w=&h= from the address (default 1080 × 1350) and sets the canvas
 *  ArcaiSocial.foot(canvas, logo)       the veil that rises from the bottom edge into white, with the logo
 *                                       on the white in the bottom-right corner (the photo overlay's foot)
 *  ArcaiSocial.foot(canvas, logo, set)  the same with other measures, for a format the three shapes do not
 *                                       cover (the LinkedIn banner): any of tilt, glowBottom, glowHeight, yl, yr,
 *                                       logo (width in u; 0 leaves the logo out), logoBottom (in u) and
 *                                       t (which moment of the veil is drawn)
 *  ArcaiSocial.fit(el, maxWidth)        shrinks a title so that its longest line fits
 *  ArcaiSocial.text('t1', el)           fills an element from an address parameter, when it is given
 */
(function (root) {
  'use strict';
  var q = new URLSearchParams(location.search);
  var num = function (k, d) { return q.get(k) === null ? d : Number(q.get(k)); };

  function size(canvas) {
    var w = num('w', Number(canvas.dataset.w || 1080)), h = num('h', Number(canvas.dataset.h || 1350));
    canvas.style.setProperty('--w', w);
    canvas.style.setProperty('--h', h);
    var shape = w / h > 1.3 ? 'landscape' : w / h > 0.9 ? 'square' : 'portrait';
    canvas.classList.toggle('arcai-canvas--landscape', shape === 'landscape');
    canvas.dataset.shape = shape;
    return { w: w, h: h, shape: shape };
  }

  /** The foot of a picture: a veil rising from the bottom edge into white, low on the left and rising
   *  to the right, and the logo on the white. Proportions as in the photo overlay. */
  function foot(canvas, logoSrc, own) {
    var w = Number(canvas.style.getPropertyValue('--w')), h = Number(canvas.style.getPropertyValue('--h'));
    var set = w / h > 1.3
      ? { tilt: -3.5, glowBottom: 0, glowHeight: 56, yl: 93.5, yr: 75.5, logo: 18 }
      : w / h > 0.9
        ? { tilt: -6, glowBottom: -1, glowHeight: 46, yl: 94, yr: 79, logo: 19 }
        : { tilt: -7, glowBottom: -1, glowHeight: 40, yl: 94.5, yr: 82.5, logo: 19 };
    set.logoBottom = 3.6;
    set.t = 6.3;
    Object.keys(own || {}).forEach(function (k) { set[k] = own[k]; });
    Object.keys(set).forEach(function (k) { set[k] = num(k, set[k]); });
    var d = set.yl - set.yr;
    var glow = document.createElement('div');
    glow.style.cssText = 'position:absolute;left:-12%;width:124%;bottom:' + set.glowBottom + '%;height:' + set.glowHeight + '%;transform:rotate(' + set.tilt + 'deg) scaleY(-1);filter:saturate(1.35) brightness(1.25)';
    var ns = 'http://www.w3.org/2000/svg';
    var base = document.createElementNS(ns, 'svg');
    base.setAttribute('viewBox', '0 0 100 100');
    base.setAttribute('preserveAspectRatio', 'none');
    base.setAttribute('aria-hidden', 'true');
    base.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;filter:blur(calc(var(--u) * 1.2))';
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('fill', '#fefefe');
    path.setAttribute('d', 'M -6 ' + (set.yl + d * 0.03) + ' C 28 ' + (set.yl + d * 0.10) + ', 60 ' + (set.yr + d * 0.62) + ', 106 ' + (set.yr - d * 0.06) + ' L 106 112 L -6 112 Z');
    base.appendChild(path);
    var logo = document.createElement('img');
    logo.src = logoSrc;
    logo.alt = 'Arctic AI';
    logo.style.cssText = 'position:absolute;right:calc(var(--u) * 4.2);bottom:calc(var(--u) * ' + set.logoBottom + ');width:calc(var(--u) * ' + set.logo + ');height:auto';
    canvas.append(glow, base);
    if (set.logo > 0) canvas.append(logo);
    root.ArcaiAurora.mount(glow, {
      curtains: [
        { hue: 146, y: 0.03, speed: 0.22, alpha: 0.80, depth: 0.25 },
        { hue: 163, y: 0.10, speed: 0.16, alpha: 0.62, depth: 0.22 },
        { hue: 198, y: 0.06, speed: 0.13, alpha: 0.50, depth: 0.25 }
      ],
      time: set.t, blur: Math.round(Math.min(w, h) / 90), interactive: false
    });
  }

  /** Shrink a title until its longest line is no wider than maxWidth (px). Never enlarges. */
  function fit(el, maxWidth) {
    var wide = el.scrollWidth;
    if (wide > maxWidth) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * maxWidth / wide) + 'px';
  }

  /** Fill an element from an address parameter. A | in the value starts a new line. */
  function text(key, el) {
    var v = q.get(key);
    if (v === null || !el) return false;
    el.textContent = '';
    v.split('|').forEach(function (line, i) {
      if (i) el.appendChild(document.createElement('br'));
      el.appendChild(document.createTextNode(line));
    });
    return true;
  }

  root.ArcaiSocial = { size: size, foot: foot, fit: fit, text: text, param: function (k) { return q.get(k); } };
})(window);
