// Build every ornament SVG into design/ornaments/<category>/.
// usage: node build.mjs [category ...]
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { writeFileSync } from 'node:fs';
import { fmt, circle, pathPoints, prof, brush, blob, endOf, headingAt, slice, at } from './lib.mjs';
import { ornament, jewel, C, write, goldGradient, embossFilter, rubyDefs } from './paint.mjs';
import { P, scroll, stroke, tuft, symX } from './motifs.mjs';
import { ICONS, BRAND, iconSvg, sprite } from './icons.mjs';
import { crownPart, placed, heartPath, heartStrokeHalf, laurelBranch, heartLine, dcLetters } from './parts.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const only = process.argv.slice(2);
const want = (c) => !only.length || only.includes(c);
export const manifest = [];
const add = (spec) => manifest.push({ cat: spec.dir, files: ornament(ROOT, spec, spec.variants) });

// ============ DIVIDERS ============
function dividers() {
  // 1. Heart-centred line
  {
    const half = heartStrokeHalf(300, 30, 0.3, 1.55) +
      stroke('M322 33C350 27 380 24.5 420 25C480 25.8 540 28 590 29.5', [[0, 0.2], [0.05, 1.5], [0.25, 1.25], [0.7, 0.6], [1, 0]]);
    add({ dir: 'dividers', name: 'divider-heart', title: 'Heart-centred divider', w: 600, h: 60, bevel: 0.7, art: symX('@-h', 300, half) });
  }
  // 2. Minimal dot-heart-dot
  {
    const half = stroke('M318 24C380 24 470 24 556 24', [[0, 0], [0.08, 0.7], [0.92, 0.7], [1, 0]]) + P(circle(570, 24, 2.4)) + P(circle(582, 24, 1.3));
    const heart = `<path d="${heartPath(300, 24, 0.13)}"/>`;
    add({ dir: 'dividers', name: 'divider-dot-heart', title: 'Minimal dot–heart–dot divider', w: 600, h: 48, bevel: 0.5, art: symX('@-h', 300, half) + heart });
  }
  // 3. Crown-centred divider
  {
    const cr = placed(crownPart(), 'translate(269.5 6) scale(0.508)');
    const half = stroke('M330 50C380 50 440 49 520 47.5C550 47 570 46.5 592 46', [[0, 0.3], [0.06, 1.4], [0.4, 1.0], [1, 0]]) +
      stroke('M336 55.5C390 55.5 430 55 470 54.5', [[0, 0.1], [0.1, 0.55], [0.8, 0.45], [1, 0]]) +
      scroll({ x: 318, y: 48.5, angle: 8, length: 26, turn: 280, dir: -1, w: 1.5, w0: 0.9, p: 2.2, ball: 1.3 }).svg +
      P(circle(476, 54.5, 1.2));
    add({ dir: 'dividers', name: 'divider-crown', title: 'Crown-centred divider', w: 600, h: 64, bevel: 0.7, art: symX('@-h', 300, half) + cr.art, jewels: [{ art: '', stone: cr.stone, flat: cr.flat }], detail: cr.detail });
  }
  // 4. Filigree scroll divider
  {
    const j = jewel(300, 40, 5.5, 8.5, 'lozenge', 0.38);
    const A = scroll({ x: 311, y: 43, angle: 4, length: 78, turn: 340, dir: -1, p: 2.3, w: 2.9, w0: 1.4, ball: 2, peak: 0.28 });
    const Bd = pathPoints('M316 45.5C350 54 398 54 440 46.5C475 40.5 505 39 532 42.5');
    const tendril = P(brush(Bd, prof([[0, 0.8], [0.12, 2.1], [0.6, 1.5], [1, 1.2]])));
    const B = scroll({ x: 531.6, y: 42.3, angle: headingAt(Bd, 0.99), length: 30, turn: 330, dir: -1, p: 2.2, w: 1.3, w0: 1.2, ball: 1.2 });
    const hair = stroke('M478 41.6C520 33 556 30.5 594 32', [[0, 0.9], [0.3, 0.75], [1, 0]]);
    const f1 = tuft({ x: 372, y: 51.5, angle: -2, n: 4, spread: 92, len: 26, falloff: 0.14, w: 1.9, turn: 110, dir: 1, curlLast: 280, ball: 1.1 });
    const f2 = tuft({ x: 446, y: 46, angle: 12, n: 3, spread: 70, len: 19, falloff: 0.16, w: 1.5, turn: 110, dir: -1, curlLast: 260, ball: 0.9 });
    const under = scroll({ x: 312, y: 47, angle: 80, length: 15, turn: 250, dir: -1, w: 1.1, w0: 1, ball: 1, p: 1.8 });
    const half = A.svg + tendril + B.svg + hair + f1.svg + f2.svg + under.svg + P(circle(408, 57, 1.3)) + P(circle(500, 48.5, 1.1)) + P(circle(574, 40, 1));
    add({ dir: 'dividers', name: 'divider-filigree', title: 'Filigree scroll divider with ruby', w: 600, h: 80, bevel: 0.8, art: symX('@-h', 300, half), jewels: [j] });
  }
}

// ============ CREST PARTS ============
// Ornate heart frame filigree (right half), shared by heart-frame and app icon.
export function heartFrameArt(cx = 200, cy = 212, k = 2.6, opt = {}) {
  const ri = opt.inner ?? 0.84;
  const outer = heartPath(cx, cy, k), inner = heartPath(cx, cy, k * ri);
  const line = heartLine(cx, cy, k * 1.1);
  let half = '';
  // upper contour hugging the lobe, rolling into an outward volute at the side
  const up = slice(line, 0.06, 0.5);
  half += P(brush(up, prof([[0, 1.2], [0.25, 3.4], [0.75, 4.2], [1, 3.6]])));
  const ue = endOf(up);
  half += scroll({ x: ue[0], y: ue[1], angle: headingAt(up, 0.995), length: 74, turn: 340, dir: -1, p: 2.2, w: 3.6, w0: 3.6, ball: 2.8, peak: 0.02 }).svg;
  // lower contour from the side down toward the tip, opening with a volute facing the upper one
  const lo = slice(line, 0.6, 0.94);
  half += P(brush(lo, prof([[0, 3.4], [0.5, 3.0], [1, 0.5]])));
  half += scroll({ x: lo[0][0], y: lo[0][1], angle: headingAt(lo, 0) + 180, length: 48, turn: 330, dir: 1, p: 2.2, w: 3.4, w0: 3.4, ball: 2.4, peak: 0.02 }).svg;
  // crown cradle: scrolls rising from the notch and curling outward
  const s0 = at(line, 0.06);
  half += scroll({ x: s0.x, y: s0.y, angle: -100, length: 54, turn: 300, dir: 1, p: 2.1, w: 3.0, w0: 1.4, ball: 2.4, peak: 0.35 }).svg;
  // acanthus tufts springing outward from the contour
  const T = (u, da, o) => { const q = at(line, u); return tuft({ x: q.x, y: q.y, angle: q.h - 90 + da, ...o }).svg; };
  half += T(0.2, 10, { n: 4, spread: 95, len: 40, falloff: 0.14, w: 4, turn: 110, dir: 1, curlLast: 280, ball: 2 });
  half += T(0.33, 25, { n: 3, spread: 80, len: 32, falloff: 0.16, w: 3.4, turn: 110, dir: 1, curlLast: 270, ball: 1.8 });
  half += T(0.555, -12, { n: 4, spread: 90, len: 50, falloff: 0.13, w: 4.4, turn: 120, dir: -1, curlLast: 290, ball: 2.4 });
  half += T(0.8, 10, { n: 3, spread: 70, len: 30, falloff: 0.18, w: 3.2, turn: 100, dir: 1, curlLast: 250, ball: 1.6 });
  const art = `<path fill-rule="evenodd" d="${outer}${inner}"/>` + symX('@-fh', cx, half);
  const detail = `<path d="${heartPath(cx, cy, k * (1 + ri) / 2)}" stroke-width="1"/><path d="${heartPath(cx, cy, k * (ri + 0.015))}" stroke-width="0.7"/>`;
  return { art, detail, jewels: [jewel(cx, cy + 46 * k + 10, 7.5, 11.5, 'lozenge', 0.36), jewel(cx, cy - 26 * k - 12, 6, 9, 'lozenge', 0.36)] };
}

function crestParts() {
  const cr = crownPart();
  add({ dir: 'crest-parts', name: 'crown', title: 'Royal crown', w: 120, h: 82, bevel: 0.9, art: cr.art, jewels: cr.jewels.map((j) => ({ ...j, art: '' })), detail: cr.detail });

  const hf = heartFrameArt();
  add({ dir: 'crest-parts', name: 'heart-frame', title: 'Ornate gold heart frame with open centre', w: 400, h: 380, bevel: 2.2, art: hf.art, jewels: hf.jewels, detail: hf.detail, grad: [120, 40, 280, 360] });

  // Crowned heart lockup (crown seated in the notch cradle)
  {
    const k = 2.6, hf2 = heartFrameArt(200, 232, k);
    const c2 = placed(crownPart(), `translate(${200 - 60 * 0.9} ${152 - 79 * 0.9}) scale(0.9)`);
    add({ dir: 'crest-parts', name: 'crowned-heart', title: 'Crowned ornate heart frame', w: 400, h: 400, bevel: 2.2, art: hf2.art + c2.art, jewels: [hf2.jewels[0], { art: '', stone: c2.stone, flat: c2.flat, cut: c2.cut }], detail: hf2.detail + c2.detail, grad: [120, 40, 280, 380] });
  }
  // Jewel accents
  add({ dir: 'crest-parts', name: 'jewel-lozenge', title: 'Ruby lozenge jewel accent', w: 48, h: 64, bevel: 0.9, art: '', jewels: [jewel(24, 32, 11, 17, 'lozenge', 0.3)] });
  add({ dir: 'crest-parts', name: 'jewel-round', title: 'Round ruby cabochon accent', w: 48, h: 48, bevel: 0.9, art: '', jewels: [jewel(24, 24, 16, 0, 'round', 0.3)] });

  // Swirl flourish pair for flanking a wordmark (right drawn, left mirrored)
  const fl = (() => {
    const main = pathPoints('M6 44C40 48 80 46 118 36C150 28 176 22 200 30');
    let s = P(brush(main, prof([[0, 0.2], [0.1, 1.3], [0.5, 3], [0.82, 1.8], [1, 1.5]])));
    s += scroll({ x: 199.6, y: 29.8, angle: headingAt(main, 0.995), length: 52, turn: 380, dir: 1, p: 2.2, w: 2.2, w0: 1.4, ball: 2.2 }).svg;
    s += scroll({ x: 120, y: 35.8, angle: -40, length: 34, turn: 300, dir: -1, p: 2, w: 1.6, w0: 1.4, ball: 1.5 }).svg;
    s += scroll({ x: 160, y: 25.6, angle: 40, length: 22, turn: 280, dir: 1, p: 2, w: 1.2, w0: 1, ball: 1.1 }).svg;
    s += stroke('M70 47C100 56 140 60 170 54', [[0, 0], [0.2, 0.9], [0.8, 0.6], [1, 0]]);
    s += P(circle(178, 52, 1.6)) + P(circle(36, 40.5, 1.4));
    return s;
  })();
  add({ dir: 'crest-parts', name: 'flourish-right', title: 'Swirl flourish (right of wordmark)', w: 240, h: 72, bevel: 0.8, art: fl });
  add({ dir: 'crest-parts', name: 'flourish-left', title: 'Swirl flourish (left of wordmark)', w: 240, h: 72, bevel: 0.8, art: `<g transform="matrix(-1 0 0 1 240 0)">${fl}</g>` });
}

// ============ LAUREL ============
export function laurelWreath(cx, by, k = 1) {
  // right branch from bottom centre sweeping up the right side (open at top)
  const X = (x) => fmt(cx + x * k), Y = (y) => fmt(by + y * k);
  const br = laurelBranch(`M${X(6)} ${Y(-6)}C${X(70)} ${Y(-12)} ${X(126)} ${Y(-62)} ${X(128)} ${Y(-170)}`, { count: 8, len: 30 * k, wid: 6.2 * k, ang: 40, stemW: 1.6 * k, shrink: 0.4 });
  return br;
}
function laurel() {
  const w = laurelWreath(160, 186, 1);
  const tie = P(circle(160, 178, 4.2)) + stroke('M156 180C146 188 138 194 128 198', [[0, 2.2], [1, 0.4]]) + stroke('M164 180C174 188 182 194 192 198', [[0, 2.2], [1, 0.4]]);
  add({ dir: 'laurel', name: 'laurel-wreath', title: 'Laurel wreath, open at top', w: 320, h: 206, bevel: 1.1, art: symX('@-lw', 160, w.art) + tie, detail: symX('@-ld', 160, w.detail) });
  const pb = laurelBranch('M206 118C258 116 306 88 334 30', { count: 7, len: 26, wid: 5.4, ang: 42, stemW: 1.4, shrink: 0.38 });
  add({ dir: 'laurel', name: 'laurel-branches', title: 'Laurel branch pair', w: 400, h: 140, bevel: 0.9, art: symX('@-lb', 200, pb.art) + P(circle(200, 119, 3)), detail: symX('@-lbd', 200, pb.detail) });
  return pb;
}

// ============ MONOGRAM & SEAL ============
// DC + crown + laurel lockup in a 300 x 300 box.
export function monogramLockup() {
  const cr = placed(crownPart(), 'translate(125 39) scale(0.42)');
  const pb = laurelBranch('M152 270C196 268 238 246 262 196', { count: 6, len: 22, wid: 4.8, ang: 42, stemW: 1.3, shrink: 0.36 });
  const laurelArt = symX('@-mb', 150, pb.art) + P(circle(150, 270.5, 2.6));
  const laurelDetail = symX('@-mbd', 150, pb.detail);
  const letters = `<g transform="matrix(0.82 0 0 0.82 13.9 45)">${dcLetters()}</g>`;
  return { cr, laurelArt, laurelDetail, letters };
}
function monogram() {
  const m = monogramLockup();
  const base = { dir: 'monogram', w: 300, h: 300 };
  add({ ...base, name: 'monogram-dc', title: 'DC script monogram with crown and laurel', bevel: 1.2, art: m.letters + m.cr.art + m.laurelArt, jewels: [{ art: '', stone: m.cr.stone, flat: m.cr.flat, cut: m.cr.cut }], detail: m.laurelDetail + m.cr.detail });
  // duo: burgundy letters, metallic gold crown + laurel (the board's alternate icon)
  add({ ...base, variants: ['gold'], name: 'monogram-dc-duo', title: 'DC monogram, burgundy script with gold crown and laurel', bevel: 1.1, art: m.cr.art + m.laurelArt, jewels: [{ art: '', stone: m.cr.stone, flat: m.cr.flat, cut: m.cr.cut }], detail: m.laurelDetail + m.cr.detail,
    overGold: (p) => `<g fill="${C.burgundy}" filter="url(#${p}-ls)">${m.letters}</g>`,
    defsGold: (p) => `<filter id="${p}-ls" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="1.2" stdDeviation="0.8" flood-color="#3A0612" flood-opacity="0.35"/></filter>` }, );
  sealFiles(m);
}

function sealFiles(m) {
  const W = 260, cx = 130, cy = 130;
  const edge = blob(cx, cy, (a) => 112 * (1 + 0.028 * Math.sin(5 * a + 0.6) + 0.018 * Math.sin(9 * a + 2.1) + 0.012 * Math.sin(14 * a + 1.3) + 0.008 * Math.sin(23 * a)), 140);
  const emblem = `<g transform="translate(${cx - 150 * 0.5} ${cy - 150 * 0.5 + 2}) scale(0.5)">${m.letters}${m.cr.art}${m.laurelArt}</g>`;
  for (const [kind, c0, c1, c2, hi] of [
    ['burgundy', '#93223F', '#6B0D24', '#3E0513', '#F3B9C4'],
    ['gold', '#E9CF95', '#C29A52', '#7A5824', '#FFF4D6'],
  ]) {
    const p = `dco-seal-${kind[0]}`;
    const lit = (id, b, ss, az, el, spec) => `<filter id="${id}" x="-10%" y="-10%" width="120%" height="125%" color-interpolation-filters="sRGB">` +
      `<feGaussianBlur in="SourceAlpha" stdDeviation="${b}" result="h"/>` +
      `<feDiffuseLighting in="h" surfaceScale="${ss}" diffuseConstant="1" lighting-color="#fff" result="d"><feDistantLight azimuth="${az}" elevation="${el}"/></feDiffuseLighting>` +
      `<feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="0.8" k2="0.3" result="sh"/>` +
      `<feSpecularLighting in="h" surfaceScale="${ss}" specularConstant="${spec}" specularExponent="18" lighting-color="${hi}" result="s"><feDistantLight azimuth="${az}" elevation="${el + 6}"/></feSpecularLighting>` +
      `<feComposite in="s" in2="SourceAlpha" operator="in" result="si"/><feComposite in="sh" in2="si" operator="arithmetic" k2="1" k3="0.6" result="o"/><feComposite in="o" in2="SourceAlpha" operator="in"/></filter>`;
    const defs = `<radialGradient id="${p}-w" cx="0.42" cy="0.38" r="0.68"><stop offset="0" stop-color="${c0}"/><stop offset="0.6" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>` +
      `<filter id="${p}-sh" x="-15%" y="-15%" width="130%" height="135%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#1A0207" flood-opacity="0.45"/></filter>` +
      lit(`${p}-b`, 7, 7, 235, 42, 0.55) + lit(`${p}-r`, 2.2, 3, 55, 40, 0.35) + lit(`${p}-e`, 1.2, 2.2, 235, 45, 0.6);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}" width="${W}" height="${W}" role="img" aria-labelledby="${p}-t"><title id="${p}-t">DC wax seal (${kind} wax)</title><defs>${defs}</defs>` +
      `<g filter="url(#${p}-sh)"><path d="${edge}" fill="url(#${p}-w)" filter="url(#${p}-b)"/></g>` +
      // pressed field: recessed disc lit from the opposite side, then raised emblem
      `<path d="${circle(cx, cy, 82)}" fill="url(#${p}-w)" filter="url(#${p}-r)"/>` +
      `<path d="${circle(cx, cy, 82)}" fill="#000" opacity="0.08"/>` +
      `<g fill="url(#${p}-w)" filter="url(#${p}-e)">${emblem.replaceAll('@', p)}</g>` +
      `</svg>`;
    write(resolve(ROOT, `monogram/wax-seal-${kind}.svg`), svg);
    manifest.push({ cat: 'monogram', files: [{ file: `monogram/wax-seal-${kind}.svg`, variant: 'seal', name: `wax-seal-${kind}`, w: W, h: W, title: `DC wax seal (${kind} wax)` }] });
  }
}

// ============ CORNERS & FRAMES ============
// Top-left corner in a 160 x 160 box. Edge (border) line runs at y = 14 / x = 14 and the arms
// meet it exactly at 160 so the piece tiles into straight edges (9-slice friendly).
export function cornerArm() {
  let arm = '';
  // arm: tapering line along the top edge that becomes the border hairline at x = 160
  arm += stroke('M48 15.2C80 14.2 120 14 160 14', [[0, 2.6], [0.45, 1.5], [1, 0.7]]);
  // volute rolling from the edge into the corner (its mirror forms the opposing volute)
  arm += scroll({ x: 50, y: 15.2, angle: 182, length: 44, turn: 320, dir: -1, p: 1.7, w: 3.2, w0: 2.6, ball: 2.4, peak: 0.2 }).svg;
  // inner tendrils curling back toward the corner
  arm += scroll({ x: 74, y: 14.8, angle: 150, length: 40, turn: 300, dir: -1, p: 2.2, w: 1.9, w0: 0.8, ball: 1.6, peak: 0.35 }).svg;
  arm += scroll({ x: 100, y: 14.5, angle: 160, length: 26, turn: 280, dir: -1, p: 2, w: 1.3, w0: 0.6, ball: 1.2, peak: 0.35 }).svg;
  arm += P(circle(122, 20.5, 1.3)) + P(circle(134, 19.5, 0.9));
  return arm;
}
export function cornerArt() {
  // small calligraphic heart on the diagonal, tip pointing toward the card centre
  const ht = `<g transform="rotate(-45 44 44)">${symX('@-hh', 44, heartStrokeHalf(44, 44, 0.2, 1.7))}</g>` + stroke('M30 30C33.5 33.5 37 37 40.4 40.4', [[0, 0.5], [1, 1.1]]);
  const art = `<g id="@-arm">${cornerArm()}</g><use href="#@-arm" transform="matrix(0 1 1 0 0 0)"/>${ht}`;
  return { art, jewels: [jewel(22, 22, 4.4, 0, 'round', 0.42)] };
}
// Frame of W x H with corners and straight border lines at inset 14.
function frameArt(W, H, gapTop = 0) {
  const c = cornerArt();
  let art = `<g id="@-c">${c.art}</g>`;
  for (const t of [`matrix(-1 0 0 1 ${W} 0)`, `matrix(1 0 0 -1 0 ${H})`, `matrix(-1 0 0 -1 ${W} ${H})`]) art += `<use href="#@-c" transform="${t}"/>`;
  const top = gapTop ? `M160 13.3H${W / 2 - gapTop}V14.7H160ZM${W / 2 + gapTop} 13.3H${W - 160}V14.7H${W / 2 + gapTop}Z` : `M160 13.3H${W - 160}V14.7H160Z`;
  art += `<path d="${top}M160 ${H - 14.7}H${W - 160}V${H - 13.3}H160ZM13.3 160V${H - 160}H14.7V160ZM${W - 14.7} 160V${H - 160}H${W - 13.3}V160Z"/>`;
  const jw = (t) => ({ art: '', stone: (p) => `<g transform="${t}">${c.jewels[0].stone(p)}</g>`, flat: `<g transform="${t}">${c.jewels[0].flat}</g>`, cut: `<g transform="${t}">${c.jewels[0].cut}</g>` });
  const jewels = [c.jewels[0], jw(`matrix(-1 0 0 1 ${W} 0)`), jw(`matrix(1 0 0 -1 0 ${H})`), jw(`matrix(-1 0 0 -1 ${W} ${H})`)];
  // bezel rings for the three mirrored corners are already inside the used corner group
  return { art: art.replace('<g id="@-c">', '<g id="@-c">' + c.jewels[0].art), jewels: [{ ...jewels[0], art: '' }, ...jewels.slice(1)] };
}
function corners() {
  const c = cornerArt();
  add({ dir: 'corners', name: 'corner-filigree', title: 'Filigree corner ornament (top-left; mirror for others)', w: 160, h: 160, bevel: 0.9, art: c.art, jewels: c.jewels });

  // Full ornate card frame 360 x 520 with crown + heart cartouche at top
  const W = 360, H = 520;
  const f = frameArt(W, H, 46);
  let art = f.art;
  const cart = heartStrokeHalf(W / 2, 22, 0.17, 1.9) +
    scroll({ x: W / 2 + 10, y: 18, angle: 0, length: 34, turn: 320, dir: -1, p: 2.1, w: 1.7, w0: 1.4, ball: 1.4 }).svg +
    stroke(`M${W / 2 + 22} 14C${W / 2 + 30} 13.4 ${W / 2 + 38} 13.6 ${W / 2 + 47} 14`, [[0, 0.4], [1, 0.7]]);
  art += symX('@-ct', W / 2, cart);
  const cr = placed(crownPart(), `translate(${W / 2 - 15} -2) scale(0.25)`);
  art += cr.art;
  const bj = jewel(W / 2, H - 14, 3.6, 5.2, 'lozenge', 0.4);
  add({ dir: 'corners', name: 'frame-card', title: 'Ornate card frame with crown and heart cartouche', w: W, h: H, bevel: 0.9, art, jewels: [...f.jewels, { art: '', stone: cr.stone, flat: cr.flat, cut: cr.cut }, bj], detail: cr.detail });

  // 9-slice: a 480-unit frame scaled to 240 so each corner fills an 80 x 80 slice; edges are straight lines.
  const g = frameArt(480, 480);
  const wrapJ = (j) => ({ art: '', stone: (p) => `<g transform="scale(0.5)">${j.stone(p)}</g>`, flat: `<g transform="scale(0.5)">${j.flat}</g>`, cut: `<g transform="scale(0.5)">${j.cut}</g>` });
  add({ dir: 'corners', name: 'frame-9slice', title: 'Filigree frame for CSS border-image (slice 80)', w: 240, h: 240, bevel: 0.6, art: `<g transform="scale(0.5)">${g.art}</g>`, jewels: g.jewels.map(wrapJ) });
}

// ============ ICONS ============
function icons() {
  const files = [];
  for (const size of [24, 48]) {
    for (const n of Object.keys(ICONS)) {
      const f = `icons/${size}/${n}.svg`;
      write(resolve(ROOT, f), iconSvg(n, size));
      files.push({ file: f, name: n, variant: String(size), w: size, h: size, title: ICONS[n].label, brand: BRAND.includes(n) });
    }
    write(resolve(ROOT, `icons/sprite-${size}.svg`), sprite(size));
  }
  manifest.push({ cat: 'icons', files });
}

// ============ PATTERNS ============
function damaskMotif() {
  // centred on (0,0); extent within +-46 x, +-66 y so a half-drop tile of 120 x 160 is seamless
  let h = '';
  h += stroke('M0 -64C16 -46 42 -28 42 0C42 28 16 46 0 64', [[0, 0.3], [0.25, 1.3], [0.5, 1.6], [0.75, 1.3], [1, 0.3]]);
  h += scroll({ x: 1.5, y: -16, angle: -60, length: 26, turn: 250, dir: 1, p: 1.8, w: 2.2, w0: 1.8, ball: 1.5, peak: 0.2 }).svg;
  h += scroll({ x: 1.5, y: 15, angle: 62, length: 24, turn: 250, dir: -1, p: 1.8, w: 2, w0: 1.6, ball: 1.4, peak: 0.2 }).svg;
  h += tuft({ x: 9, y: 0, angle: 0, n: 3, spread: 60, len: 20, falloff: 0.2, w: 2.2, turn: 90, dir: 1, curlLast: 230, ball: 1.1 }).svg;
  h += P(circle(30, -40, 1.6)) + P(circle(30, 40, 1.6));
  let c = symX('@-dm', 0, h);
  c += stroke('M0 -18C0 -28 0 -38 0 -50', [[0, 2.2], [0.4, 3.2], [1, 0.2]]) + stroke('M0 18C0 28 0 36 0 46', [[0, 2], [0.4, 2.6], [1, 0.2]]);
  c += `<path d="${heartPath(0, 1, 0.17)}"/>`;
  return c;
}
function patterns() {
  const motif = damaskMotif();
  const W = 120, H = 160;
  const tile = (fill, op) => {
    const p = `dco-damask-${op === 1 ? 's' : 't'}`;
    const m = motif.replaceAll('@', p);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="${p}-t"><title id="${p}-t">Damask pattern tile (seamless, repeat)</title><defs><g id="${p}-m">${m}</g></defs>` +
      `<g fill="${fill}" fill-opacity="${op}"><use href="#${p}-m" transform="translate(60 80)"/>` +
      [[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => `<use href="#${p}-m" transform="translate(${x} ${y}) scale(0.62)"/>`).join('') +
      `</g></svg>`;
  };
  write(resolve(ROOT, 'patterns/damask-gold-on-burgundy.svg'), tile(C.gold, 0.09));
  write(resolve(ROOT, 'patterns/damask-solid.svg'), tile(C.gold, 1));
  // Linen / paper for ivory: woven threads + stitched turbulence grain (seamless)
  const L = 96;
  let th = '';
  const rnd = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < 48; i++) {
    const y = i * 2 + 0.5, o = 0.018 + rnd(i) * 0.04;
    th += `<path d="M0 ${y}H${L}" stroke-opacity="${fmt(o, 3)}"/>`;
    const x = i * 2 + 1, o2 = 0.012 + rnd(i + 99) * 0.03;
    th += `<path d="M${x} 0V${L}" stroke-opacity="${fmt(o2, 3)}"/>`;
  }
  for (let i = 0; i < 9; i++) { const y = Math.floor(rnd(i + 7) * 48) * 2 + 0.5, x = rnd(i + 31) * (L - 20); th += `<path d="M${fmt(x)} ${y}h${fmt(8 + rnd(i) * 12)}" stroke-opacity="0.022" stroke-width="0.9"/>`; }
  const linen = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L} ${L}" width="${L}" height="${L}" role="img" aria-labelledby="dco-linen-t"><title id="dco-linen-t">Ivory linen paper texture (seamless, repeat)</title>` +
    `<defs><filter id="dco-linen-n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.43 0 0 0 0 0.35 0 0 0 0 0.23 0 0 0 0.09 -0.02"/></filter></defs>` +
    `<rect width="${L}" height="${L}" fill="${C.ivory}"/><rect width="${L}" height="${L}" filter="url(#dco-linen-n)"/><g stroke="#6E5A3A" stroke-width="0.6" fill="none">${th}</g></svg>`;
  write(resolve(ROOT, 'patterns/linen-ivory.svg'), linen);
  manifest.push({ cat: 'patterns', files: [
    { file: 'patterns/damask-gold-on-burgundy.svg', name: 'damask', variant: 'gold 9%', w: W, h: H, title: 'Damask tile, gold at 9% for burgundy surfaces' },
    { file: 'patterns/damask-solid.svg', name: 'damask', variant: 'solid', w: W, h: H, title: 'Damask tile, solid gold (set opacity in CSS)' },
    { file: 'patterns/linen-ivory.svg', name: 'linen', variant: 'ivory', w: L, h: L, title: 'Ivory linen paper texture' },
  ] });
}

// ============ BADGES ============
function badges() {
  const list = [
    ['your-date-idea', 'Your date idea', 'heart'], ['date-idea', 'Date idea', 'heart'], ['curated', 'Curated', 'sparkle'],
    ['checked', 'Checked', 'check'], ['new', 'New', null],
    ['this-morning', 'This morning', null], ['this-afternoon', 'This afternoon', null], ['tonight', 'Tonight', 'moon'], ['this-weekend', 'This weekend', null],
  ];
  const files = [];
  for (const [slug, text, glyph] of list) {
    const tw = text.length * 9.8 + 8, gw = glyph ? 16 : 0;
    const W = Math.round(tw + gw + 64), H = 40, cx = W / 2, m = 13;
    // ornate cartouche: straight top/bottom, ends with inward scallops to a point
    const shape = (i) => `M${cx} ${4 + i}H${W - m - i * 0.6}C${W - m + 3 - i} ${10 + i * 0.4} ${W - 4 - i * 1.6} ${14 + i * 0.2} ${W - 3 - i * 1.6} 20C${W - 4 - i * 1.6} ${26 - i * 0.2} ${W - m + 3 - i} ${30 - i * 0.4} ${W - m - i * 0.6} ${36 - i}H${m + i * 0.6}C${m - 3 + i} ${30 - i * 0.4} ${4 + i * 1.6} ${26 - i * 0.2} ${3 + i * 1.6} 20C${4 + i * 1.6} ${14 + i * 0.2} ${m - 3 + i} ${10 + i * 0.4} ${m + i * 0.6} ${4 + i}Z`;
    const gx = cx - (tw + gw) / 2;
    const glyphSvg = (col) => {
      if (!glyph) return '';
      const x = gx + 6, y = 20;
      if (glyph === 'heart') return `<path d="${heartPath(x, y + 0.6, 0.11)}" fill="${col}"/>`;
      if (glyph === 'sparkle') return `<path d="M${x} ${y - 6}C${x + 0.6} ${y - 1.6} ${x + 1.6} ${y - 0.6} ${x + 6} ${y}C${x + 1.6} ${y + 0.6} ${x + 0.6} ${y + 1.6} ${x} ${y + 6}C${x - 0.6} ${y + 1.6} ${x - 1.6} ${y + 0.6} ${x - 6} ${y}C${x - 1.6} ${y - 0.6} ${x - 0.6} ${y - 1.6} ${x} ${y - 6}Z" fill="${col}"/>`;
      if (glyph === 'check') return `<path d="M${x - 4.5} ${y}L${x - 1.2} ${y + 3.4}L${x + 5} ${y - 3.8}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (glyph === 'moon') return `<path d="M${x + 2.6} ${y - 5.4}A5.6 5.6 0 1 0 ${x + 4.6} ${y + 3.4}A4.4 4.4 0 0 1 ${x + 2.6} ${y - 5.4}Z" fill="${col}"/>`;
      return '';
    };
    for (const [v, fill, ink] of [['burgundy', C.burgundy, C.ivory], ['ivory', C.ivory, C.burgundy]]) {
      const p = `dco-b-${slug}-${v[0]}`;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="${p}-t"><title id="${p}-t">${text} badge</title>` +
        `<defs>${goldGradient(`${p}-m`, cx - 10, 0, cx + 10, H)}</defs>` +
        `<path d="${shape(0)}" fill="${fill}" stroke="url(#${p}-m)" stroke-width="1.6"/>` +
        `<path d="${shape(2.6)}" fill="none" stroke="url(#${p}-m)" stroke-width="0.6"/>` +
        `<path d="M${m - 5} 20l2.2-2.2 2.2 2.2-2.2 2.2zM${W - m + 0.6} 20l2.2-2.2 2.2 2.2-2.2 2.2z" fill="url(#${p}-m)"/>` +
        glyphSvg(v === 'burgundy' ? C.gold : C.burgundy) +
        `<text x="${fmt(gx + gw + tw / 2)}" y="24.6" text-anchor="middle" textLength="${fmt(tw - 6)}" lengthAdjust="spacing" font-family="'Cormorant Garamond', Cormorant, Georgia, 'Times New Roman', serif" font-size="13" font-weight="600" letter-spacing="1.6" fill="${ink}">${text.toUpperCase()}</text></svg>`;
      write(resolve(ROOT, `badges/badge-${slug}-${v}.svg`), svg);
      files.push({ file: `badges/badge-${slug}-${v}.svg`, name: slug, variant: v, w: W, h: H, title: `${text} badge` });
    }
  }
  // blank cartouche for HTML text overlay (stretch horizontally via preserveAspectRatio="none" or use 9-slice)
  manifest.push({ cat: 'badges', files });
}

// ============ APP ICONS ============
function appIcons() {
  const S = 1024, files = [];
  for (const rounded of [true, false]) {
    const rx = rounded ? 229 : 0, suf = rounded ? '' : '-square';
    // (a) burgundy crowned heart
    {
      const p = `dco-ai-a${rounded ? 'r' : 's'}`;
      const k = 2.2, cx = 200, cy = 212;
      const hf = heartFrameArt(cx, cy, k);
      const cr = placed(crownPart(), `translate(${cx - 60 * 0.84} ${150 - 79 * 0.84}) scale(0.84)`);
      hf.jewels = hf.jewels.slice(0, 1);
      const art = (hf.art + cr.art + hf.jewels.map((j) => j.art).join('')).replaceAll('@', p);
      const glass = heartPath(cx, cy, k * 0.845);
      const T = `translate(${512 - cx * 2.45} ${512 - 206 * 2.45}) scale(2.45)`;
      const motif = damaskMotif().replaceAll('@', p + 'd');
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" role="img" aria-labelledby="${p}-t"><title id="${p}-t">Date Creator app icon — crowned heart on burgundy</title><defs>` +
        `<radialGradient id="${p}-bg" cx="0.5" cy="0.42" r="0.75"><stop offset="0" stop-color="#8E1C3A"/><stop offset="0.55" stop-color="${C.burgundy}"/><stop offset="1" stop-color="#3C0613"/></radialGradient>` +
        `<radialGradient id="${p}-gl" cx="0.42" cy="0.3" r="0.85"><stop offset="0" stop-color="#C2304F"/><stop offset="0.45" stop-color="#8A1430"/><stop offset="1" stop-color="#3E0513"/></radialGradient>` +
        `<linearGradient id="${p}-hi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>` +
        `<pattern id="${p}-pt" width="120" height="160" patternUnits="userSpaceOnUse" patternTransform="translate(32 0) scale(1.5)"><g fill="${C.gold}" fill-opacity="0.07"><g id="${p}-dm" transform="translate(60 80)">${motif}</g>${[[0, 0], [120, 0], [0, 160], [120, 160]].map(([x, y]) => `<use href="#${p}-dm" transform="translate(${x - 60 * 0.62} ${y - 80 * 0.62}) scale(0.62)"/>`).join('')}</g></pattern>` +
        `<clipPath id="${p}-cl"><rect width="${S}" height="${S}" rx="${rx}"/></clipPath>` +
        goldGradient(`${p}-m`, 120, 40, 280, 380) + embossFilter(`${p}-e`, 2.4) + rubyDefs(p) +
        `<g id="${p}-a">${art}</g></defs>` +
        `<g clip-path="url(#${p}-cl)"><rect width="${S}" height="${S}" fill="url(#${p}-bg)"/><rect width="${S}" height="${S}" fill="url(#${p}-pt)"/></g>` +
        `<g transform="${T}">` +
        `<path d="${glass}" fill="url(#${p}-gl)"/>` +
        `<path d="M${cx - 92} ${cy - 40}C${cx - 90} ${cy - 92} ${cx - 30} ${cy - 96} ${cx - 8} ${cy - 50}C${cx - 40} ${cy - 66} ${cx - 76} ${cy - 56} ${cx - 92} ${cy - 40}Z" fill="url(#${p}-hi)" opacity="0.6"/>` +
        `<path d="M${cx + 46} ${cy - 46}C${cx + 47.5} ${cy - 30} ${cx + 50} ${cy - 27.5} ${cx + 66} ${cy - 26}C${cx + 50} ${cy - 24.5} ${cx + 47.5} ${cy - 22} ${cx + 46} ${cy - 6}C${cx + 44.5} ${cy - 22} ${cx + 42} ${cy - 24.5} ${cx + 26} ${cy - 26}C${cx + 42} ${cy - 27.5} ${cx + 44.5} ${cy - 30} ${cx + 46} ${cy - 46}Z" fill="#F6E7C1"/>` +
        `<g filter="url(#${p}-e)"><use href="#${p}-a" fill="${C.goldEdge}" stroke="${C.goldEdge}" stroke-width="1.6" stroke-linejoin="round"/><use href="#${p}-a" fill="url(#${p}-m)"/>` +
        `<g fill="none" stroke="#6E4E1E" stroke-linecap="round" opacity="0.5">${(hf.detail + cr.detail).replaceAll('@', p)}</g></g>` +
        hf.jewels.map((j) => j.stone(p)).join('') + cr.stone(p) +
        `</g></svg>`;
      write(resolve(ROOT, `app-icons/app-icon-crowned-heart${suf}.svg`), svg);
      files.push({ file: `app-icons/app-icon-crowned-heart${suf}.svg`, name: 'crowned-heart', variant: rounded ? 'rounded' : 'square', w: S, h: S, title: 'App icon, crowned heart' });
    }
    // (b) ivory DC monogram
    {
      const p = `dco-ai-b${rounded ? 'r' : 's'}`;
      const m = monogramLockup();
      const gold = (m.cr.art + m.laurelArt).replaceAll('@', p);
      const T = 'translate(512 512) scale(2.75) translate(-150 -158)';
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}" role="img" aria-labelledby="${p}-t"><title id="${p}-t">Date Creator alternate app icon — DC monogram on ivory</title><defs>` +
        `<radialGradient id="${p}-bg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stop-color="#FCF9F2"/><stop offset="0.7" stop-color="${C.ivory}"/><stop offset="1" stop-color="#EADCC5"/></radialGradient>` +
        `<clipPath id="${p}-cl"><rect width="${S}" height="${S}" rx="${rx}"/></clipPath>` +
        goldGradient(`${p}-m`, 100, 20, 200, 290) + embossFilter(`${p}-e`, 1.3) + rubyDefs(p) +
        `<filter id="${p}-ls" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="1.4" stdDeviation="1" flood-color="#3A0612" flood-opacity="0.3"/></filter>` +
        `<g id="${p}-a">${gold}</g></defs>` +
        `<g clip-path="url(#${p}-cl)"><rect width="${S}" height="${S}" fill="url(#${p}-bg)"/><rect width="${S}" height="${S}" rx="${rx}" fill="none" stroke="#D8C6A4" stroke-opacity="0.5" stroke-width="6"/></g>` +
        `<g transform="${T}"><g filter="url(#${p}-e)"><use href="#${p}-a" fill="${C.goldEdge}" stroke="${C.goldEdge}" stroke-width="0.9" stroke-linejoin="round"/><use href="#${p}-a" fill="url(#${p}-m)"/>` +
        `<g fill="none" stroke="#6E4E1E" stroke-linecap="round" opacity="0.5">${(m.laurelDetail + m.cr.detail).replaceAll('@', p)}</g></g>` +
        m.cr.stone(p) + `<g fill="${C.burgundy}" filter="url(#${p}-ls)">${m.letters}</g></g></svg>`;
      write(resolve(ROOT, `app-icons/app-icon-monogram${suf}.svg`), svg);
      files.push({ file: `app-icons/app-icon-monogram${suf}.svg`, name: 'monogram', variant: rounded ? 'rounded' : 'square', w: S, h: S, title: 'Alternate app icon, DC monogram' });
    }
  }
  manifest.push({ cat: 'app-icons', files });
}

if (want('dividers')) dividers();
if (want('crest-parts')) crestParts();
if (want('laurel')) laurel();
if (want('corners')) corners();
if (want('icons')) icons();
if (want('patterns')) patterns();
if (want('badges')) badges();
if (want('app-icons')) appIcons();
if (want('monogram')) monogram();
writeFileSync(resolve(ROOT, 'tools/manifest.json'), JSON.stringify(manifest, null, 1));
console.log('built', manifest.reduce((n, m) => n + m.files.length, 0), 'files');
