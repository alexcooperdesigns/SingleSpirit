// Date Creator ornaments — SVG writers, metallic gold + ruby paint, variants.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fmt, circle, poly } from './lib.mjs';

export const C = {
  burgundy: '#6B0D24', gold: '#D8B781', ivory: '#F8F3E8', blush: '#E7C2C7', charcoal: '#2B2B2B',
  goldDeep: '#8A6428', goldHi: '#F6E7C1', goldMid: '#B8893F', goldShadow: '#6E4E1E', goldEdge: '#5C3F16',
};
export const FLAT = { 'gold-flat': C.gold, burgundy: C.burgundy, ivory: C.ivory };

// Polished gold: deep → champagne → highlight → bronze → shadow, with a second soft reflection.
export function goldGradient(id, x1, y1, x2, y2) {
  const s = [
    [0, '#7A5824'], [0.15, C.goldDeep], [0.32, '#C9A15C'], [0.45, C.gold], [0.53, '#F1DCAA'], [0.62, C.gold],
    [0.76, C.goldMid], [0.9, '#946B2E'], [1, C.goldShadow],
  ];
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}">${s
    .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
}
// Bevel/emboss: diffuse shading + specular sheen on a blurred alpha height-map, plus soft drop shadow.
export function embossFilter(id, b = 1, shadow = true) {
  return `<filter id="${id}" x="-8%" y="-15%" width="116%" height="135%" color-interpolation-filters="sRGB">` +
    `<feGaussianBlur in="SourceAlpha" stdDeviation="${fmt(b, 2)}" result="h"/>` +
    `<feDiffuseLighting in="h" surfaceScale="${fmt(2.2 * b, 2)}" diffuseConstant="1" lighting-color="#fff" result="d"><feDistantLight azimuth="235" elevation="48"/></feDiffuseLighting>` +
    `<feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="0.72" k2="0.36" result="sh"/>` +
    `<feSpecularLighting in="h" surfaceScale="${fmt(2.2 * b, 2)}" specularConstant="0.7" specularExponent="22" lighting-color="#FFF4D8" result="s"><feDistantLight azimuth="235" elevation="52"/></feSpecularLighting>` +
    `<feComposite in="s" in2="SourceAlpha" operator="in" result="si"/>` +
    `<feComposite in="sh" in2="si" operator="arithmetic" k2="1" k3="0.7" result="lit"/>` +
    `<feComposite in="lit" in2="SourceAlpha" operator="in" result="litc"/>` +
    (shadow
      ? `<feGaussianBlur in="SourceAlpha" stdDeviation="${fmt(b * 1.1, 2)}"/><feOffset dy="${fmt(b * 0.9, 2)}"/><feColorMatrix values="0 0 0 0 0.12 0 0 0 0 0.02 0 0 0 0 0.04 0 0 0 0.38 0" result="ds"/><feMerge><feMergeNode in="ds"/><feMergeNode in="litc"/></feMerge>`
      : '') +
    `</filter>`;
}
export function rubyDefs(p) {
  return `<linearGradient id="${p}-ruby" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D23A5E"/><stop offset="0.35" stop-color="#9E1636"/><stop offset="0.75" stop-color="#5E0819"/><stop offset="1" stop-color="#3A030E"/></linearGradient>` +
    `<radialGradient id="${p}-rubyr" cx="0.38" cy="0.34" r="0.7"><stop offset="0" stop-color="#E0587A"/><stop offset="0.35" stop-color="#A8193B"/><stop offset="0.8" stop-color="#5A0717"/><stop offset="1" stop-color="#36020C"/></radialGradient>`;
}

// Jewel: bezel ring goes into the gold art; stone painted per-variant.
// shape: 'lozenge' (w = half width, h = half height) or 'round' (w = radius)
export function jewel(cx, cy, w, h = w * 1.45, shape = 'lozenge', bezel = 0.32) {
  if (shape === 'round') {
    const R = w * (1 + bezel), r = w;
    const ring = `<path fill-rule="evenodd" d="${circle(cx, cy, R)}${circle(cx, cy, r * 1.02)}"/>`;
    return {
      art: ring,
      stone: (p) => `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 1.04)}" fill="url(#${p}-rubyr)"/>` +
        `<ellipse cx="${fmt(cx - r * 0.32)}" cy="${fmt(cy - r * 0.36)}" rx="${fmt(r * 0.32)}" ry="${fmt(r * 0.2)}" fill="#fff" opacity="0.55" transform="rotate(-30 ${fmt(cx - r * 0.32)} ${fmt(cy - r * 0.36)})"/>`,
      flat: `<path d="${circle(cx, cy, r * 1.04)}"/>`,
      cut: `<path d="${circle(cx, cy, r * 0.86)}" stroke-width="${fmt(Math.max(0.5, r * 0.22), 2)}"/>`,
    };
  }
  const k = 1 + bezel;
  const outer = [[cx, cy - h * k], [cx + w * k, cy], [cx, cy + h * k], [cx - w * k, cy]];
  const inner = [[cx, cy - h], [cx + w, cy], [cx, cy + h], [cx - w, cy]];
  const t = 0.42, tb = [[cx, cy - h * t], [cx + w * t, cy], [cx, cy + h * t], [cx - w * t, cy]];
  const ring = `<path fill-rule="evenodd" d="${poly(outer)}${poly(inner)}"/>`;
  const facet = (a, b, c, d, fill, op) => `<path d="${poly([a, b, c, d])}" fill="${fill}" opacity="${op}"/>`;
  return {
    art: ring,
    stone: (p) => `<path d="${poly(inner)}" fill="url(#${p}-ruby)"/>` +
      facet(inner[0], inner[1], tb[1], tb[0], '#fff', 0.16) + facet(inner[3], inner[0], tb[0], tb[3], '#fff', 0.3) +
      facet(inner[1], inner[2], tb[2], tb[1], '#000', 0.28) + facet(inner[2], inner[3], tb[3], tb[2], '#000', 0.12) +
      `<path d="${poly(tb)}" fill="#B81E44" opacity="0.85"/>` +
      `<path d="${poly([[cx - w * 0.28, cy - h * 0.36], [cx - w * 0.12, cy - h * 0.58], [cx - w * 0.05, cy - h * 0.44], [cx - w * 0.2, cy - h * 0.24]])}" fill="#fff" opacity="0.75"/>`,
    flat: `<path d="${poly(inner)}"/>`,
    cut: `<path d="${poly(inner.map(([x, y]) => [cx + (x - cx) * 0.8, cy + (y - cy) * 0.8]))}" stroke-width="${fmt(Math.max(0.5, w * 0.2), 2)}"/>`,
  };
}

export function write(file, svg) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, svg.replace(/\n\s*/g, '') + '\n');
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/**
 * Emit gold + flat variants of an ornament.
 * spec: { dir, name, title, w, h, art (paths w/o fill), detail?(gold-only engraving),
 *         jewels?: [jewel()], bevel, grad?: [x1,y1,x2,y2], outline, extraGold?, extraFlat? }
 */
export function ornament(root, spec, variants) {
  variants = variants || ['gold', 'gold-flat', 'burgundy', 'ivory'];
  const { dir, name, title, w, h } = spec;
  const out = [];
  for (const v of variants) {
    const p = `dco-${name}-${v === 'gold' ? 'g' : v[0]}`;
    const jewels = (spec.jewels || []).map((j) => ({ art: j.art.replaceAll('@', p), stone: (q) => j.stone(q).replaceAll('@', p), flat: j.flat.replaceAll('@', p), cut: (j.cut || '').replaceAll('@', p) }));
    const art = spec.art.replaceAll('@', p) + jewels.map((j) => j.art).join('');
    let body, defs = '';
    if (v === 'gold') {
      const k = Math.min(w, h) * 0.5;
      const g = spec.grad || [w / 2 - k * 0.6, h / 2 - k, w / 2 + k * 0.6, h / 2 + k];
      defs = goldGradient(`${p}-m`, ...g) + embossFilter(`${p}-e`, spec.bevel ?? 1, spec.shadow !== false) +
        (jewels.length || spec.needsRuby ? rubyDefs(p) : '') + `<g id="${p}-a">${art}</g>` + (spec.defsGold ? spec.defsGold(p) : '');
      const ow = spec.outline ?? (spec.bevel ?? 1) * 0.7;
      body = (spec.underGold ? spec.underGold(p) : '') +
        `<g filter="url(#${p}-e)"><use href="#${p}-a" fill="${C.goldEdge}" stroke="${C.goldEdge}" stroke-width="${fmt(ow, 2)}" stroke-linejoin="round"/>` +
        `<use href="#${p}-a" fill="url(#${p}-m)"/>` +
        (spec.detail ? `<g fill="none" stroke="#6E4E1E" stroke-linecap="round" opacity="0.55">${spec.detail.replaceAll('@', p)}</g>` : '') + `</g>` +
        jewels.map((j) => j.stone(p)).join('') + (spec.overGold ? spec.overGold(p) : '');
    } else {
      const col = FLAT[v];
      defs = spec.defsFlat ? spec.defsFlat(p, col) : '';
      const cuts = jewels.map((j) => j.cut).join('');
      if (cuts) defs += `<mask id="${p}-k" maskUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#fff"/><g fill="none" stroke="#000" stroke-linejoin="round">${cuts}</g></mask>`;
      body = `<g fill="${col}"${cuts ? ` mask="url(#${p}-k)"` : ''}>${art}${jewels.map((j) => j.flat).join('')}</g>` + (spec.overFlat ? spec.overFlat(p, col) : '');
    }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="${p}-t">` +
      `<title id="${p}-t">${esc(title)}${v === 'gold' ? '' : ` (${v})`}</title>` + (defs ? `<defs>${defs}</defs>` : '') + body + `</svg>`;
    const file = `${root}/${dir}/${name}-${v}.svg`;
    write(file, svg);
    out.push({ file: `${dir}/${name}-${v}.svg`, variant: v, name, w, h, title });
  }
  return out;
}
