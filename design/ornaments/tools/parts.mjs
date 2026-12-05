// Composite parts: crown, heart, laurel, monogram letters.
import { brush, spiral, pathPoints, prof, curl, circle, fmt, poly } from './lib.mjs';
import { jewel } from './paint.mjs';
import { P, scroll, stroke, leaf, leafMidrib } from './motifs.mjs';

const wrap = (t, s) => (s ? `<g transform="${t}">${s}</g>` : '');
// Wrap a part (art + jewel overlays) in a transform.
export function placed(part, t) {
  return {
    art: wrap(t, part.art),
    stone: (p) => wrap(t, part.jewels.map((j) => j.stone(p)).join('') + (part.goldOver ? part.goldOver(p) : '')),
    flat: wrap(t, part.jewels.map((j) => j.flat).join('')),
    cut: wrap(t, part.jewels.map((j) => j.cut).join('')),
    detail: wrap(t, part.detail || ''),
  };
}

// ---------- Crown (local 120 x 88, centre x = 60) ----------
// Fleur-de-lis standing on (cx, by), scale k.
export function fleur(cx, by, k = 1) {
  const X = (x) => cx + x * k, Y = (y) => by + y * k;
  let s = stroke(`M${X(0)} ${Y(-19)}C${X(0)} ${Y(-30)} ${X(0)} ${Y(-42)} ${X(0)} ${Y(-54)}`, [[0, 2.8 * k], [0.38, 5.4 * k], [1, 0.2]]);
  for (const d of [1, -1]) {
    s += scroll({ x: X(d * 1.8), y: Y(-21.5), angle: d > 0 ? -62 : -118, length: 27 * k, turn: 215, dir: d, p: 2.1, w: 2.7 * k, w0: 2.2 * k, ball: 1.7 * k, peak: 0.2 }).svg;
  }
  s += `<rect x="${fmt(X(-8.5))}" y="${fmt(Y(-22.5))}" width="${fmt(17 * k)}" height="${fmt(5 * k)}" rx="${fmt(2.5 * k)}"/>`;
  s += stroke(`M${X(0)} ${Y(-17)}L${X(0)} ${Y(1)}`, [[0, 2 * k], [0.7, 2.2 * k], [1, 3.8 * k]]);
  return s;
}
export function crownPart() {
  const band = 'M15 66Q60 57.5 105 66L104 79Q60 70.5 16 79Z';
  let art = `<path d="${band}"/>`;
  art += fleur(60, 62.5, 1);
  art += fleur(33.5, 64, 0.6) + fleur(86.5, 64, 0.6);
  // garland arches linking the fleurs and the outer pearl spikes
  for (const d of [1, -1]) {
    const X = (x) => 60 + d * (x - 60);
    art += stroke(`M${X(52)} 41.5C${X(48)} 52 ${X(42)} 54.5 ${X(38.6)} 50.6`, [[0, 1.6], [0.5, 1.05], [1, 1.3]]);
    art += stroke(`M${X(28.4)} 50.6C${X(25)} 55.5 ${X(19)} 53 ${X(14.6)} 41`, [[0, 1.3], [0.5, 1.0], [1, 1.4]]);
    art += stroke(`M${X(17.5)} 65C${X(16.2)} 56 ${X(14.8)} 48 ${X(13.6)} 39`, [[0, 2.6], [1, 1.2]]);
    art += P(circle(X(13.4), 35.6, 3.3));
    art += P(circle(X(45.2), 52.4, 1.7)) + P(circle(X(21.3), 54.2, 1.5));
  }
  const jewels = [jewel(60, 68.3, 3.5, 4.7, 'lozenge', 0.32), jewel(37, 69.6, 2.5, 0, 'round', 0.34), jewel(83, 69.6, 2.5, 0, 'round', 0.34)];
  const detail = `<path d="M17.5 68.4Q60 60 102.5 68.4M18.2 76.3Q60 68 101.8 76.3" stroke-width="0.6"/>`;
  return { art: art + jewels.map((j) => j.art).join(''), jewels, detail, w: 120, h: 82 };
}

// ---------- Heart shapes ----------
// Elegant heart outline (centre cx, notch at top ny, tip at ty). Returns right-half path of a filled heart.
export function heartPath(cx, cy, s = 1) {
  // designed for s=1: width 100, height 92, centred at (cx, cy)
  const X = (x) => fmt(cx + x * s), Y = (y) => fmt(cy + y * s);
  return `M${X(0)} ${Y(-26)}C${X(10)} ${Y(-44)} ${X(30)} ${Y(-50)} ${X(42)} ${Y(-38)}C${X(56)} ${Y(-24)} ${X(50)} ${Y(0)} ${X(36)} ${Y(14)}C${X(24)} ${Y(26)} ${X(8)} ${Y(34)} ${X(0)} ${Y(46)}` +
    `C${X(-8)} ${Y(34)} ${X(-24)} ${Y(26)} ${X(-36)} ${Y(14)}C${X(-50)} ${Y(0)} ${X(-56)} ${Y(-24)} ${X(-42)} ${Y(-38)}C${X(-30)} ${Y(-50)} ${X(-10)} ${Y(-44)} ${X(0)} ${Y(-26)}Z`;
}
// Calligraphic heart line (thick on the outer lobes, hairline at tip and notch): right half centreline.
export function heartStrokeHalf(cx, cy, s, wmax) {
  const X = (x) => fmt(cx + x * s), Y = (y) => fmt(cy + y * s);
  const d = `M${X(0)} ${Y(46)}C${X(8)} ${Y(34)} ${X(24)} ${Y(26)} ${X(36)} ${Y(14)}C${X(50)} ${Y(0)} ${X(56)} ${Y(-24)} ${X(42)} ${Y(-38)}C${X(30)} ${Y(-50)} ${X(10)} ${Y(-44)} ${X(0)} ${Y(-26)}`;
  return stroke(d, [[0, wmax * 0.22], [0.3, wmax * 0.8], [0.55, wmax], [0.85, wmax * 0.45], [1, wmax * 0.2]]);
}

// ---------- Laurel branch ----------
// Stem from (x,y) following bezier d; leaves alternate. Returns {art, detail}.
export function laurelBranch(d, { count = 9, len = 22, wid = 4.6, ang = 38, startU = 0.06, stemW = 1.3, tipLeaf = true, shrink = 0.45, side0 = 1 } = {}) {
  const pts = pathPoints(d);
  let art = P(brush(pts, prof([[0, stemW], [1, stemW * 0.45]])));
  let detail = '';
  const n = pts.length - 1;
  for (let i = 0; i < count; i++) {
    const u = startU + ((1 - startU - 0.06) * i) / (count - 1);
    const k = Math.round(u * n);
    const a = pts[Math.max(0, k - 1)], b = pts[Math.min(n, k + 1)];
    const h = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
    const sc = 1 - shrink * u;
    for (const side of [1, -1]) {
      const off = side * side0;
      // stagger: offset leaves on each side slightly along the stem
      const kk = Math.min(n, k + (side > 0 ? 0 : 3));
      const [x, y] = pts[kk];
      const ah = h + off * ang;
      art += P(leaf(x, y, ah, len * sc, wid * sc, -off * 14));
      detail += `<path d="${leafMidrib(x, y, ah, len * sc, -off * 14)}" stroke-width="${fmt(0.55 * sc, 2)}"/>`;
    }
  }
  if (tipLeaf) {
    const e = pts[n], a = pts[n - 3];
    const h = (Math.atan2(e[1] - a[1], e[0] - a[0]) * 180) / Math.PI;
    art += P(leaf(e[0], e[1], h, len * (1 - shrink) * 1.05, wid * (1 - shrink), 0));
  }
  return { art, detail };
}
// Right-half heart centreline from notch (u=0) over the lobe to the tip (u=1).
export function heartLine(cx, cy, s) {
  const X = (x) => fmt(cx + x * s), Y = (y) => fmt(cy + y * s);
  return pathPoints(`M${X(0)} ${Y(-26)}C${X(10)} ${Y(-44)} ${X(30)} ${Y(-50)} ${X(42)} ${Y(-38)}C${X(56)} ${Y(-24)} ${X(50)} ${Y(0)} ${X(36)} ${Y(14)}C${X(24)} ${Y(26)} ${X(8)} ${Y(34)} ${X(0)} ${Y(46)}`);
}

// ---------- Pointed-pen script ----------
// Width swells on strokes travelling along the slanted downstroke direction (copperplate pressure).
export function penStroke(d, { wmin = 0.7, wmax = 6, slant = 18, start = 0.04, end = 0.06, startW = null, endW = null, both = 0 } = {}) {
  const pts = pathPoints(d);
  const sx = -Math.sin((slant * Math.PI) / 180), sy = Math.cos((slant * Math.PI) / 180);
  // pre-compute pressure along the path and smooth it so swells ramp gracefully
  const n = 160, raw = [];
  const R = (u) => { const q = Math.min(pts.length - 2, Math.floor(u * (pts.length - 1))); const a = pts[q], b = pts[q + 1]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const dt = ((b[0] - a[0]) * sx + (b[1] - a[1]) * sy) / l; return Math.max(0, dt, -dt * both); };
  for (let i = 0; i <= n; i++) raw.push(Math.pow(R(i / n), 1.6));
  const sm = raw.map((_, i) => { let s = 0, c = 0; for (let k = -8; k <= 8; k++) { const j = i + k; if (j >= 0 && j <= n) { const wgt = 9 - Math.abs(k); s += raw[j] * wgt; c += wgt; } } return s / c; });
  const taper = (u) => Math.min(1, u / start, (1 - u) / end);
  const hw = (u) => {
    const p = sm[Math.round(u * n)];
    let w = (wmin + (wmax - wmin) * p) / 2;
    const t = Math.max(0, Math.min(1, taper(u)));
    const e0 = startW ?? wmin * 0.3, e1 = endW ?? wmin * 0.3;
    if (u < start) w = e0 / 2 + (w - e0 / 2) * t; else if (u > 1 - end) w = e1 / 2 + (w - e1 / 2) * t;
    return w;
  };
  return P(brush(pts, hw, hw, { tol: 2.5, maxSeg: 8 }));
}

// "DC" script monogram, local box 300 x 250.
export function dcLetters() {
  let s = '';
  // D: stem downstroke flowing into the foot loop and the bowl, ending in a curled swash
  s += penStroke('M171 53C168 108 151 160 128 200C121 216 99 223 88 213C78 204 90 191 112 193C152 197 204 201 229 170C254 140 252 96 223 72C196 50 150 46 113 58C84 68 66 88 75 100C83 110 100 105 104 94', { wmin: 2, wmax: 12, start: 0.025, end: 0.04, startW: 2.4, endW: 3.4, both: 0.55 });
  s += `<path d="${circle(104.6, 92.6, 3.2)}"/>`;
  // C: ball terminal at top right, open bowl, hairline upswing
  s += penStroke('M258 117C266 103 255 93 240 97C206 106 176 146 179 185C182 222 224 229 258 203', { wmin: 2, wmax: 12, start: 0.05, end: 0.06, startW: 6 });
  s += `<path d="${circle(258.5, 115, 5)}"/>`;
  return s;
}
