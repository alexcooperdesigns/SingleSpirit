// Date Creator ornaments — geometry helpers.
// Calligraphic "brush" outlines: a centreline (bezier path or curvature-driven
// spiral) is offset by a width profile on each side and emitted as one smooth,
// filled outline. This gives thick–thin gold filigree instead of uniform strokes.

const { PI, sin, cos, atan2, hypot, abs, max, min, pow, round } = Math;
export const rad = (d) => (d * PI) / 180;

export function fmt(n, p = 1) {
  const f = 10 ** p;
  let v = round(n * f) / f;
  if (Object.is(v, -0) || abs(v) < 1 / f / 2) v = 0;
  return String(v);
}

// ---------- centrelines ----------
function cubicPt(a, b, c, d, t) {
  const m = 1 - t;
  return [
    m * m * m * a[0] + 3 * m * m * t * b[0] + 3 * m * t * t * c[0] + t * t * t * d[0],
    m * m * m * a[1] + 3 * m * m * t * b[1] + 3 * m * t * t * c[1] + t * t * t * d[1],
  ];
}

// Parse absolute M/C/S/Q/L path data into a dense polyline.
export function pathPoints(d, per = 32) {
  const tok = d.match(/[MCSQL]|-?\d*\.?\d+(?:e-?\d+)?/gi);
  let i = 0, cmd = null, cur = [0, 0], prevC = null;
  const pts = [];
  const num = () => parseFloat(tok[i++]);
  const pt = () => [num(), num()];
  while (i < tok.length) {
    if (/[A-Z]/i.test(tok[i])) cmd = tok[i++];
    if (cmd === 'M') { cur = pt(); pts.push(cur); prevC = null; cmd = 'L'; continue; }
    if (cmd === 'L') { const p = pt(); for (let k = 1; k <= 8; k++) pts.push([cur[0] + (p[0] - cur[0]) * k / 8, cur[1] + (p[1] - cur[1]) * k / 8]); cur = p; prevC = null; }
    else if (cmd === 'C' || cmd === 'S') {
      const c1 = cmd === 'S' ? (prevC ? [2 * cur[0] - prevC[0], 2 * cur[1] - prevC[1]] : cur) : pt();
      const c2 = pt(), p = pt();
      for (let k = 1; k <= per; k++) pts.push(cubicPt(cur, c1, c2, p, k / per));
      prevC = c2; cur = p;
    } else if (cmd === 'Q') {
      const q = pt(), p = pt();
      const c1 = [cur[0] + 2 / 3 * (q[0] - cur[0]), cur[1] + 2 / 3 * (q[1] - cur[1])];
      const c2 = [p[0] + 2 / 3 * (q[0] - p[0]), p[1] + 2 / 3 * (q[1] - p[1])];
      for (let k = 1; k <= per; k++) pts.push(cubicPt(cur, c1, c2, p, k / per));
      prevC = null; cur = p;
    } else throw new Error('bad path ' + cmd);
  }
  return resample(pts, 120);
}

// Curvature-driven centreline. turn(u) returns the heading offset (degrees) at u∈[0,1].
export function spiral({ x, y, angle, length, turn, steps = 140 }) {
  const pts = [[x, y]];
  const ds = length / steps;
  for (let i = 1; i <= steps; i++) {
    const u = (i - 0.5) / steps;
    const a = rad(angle + turn(u));
    x += cos(a) * ds; y += sin(a) * ds;
    pts.push([x, y]);
  }
  return pts;
}
// Turn profiles (degrees)
export const curl = (T, p = 2.6) => (u) => T * pow(u, p);
export function resample(pts, n) {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const tot = L[L.length - 1];
  const out = [];
  let j = 0;
  for (let k = 0; k <= n; k++) {
    const s = (tot * k) / n;
    while (j < L.length - 2 && L[j + 1] < s) j++;
    const t = (s - L[j]) / (L[j + 1] - L[j] || 1);
    out.push([pts[j][0] + (pts[j + 1][0] - pts[j][0]) * t, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * t]);
  }
  return out;
}
export const endOf = (pts) => pts[pts.length - 1];
export function headingAt(pts, u) {
  const i = min(pts.length - 2, max(0, Math.floor(u * (pts.length - 1))));
  return (atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]) * 180) / PI;
}

// ---------- width profiles ----------
const smooth = (t) => t * t * (3 - 2 * t);
// keys: [[u,w],...] sorted by u; smoothstep between keys
export function prof(keys) {
  return (u) => {
    if (u <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      if (u <= keys[i][0]) {
        const [u0, w0] = keys[i - 1], [u1, w1] = keys[i];
        return w0 + (w1 - w0) * smooth((u - u0) / (u1 - u0));
      }
    }
    return keys[keys.length - 1][1];
  };
}
// ---------- outline ----------
// widthL/widthR: functions u -> half width on left/right side (left = +normal).
export function brush(pts, wL, wR = wL, opt = {}) {
  let len = 0;
  for (let i = 1; i < pts.length; i++) len += hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  // sample density follows length so tiny leaves don't carry as many nodes as long scrolls
  pts = resample(pts, opt.samples || Math.max(36, Math.min(160, Math.round(len * 1.1))));
  const n = pts.length;
  const left = [], right = [];
  for (let i = 0; i < n; i++) {
    const a = pts[max(0, i - 1)], b = pts[min(n - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const l = hypot(tx, ty) || 1; tx /= l; ty /= l;
    const nx = -ty, ny = tx;
    const u = i / (n - 1);
    const l1 = wL(u, tx, ty), r1 = wR(u, tx, ty);
    left.push([pts[i][0] + nx * l1, pts[i][1] + ny * l1]);
    right.push([pts[i][0] - nx * r1, pts[i][1] - ny * r1]);
  }
  let ring = [...left];
  ring.push(...capPts(pts[n - 1], left[n - 1], right[n - 1], 1, opt.endCap));
  ring.push(...right.reverse());
  ring.push(...capPts(pts[0], right[n - 1 - 0] && right[right.length - 1], left[0], -1, opt.startCap));
  return smoothClosed(decimate(ring, opt.tol ?? 4.5, opt.maxSeg ?? 14), opt.p ?? 1);
}
function capPts(c, from, to, dir, kind) {
  if (kind !== 'round') return [];
  const r = hypot(from[0] - c[0], from[1] - c[1]);
  if (r < 0.3) return [];
  const a0 = atan2(from[1] - c[1], from[0] - c[0]);
  const out = [];
  for (let k = 1; k < 6; k++) { const a = a0 - (PI * k) / 6; out.push([c[0] + cos(a) * r, c[1] + sin(a) * r]); }
  return out;
}
// Keep points where the heading changed enough, or after maxSeg distance.
function decimate(pts, tolDeg, maxSeg) {
  const out = [pts[0]];
  let acc = 0, dist = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const h0 = atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]);
    const h1 = atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]);
    let dh = abs(h1 - h0); if (dh > PI) dh = 2 * PI - dh;
    acc += (dh * 180) / PI; dist += hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    const last = out[out.length - 1];
    if (hypot(pts[i][0] - last[0], pts[i][1] - last[1]) < 0.25) continue;
    if (acc > tolDeg || dist > maxSeg || dh > rad(35)) { out.push(pts[i]); acc = 0; dist = 0; }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
// Length-weighted Catmull-Rom → cubic Bézier, closed.
export function smoothClosed(p, prec = 1) {
  const n = p.length, f = (v) => fmt(v, prec);
  const d = (a, b) => hypot(a[0] - b[0], a[1] - b[1]) || 1e-6;
  const tan = (i) => {
    const a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n];
    const s = d(a, b) + d(b, c);
    return [(c[0] - a[0]) / s, (c[1] - a[1]) / s];
  };
  let s = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < n; i++) {
    const a = p[i], b = p[(i + 1) % n], L = d(a, b) / 3, ta = tan(i), tb = tan((i + 1) % n);
    s += `C${f(a[0] + ta[0] * L)} ${f(a[1] + ta[1] * L)} ${f(b[0] - tb[0] * L)} ${f(b[1] - tb[1] * L)} ${f(b[0])} ${f(b[1])}`;
  }
  return s + 'Z';
}
export function circle(cx, cy, r, p = 1) {
  const f = (v) => fmt(v, p);
  return `M${f(cx - r)} ${f(cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
}
export function poly(pts, p = 1) {
  return 'M' + pts.map(([x, y]) => `${fmt(x, p)} ${fmt(y, p)}`).join('L') + 'Z';
}
// Closed smooth shape through polar radius function.
export function blob(cx, cy, rfn, n = 96, p = 1) {
  const pts = [];
  for (let i = 0; i < n; i++) { const a = (2 * PI * i) / n; const r = rfn(a); pts.push([cx + cos(a) * r, cy + sin(a) * r]); }
  return smoothClosed(pts, p);
}
export const slice = (pts, u0, u1) => { const r = resample(pts, 400); return r.slice(Math.round(u0 * 400), Math.round(u1 * 400) + 1); };
export function at(pts, u) { const r = resample(pts, 400); const i = Math.min(399, Math.round(u * 400)); return { x: r[i][0], y: r[i][1], h: (Math.atan2(r[i + 1][1] - r[i][1], r[i + 1][0] - r[i][0]) * 180) / Math.PI }; }
