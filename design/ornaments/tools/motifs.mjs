// Reusable ornamental motifs built from brush outlines.
import { brush, spiral, pathPoints, prof, curl, endOf, circle, fmt } from './lib.mjs';

export const P = (d) => `<path d="${d}"/>`;

// A C-scroll: tapering stroke ending in a spiral and ball terminal.
// dir: +1 curls clockwise (screen), -1 counter-clockwise.
export function scroll({ x, y, angle, length, turn = 300, dir = 1, p = 2.4, w = 3, w0 = 0.6, ball = null, wEnd = 0.35, peak = 0.3 }) {
  const pts = spiral({ x, y, angle, length, turn: curl(turn * dir, p) });
  const hw = prof([[0, w0], [peak, w], [0.8, w * 0.55], [1, wEnd]]);
  let s = P(brush(pts, hw));
  const e = endOf(pts);
  const br = ball ?? w * 0.75;
  if (br > 0) s += P(circle(e[0], e[1], br));
  return { svg: s, pts, end: e };
}

// Brush along an arbitrary bezier path (absolute M/C/S/Q/L).
export function stroke(d, keys, keysR = null, opt = {}) {
  const pts = pathPoints(d);
  return P(brush(pts, prof(keys), keysR ? prof(keysR) : prof(keys), opt));
}

// Simple pointed leaf (laurel / small foliage).
export function leaf(x, y, angle, len, wid, bend = 12) {
  const a = (angle * Math.PI) / 180;
  const pts = spiral({ x, y, angle, length: len, turn: (u) => bend * (u - 0.5) * 2, steps: 40 });
  return brush(pts, prof([[0, 0.2], [0.42, wid], [1, 0.05]]), prof([[0, 0.2], [0.42, wid], [1, 0.05]]), { tol: 7, maxSeg: 12 });
}
export const leafMidrib = (x, y, angle, len, bend = 12) => {
  const pts = spiral({ x, y, angle, length: len * 0.82, turn: (u) => bend * (u - 0.5) * 2, steps: 20 });
  return `M${fmt(pts[0][0])} ${fmt(pts[0][1])}` + pts.filter((_, i) => i % 4 === 0 || i === pts.length - 1).map((q) => `L${fmt(q[0])} ${fmt(q[1])}`).join('');
};

// Mirror helpers (as <use> so halves match exactly)
export const mirrorX = (id, cx) => `<use href="#${id}" transform="matrix(-1 0 0 1 ${fmt(cx * 2)} 0)"/>`;
export const symX = (id, cx, inner) => `<g id="${id}">${inner}</g>${mirrorX(id, cx)}`;

// Acanthus/palmette tuft: broad teardrop lobes fanning from one base, each sweeping and
// curling the same way; outer lobe longest and rolled into a small scroll.
export function tuft({ x, y, angle, n = 4, spread = 80, len = 26, falloff = 0.16, w = 3.4, turn = 80, dir = 1, curlLast = 200, ball = 0 }) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 1 : i / (n - 1);
    const a = angle - dir * spread * (1 - t);
    const L = len * (1 - falloff * (n - 1 - i));
    const last = i === n - 1;
    const T = last ? curlLast : turn * (0.7 + 0.3 * t);
    const pts = spiral({ x, y, angle: a, length: L, turn: curl(T * dir, last ? 2.6 : 1.7) });
    const ww = w * (0.75 + 0.25 * t);
    s += P(brush(pts, prof([[0, ww * 0.35], [0.3, ww], [last ? 0.7 : 0.8, ww * 0.42], [1, 0.15]]), undefined, { tol: 3, maxSeg: 7 }));
    if (last && ball) { const e = pts[pts.length - 1]; s += P(circle(e[0], e[1], ball)); }
  }
  return { svg: s };
}
