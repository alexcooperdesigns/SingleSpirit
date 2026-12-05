// Generate design/ornaments/index.html — specimen sheet for every asset.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ICONS, BRAND } from './icons.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(resolve(ROOT, 'tools/manifest.json'), 'utf8'));
const BG = { burgundy: '#6B0D24', ivory: '#F8F3E8', charcoal: '#2B2B2B', blush: '#E7C2C7' };
const byCat = {};
for (const m of manifest) (byCat[m.cat] ||= []).push(...m.files);

const icon = (n, size = 24, px = size) => readFileSync(resolve(ROOT, `icons/${size}/${n}.svg`), 'utf8').trim()
  .replace(/ role="img" aria-labelledby="[^"]+"/, ' aria-hidden="true" focusable="false"').replace(/<title[^>]*>.*?<\/title>/, '')
  .replace(/width="\d+" height="\d+"/, `width="${px}" height="${px}"`);

const img = (f, alt, style = '') => `<img src="${f}" alt="${alt}" loading="lazy" style="${style}">`;
const tile = (bg, inner, label) => `<figure class="tile" style="background:${BG[bg]}">${inner}${label ? `<figcaption>${label}</figcaption>` : ''}</figure>`;

function ornamentRows(cat, maxW) {
  const groups = {};
  for (const f of byCat[cat] || []) (groups[f.name] ||= []).push(f);
  return Object.entries(groups).map(([name, fs]) => {
    const get = (v) => fs.find((f) => f.variant === v);
    const g = get('gold'), w = Math.min(maxW, fs[0].w);
    const st = `width:${w}px;max-width:100%`;
    let row = '';
    if (g) row += (name.endsWith('-duo') ? ['ivory', 'blush'] : ['burgundy', 'ivory', 'charcoal']).map((bg) => tile(bg, img(g.file, g.title, st), `gold · ${bg}`)).join('');
    const flat = [['gold-flat', 'charcoal'], ['burgundy', 'ivory'], ['ivory', 'burgundy']].filter(([v]) => get(v));
    row += flat.map(([v, bg]) => tile(bg, img(get(v).file, get(v).title, st), `${v} · ${bg}`)).join('');
    for (const f of fs.filter((f) => !['gold', 'gold-flat', 'burgundy', 'ivory'].includes(f.variant)))
      row += ['burgundy', 'ivory', 'charcoal'].map((bg) => tile(bg, img(f.file, f.title, st), `${f.variant} · ${bg}`)).join('');
    return `<div class="asset"><h3>${fs[0].title}<code>${fs.length === 1 ? fs[0].file : `${cat}/${name}-*.svg`}</code></h3><div class="row">${row}</div></div>`;
  }).join('');
}

function section(id, title, note, body) {
  return `<section id="sec-${id}" class="sec"><header><h2>${title}</h2><p>${note}</p></header>${body}</section>`;
}

const iconGrid = (bg, col, size, px) => `<div class="icongrid" style="background:${BG[bg]};color:${col}">${Object.keys(ICONS).map((n) =>
  `<div class="ic">${icon(n, size, px)}<span>${n}</span></div>`).join('')}</div>`;

const badgeRow = (v, bg) => `<div class="badges" style="background:${BG[bg]}">${(byCat.badges || []).filter((f) => f.variant === v).map((f) => img(f.file, f.title, `height:${f.h}px`)).join('')}</div>`;

const brandStrip = `<div class="strip"><div class="strip-title">Brand elements<br>&amp; icon style</div>${BRAND.map((n) => `<div class="si">${icon(n, 48, 44)}<span>${ICONS[n].label.replace(' & ', ' &amp;<br>')}</span></div>`).join('')}</div>`;

const context = `
<div class="ctx">
  <div class="ctx-hero">
    <div class="wordmark"><img src="crest-parts/flourish-left-gold.svg" alt="" class="fl"><span>Date Creator</span><img src="crest-parts/flourish-right-gold.svg" alt="" class="fl"></div>
    <p class="tag">Curated dates · New experiences · Stronger connections</p>
    <img src="dividers/divider-heart-gold.svg" alt="" class="div">
  </div>
  <div class="ctx-row">
    <article class="card">
      <div class="card-in">
        <img src="badges/badge-your-date-idea-burgundy.svg" alt="Your date idea" class="badge">
        <h4>Sunset Picnic</h4>
        <p class="sub">A simple, romantic escape</p>
        <img src="dividers/divider-dot-heart-burgundy.svg" alt="" class="div-s">
        <ul class="meta"><li>${icon('clock')}<span>Sample time</span></li><li>${icon('map-pin')}<span>Sample area</span></li><li>${icon('parking')}<span>Parking: unknown</span></li></ul>
        <p class="note">Mock content for layout only — not a venue listing.</p>
      </div>
    </article>
    <div class="ctx-side">
      <img src="monogram/wax-seal-gold.svg" alt="DC wax seal" class="seal">
      <img src="dividers/divider-filigree-gold.svg" alt="" class="div-w">
      <div class="nav">${['home', 'explore', 'build', 'dates', 'saved', 'profile'].map((n, i) => `<span class="${i ? '' : 'on'}">${icon(n)}<small>${ICONS[n].label}</small></span>`).join('')}</div>
    </div>
  </div>
  ${brandStrip}
</div>`;

const overview = `
<section id="overview" class="sec ov">
  <div class="ov-top">
    <div class="ov-crest"><img src="crest-parts/crowned-heart-gold.svg" alt="Crowned heart" class="ov-heart"></div>
    <div class="ov-title"><p class="eyebrow">Date Creator · SoCal</p><h1>Ornate graphics library</h1><p>Hand-authored vector filigree, crest parts, monogram, seal, frames, patterns, badges and a brand line-icon set.</p>
      <img src="dividers/divider-heart-gold.svg" alt="" style="width:100%;max-width:440px"></div>
  </div>
  <div class="ov-grid">
    <figure>${img('app-icons/app-icon-crowned-heart.svg', 'App icon', 'width:150px')}<figcaption>App icon</figcaption></figure>
    <figure>${img('app-icons/app-icon-monogram.svg', 'Alternate app icon', 'width:150px')}<figcaption>Alternate icon</figcaption></figure>
    <figure>${img('monogram/wax-seal-burgundy.svg', 'Wax seal', 'width:150px')}<figcaption>Wax seal</figcaption></figure>
    <figure>${img('monogram/wax-seal-gold.svg', 'Gold wax seal', 'width:150px')}<figcaption>Gold seal</figcaption></figure>
    <figure class="ov-frame"><div class="mini-card">${img('badges/badge-curated-ivory.svg', 'Curated', 'height:30px')}<b>9-slice frame</b>${img('laurel/laurel-branches-gold.svg', '', 'width:120px')}</div></figure>
  </div>
  <div class="ov-divs">${['divider-filigree', 'divider-crown', 'divider-dot-heart'].map((d) => img(`dividers/${d}-gold.svg`, '', 'width:100%')).join('')}</div>
  <div class="ov-ivory">
    <div class="ov-icons">${Object.keys(ICONS).map((n) => icon(n, 24, 26)).join('')}</div>
    <div class="ov-badges">${['your-date-idea', 'curated', 'checked', 'new', 'this-weekend'].map((b) => img(`badges/badge-${b}-burgundy.svg`, b, 'height:32px')).join('')}</div>
    <div class="ov-flat">${img('corners/corner-filigree-burgundy.svg', '', 'width:90px')}${img('crest-parts/flourish-left-burgundy.svg', '', 'width:150px')}${img('monogram/monogram-dc-burgundy.svg', '', 'width:110px')}${img('crest-parts/flourish-right-burgundy.svg', '', 'width:150px')}${img('corners/corner-filigree-burgundy.svg', '', 'width:90px;transform:scaleX(-1)')}</div>
  </div>
</section>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Date Creator — ornate graphics specimen</title>
<style>
@font-face{font-family:"Cormorant Garamond";src:url(../mockups/fonts/CormorantGaramond-latin.woff2) format("woff2");font-weight:300 700;font-display:swap}
@font-face{font-family:"Cormorant Garamond";font-style:italic;src:url(../mockups/fonts/CormorantGaramond-Italic-latin.woff2) format("woff2");font-display:swap}
@font-face{font-family:"Great Vibes";src:url(../mockups/fonts/GreatVibes-latin.woff2) format("woff2");font-display:swap}
:root{--burgundy:#6B0D24;--gold:#D8B781;--ivory:#F8F3E8;--blush:#E7C2C7;--charcoal:#2B2B2B}
*{box-sizing:border-box}body{margin:0;background:var(--ivory) url(patterns/linen-ivory.svg);color:var(--charcoal);font:15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}
h1,h2,h3,h4{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;margin:0}
.sec{max-width:1240px;margin:0 auto;padding:28px 20px}
.sec>header{display:flex;align-items:baseline;gap:16px;border-bottom:1px solid #d8c6a4;margin-bottom:14px;padding-bottom:6px}
.sec>header h2{font-size:28px;color:var(--burgundy)}.sec>header p{margin:0;color:#5a4a3a;font-size:13px}
.asset{margin:0 0 18px}.asset h3{font-size:18px;margin-bottom:6px;display:flex;gap:10px;align-items:baseline}.asset code{font:12px ui-monospace,monospace;color:#8a6428}
.row{display:flex;flex-wrap:wrap;gap:8px}
.tile{margin:0;padding:14px;border-radius:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;flex:1 1 180px;min-height:90px}
.tile img{display:block}.tile figcaption{font:11px ui-monospace,monospace;color:#b9a27a}
.icongrid{display:grid;grid-template-columns:repeat(12,1fr);gap:6px;padding:16px;border-radius:10px;margin-bottom:10px}
.ic{display:flex;flex-direction:column;align-items:center;gap:4px}.ic span{font:10px ui-monospace,monospace;opacity:.7}
.badges{display:flex;flex-wrap:wrap;gap:10px;padding:16px;border-radius:10px;margin-bottom:10px}
.pat{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px}.pat div{height:220px;border-radius:10px;display:flex;align-items:flex-end;padding:10px;font:11px ui-monospace,monospace;color:#b9a27a}
/* context */
.ctx{background:var(--burgundy) url(patterns/damask-gold-on-burgundy.svg);border-radius:16px;padding:28px;color:var(--ivory)}
.ctx-hero{text-align:center}.wordmark{display:flex;align-items:center;justify-content:center;gap:4px}.wordmark span{font:64px/1 "Great Vibes","Snell Roundhand",cursive;color:var(--gold);padding:0 6px}
.fl{width:150px}.tag{letter-spacing:.24em;text-transform:uppercase;font-size:12px;color:#ead8b4;margin:6px 0}.div{width:360px;max-width:80%}
.ctx-row{display:flex;gap:28px;align-items:center;justify-content:center;margin:22px 0}
.card{width:340px;aspect-ratio:360/520;background:var(--ivory) url(corners/frame-card-gold.svg) center/100% 100% no-repeat;border-radius:14px;color:var(--charcoal);position:relative;box-shadow:0 14px 34px rgba(0,0,0,.35)}
.card-in{position:absolute;inset:44px 36px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px}
.card .badge{height:34px}.card h4{font-size:34px;color:var(--burgundy);margin-top:30px}.card .sub{margin:0;font:italic 18px "Cormorant Garamond",Georgia,serif;color:#5a3a3a}
.div-s{width:220px}.meta{list-style:none;padding:0;margin:8px 0;display:grid;gap:8px;color:var(--burgundy);text-align:left}.meta li{display:flex;gap:10px;align-items:center}.meta span{color:var(--charcoal)}
.note{font-size:11px;color:#7a6a5a;margin-top:auto}
.ctx-side{display:flex;flex-direction:column;align-items:center;gap:18px}.seal{width:200px}.div-w{width:420px}
.nav{display:flex;gap:6px;background:var(--ivory);border-radius:16px;padding:8px 10px;color:#7a5a5a}.nav span{display:flex;flex-direction:column;align-items:center;gap:2px;width:62px;padding:6px 0;border-radius:10px}.nav small{font-size:10px}.nav .on{color:var(--burgundy);background:#f1e2e2}
.strip{display:flex;align-items:center;gap:26px;background:#f6ebe9;border-radius:12px;padding:18px 26px;color:var(--burgundy)}
.strip-title{letter-spacing:.3em;text-transform:uppercase;font:13px/1.6 "Cormorant Garamond",Georgia,serif;border-right:1px solid #c9a9a9;padding-right:24px}
.si{display:flex;flex-direction:column;align-items:center;gap:6px;flex:1;text-align:center}.si span{font:17px/1.15 "Cormorant Garamond",Georgia,serif;color:var(--charcoal)}
/* overview */
.ov{background:radial-gradient(ellipse at 30% 20%,#8a1a36,#6B0D24 55%,#3e0613) ;border-radius:0 0 18px 18px;color:var(--ivory);padding:30px 34px 34px;position:relative}
.ov::before{content:"";position:absolute;inset:0;background:url(patterns/damask-gold-on-burgundy.svg);border-radius:inherit;pointer-events:none}
.ov>*{position:relative}
.ov-top{display:flex;gap:30px;align-items:center}.ov-crest{width:300px;flex:none;display:flex;flex-direction:column;align-items:center}
.ov-crown{width:108px;margin-bottom:-38px;position:relative;z-index:1}.ov-heart{width:300px}
.ov-title .eyebrow{letter-spacing:.32em;text-transform:uppercase;font-size:12px;color:#e9d5ae;margin:0}.ov-title h1{font-size:54px;color:var(--gold);line-height:1.05;margin:6px 0}.ov-title p{color:#f0e2cc;max-width:560px}
.ov-grid{display:flex;gap:18px;align-items:flex-end;margin:20px 0 6px}.ov-grid figure{margin:0;text-align:center}.ov-grid figcaption{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#e9d5ae;margin-top:6px}
.ov-frame{flex:1}.mini-card{height:200px;background:var(--ivory) border-box;border:56px solid transparent;border-image:url(corners/frame-9slice-gold.svg) 80 / 56px stretch;border-radius:0;padding:0 10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:var(--burgundy);font:600 24px "Cormorant Garamond",Georgia,serif}
.ov-divs{display:grid;grid-template-columns:1fr 1fr 1fr;gap:18px;align-items:center;margin:10px 0 16px}
.ov-ivory{background:var(--ivory) url(patterns/linen-ivory.svg);border-radius:14px;padding:16px 20px;color:var(--burgundy)}
.ov-icons{display:flex;justify-content:space-between}.ov-badges{display:flex;gap:10px;justify-content:center;margin:14px 0}
.ov-flat{display:flex;justify-content:center;align-items:center;gap:14px}
@media (max-width:760px){.ov-top,.ctx-row{flex-direction:column}.icongrid{grid-template-columns:repeat(6,1fr)}.strip{flex-wrap:wrap}}
</style></head><body>
${overview}
${section('dividers', 'Dividers', '600-unit wide; heart line, minimal dot–heart–dot, crown-centred, filigree with ruby.', ornamentRows('dividers', 560))}
${section('crest-parts', 'Crest parts', 'Crown, open heart frame (centre left empty for content/photos), jewels and wordmark flourishes.', ornamentRows('crest-parts', 300))}
${section('corners', 'Corners &amp; frames', 'Single corner (mirror via CSS), full card frame with cartouche, 9-slice frame for border-image.', ornamentRows('corners', 260))}
${section('monogram', 'Monogram &amp; seal', 'DC script monogram with crown and laurel; duo colourway for ivory; embossed wax seals.', ornamentRows('monogram', 240))}
${section('laurel', 'Laurel', 'Open wreath and branch pair.', ornamentRows('laurel', 300))}
${section('icons', 'Icons', 'currentColor line icons — 24 px grid at 1.75 stroke (top rows) and 48 px grid at 2.5 stroke (bottom).', iconGrid('ivory', '#6B0D24', 24, 24) + iconGrid('burgundy', '#D8B781', 24, 24) + iconGrid('charcoal', '#F8F3E8', 24, 24) + iconGrid('ivory', '#6B0D24', 48, 48))}
${section('patterns', 'Patterns', 'Seamless tiles: damask for burgundy surfaces (gold at 9%), linen paper for ivory.', `<div class="pat"><div style="background:#6B0D24 url(patterns/damask-gold-on-burgundy.svg)">damask-gold-on-burgundy.svg</div><div style="background:#2B2B2B url(patterns/damask-gold-on-burgundy.svg)">on charcoal</div><div style="background:url(patterns/linen-ivory.svg)">linen-ivory.svg</div></div>`)}
${section('badges', 'Badges', 'Cartouche labels; "Your date idea" is the primary recommendation label, with time-aware variants (not evening-only).', badgeRow('burgundy', 'ivory') + badgeRow('ivory', 'burgundy') + badgeRow('burgundy', 'charcoal'))}
${section('app-icons', 'App icons', '1024 × 1024. Rounded previews plus full-bleed square masters for store submission.', `<div class="row">${(byCat['app-icons'] || []).map((f) => tile('charcoal', img(f.file, f.title, 'width:220px'), f.file)).join('')}</div>`)}
${section('context', 'In context', 'Mock composition only (frame card, wordmark flourishes + divider, seal, nav and brand icon strip).', context)}
</body></html>`;
writeFileSync(resolve(ROOT, 'index.html'), html);
console.log('index.html written');
