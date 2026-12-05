// Renders every mockup in design/mockups to PNG (deviceScaleFactor 2) and
// builds design/screens/overview.png with all phone screens side by side.
// Usage (from repo root):  node design/tools/render.js
// Playwright must already be installed; this script never installs browsers.
const path = require('path');
const fs = require('fs');
let playwright;
try { playwright = require('playwright'); }
catch (e) { playwright = require(path.join(require('child_process').execSync('npm root -g').toString().trim(), 'playwright')); }

const ROOT = path.resolve(__dirname, '..');
const MOCK = path.join(ROOT, 'mockups');
const OUT = path.join(ROOT, 'screens');
fs.mkdirSync(OUT, { recursive: true });

// Phone screens, in product order. `full` also renders the whole scroll length.
const PHONES = [
  { file: '01-home', title: 'Home', full: true },
  { file: '02-explore', title: 'Explore', full: true },
  { file: '03-filter-sheet', title: 'Filters' },
  { file: '04-venue-detail', title: 'Venue detail', full: true },
  { file: '05-build-timeline', title: 'Build' },
  { file: '06-share-preview', title: 'Shared plan' },
  { file: '07-saved', title: 'Saved: upcoming' },
  { file: '07b-saved-empty', title: 'Saved: empty state' },
  { file: '08-onboarding', title: 'Onboarding' },
];

(async () => {
  const browser = await playwright.chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  // External network is not needed (fonts and crest are local); block it so
  // renders are deterministic and never imply real remote venue photos.
  await page.route(/^https?:/, r => r.abort());

  const settle = async () => { await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(150); };

  for (const s of PHONES) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('file://' + path.join(MOCK, s.file + '.html'));
    await settle();
    await page.screenshot({ path: path.join(OUT, s.file + '.png'), clip: { x: 0, y: 0, width: 390, height: 844 } });
    if (s.full) {
      await page.goto('file://' + path.join(MOCK, s.file + '.html') + '?full');
      await settle();
      const h = await page.evaluate(() => document.querySelector('.screen').getBoundingClientRect().height);
      await page.setViewportSize({ width: 390, height: Math.ceil(h) });
      await settle();
      await page.screenshot({ path: path.join(OUT, s.file + '-full.png'), fullPage: true });
    }
    console.log('rendered', s.file);
  }

  // Design-system sheet (wide)
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto('file://' + path.join(MOCK, '00-design-system.html'));
  await settle();
  await page.screenshot({ path: path.join(OUT, '00-design-system.png'), fullPage: true });
  console.log('rendered 00-design-system');

  // Overview: phones side by side in a light device frame, scaled to 0.5 (1x PNGs of 2x renders)
  const cards = PHONES.map(s => `
    <figure><div class="phone"><img src="file://${path.join(OUT, s.file + '.png')}" width="390" height="844" alt=""></div>
    <figcaption><b>${s.file.replace(/^(\d+b?)-.*/, '$1')}</b> ${s.title}</figcaption></figure>`).join('');
  const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="file://${path.join(MOCK, 'styles.css')}">
  <style>
    body{margin:0;background:linear-gradient(180deg,#F8F3E8,#F1E7D6);font-family:var(--f-ui)}
    header{display:flex;align-items:flex-end;justify-content:space-between;padding:56px 72px 8px}
    header .wordmark{font-size:64px}
    header p{color:var(--ink-2);font-size:20px;margin-top:6px}
    .grid{display:grid;grid-template-columns:repeat(5,430px);gap:56px 48px;padding:40px 72px 72px}
    figure{margin:0}
    .phone{width:430px;height:884px;border-radius:64px;padding:20px;background:#1d1416;box-shadow:0 0 0 2px #D8B781 inset,0 30px 60px -20px rgba(46,4,16,.45)}
    .phone img{display:block;width:390px;height:844px;border-radius:46px}
    figcaption{margin-top:18px;text-align:center;font-size:20px;color:var(--ink-2)}
    figcaption b{color:var(--burgundy);margin-right:6px}
  </style></head><body>
  <header><div><div class="wordmark">Date Creator</div><p>SoCal · v2 design mockups · Royal Romance Signature · app unchanged</p></div>
</header>
  <div class="grid">${cards}</div></body></html>`;
  const tmp = path.join(OUT, '.overview.html');
  fs.writeFileSync(tmp, html);
  const ov = await browser.newPage({ viewport: { width: 2 * 72 + 5 * 430 + 4 * 48, height: 1000 }, deviceScaleFactor: 1 });
  await ov.goto('file://' + tmp);
  await ov.evaluate(() => document.fonts.ready);
  await ov.waitForTimeout(200);
  await ov.screenshot({ path: path.join(OUT, 'overview.png'), fullPage: true });
  fs.unlinkSync(tmp);
  console.log('rendered overview');
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
