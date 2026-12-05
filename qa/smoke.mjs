// T04 — browser smoke test (headless Chromium, network blocked).
// Every view is verified by its rendered heading at 5 widths, plus key journeys:
// Home search, Surprise me + Undo, save -> reload, export -> import, legacy and damaged saves.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { launch, openApp, goView, viewHeading, report, VIEWS, ROOT, STORE_KEY } from './lib.mjs';

const WIDTHS = [320, 375, 390, 430, 1440];
const fixture = n => JSON.parse(readFileSync(resolve(ROOT, 'qa/fixtures', n), 'utf8'));
const r = [];
const check = (name, pass, detail = '') => r.push({ name, pass: !!pass, detail });
const browser = await launch();

// 1. Every view, every width: correct heading, no horizontal overflow, no page errors.
for (const width of WIDTHS) {
  const { context, page, errors } = await openApp(browser, { width, height: width >= 1024 ? 900 : 844 });
  const bad = [];
  for (const [view, re] of Object.entries(VIEWS)) {
    await goView(page, view);
    const h = await viewHeading(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (!re.test(h)) bad.push(`${view}: heading "${h}"`);
    if (overflow > 1) bad.push(`${view}: overflows by ${overflow}px`);
  }
  check(`7 views render at ${width}px (heading + no overflow)`, bad.length === 0, bad.join('; '));
  check(`no page errors at ${width}px`, errors.length === 0, errors.join(' | '));
  await context.close();
}

// 1b. T06 release label and T07 copy: no stale R2 label, no internal tool names or zodiac glyphs in the rendered UI.
{
  const { context, page } = await openApp(browser);
  const label = await page.evaluate(() => ({ title: document.title, release: document.body.dataset.release, footer: document.querySelector('.footer')?.innerText || '' }));
  check('release label is Signature (no R2)', !/R2/.test(label.title + label.release) && /^signature-/.test(label.release) && label.footer.includes(label.release), JSON.stringify(label));
  const hits = [];
  for (const view of Object.keys(VIEWS)) {
    await goView(page, view);
    const html = await page.evaluate(() => document.body.innerText + ' ' + [...document.querySelectorAll('svg text')].map(t => t.textContent).join(' '));
    const m = html.match(/[\u2648-\u2653]|Notion|private workspace/g);
    if (m) hits.push(`${view}: ${[...new Set(m)].join(' ')}`);
  }
  await page.evaluate(() => openPlace(DATA.find(x => !(IMAGES[x.id] || []).length && x.cat !== 'Dispensaries').id));
  const dlg = await page.evaluate(() => document.querySelector('dialog')?.innerHTML || '');
  if (/[\u2648-\u2653]/.test(dlg)) hits.push('place dialog: zodiac glyph');
  // The category illustration (art) is the photo fallback; render it for one place per region.
  const artText = await page.evaluate(() => ['OC', 'LA', 'IE', 'SD'].map(k => art(DATA.find(x => x.region === k))).join(''));
  if (/[\u2648-\u2653]/.test(artText)) hits.push('place illustration: zodiac glyph');
  check('no zodiac glyphs, "Notion" or "private workspace" in rendered UI', hits.length === 0, hits.join('; '));
  await context.close();
}

// 2. Unknown hash falls back to Home.
{
  const { context, page } = await openApp(browser, { hash: 'nope' });
  check('unknown hash shows Home', VIEWS.home.test(await viewHeading(page)));
  await context.close();
}

// 3. Home search (T41): submitting a query opens Explore with the query applied, without a reload.
{
  const { context, page, errors } = await openApp(browser);
  const input = page.locator('form.home-search input[type=search]');
  await input.fill('tacos');
  await input.press('Enter');
  await page.waitForTimeout(400);
  const res = await page.evaluate(() => ({ view: location.hash.slice(1).split('?')[0], search: location.search, query: typeof filters !== 'undefined' ? filters.query : null }));
  check('Home search opens Explore with the query', res.view === 'discover' && res.query === 'tacos' && !/query=/.test(res.search), JSON.stringify(res));
  check('Home search raises no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// 4. Surprise me -> a 2-stop plan; Surprise me again -> a different plan; Undo -> the first plan back.
{
  const { context, page, errors } = await openApp(browser);
  await page.getByRole('button', { name: /Surprise me/i }).first().click();
  await page.waitForTimeout(200);
  const first = await page.evaluate(() => state.plan.slice());
  await page.evaluate(() => randomPlan(true));
  const second = await page.evaluate(() => state.plan.slice());
  await page.evaluate(() => undoPlan());
  const undone = await page.evaluate(() => state.plan.slice());
  check('Surprise me builds a 2-stop plan in Build', first.length === 2 && VIEWS.builder.test(await viewHeading(page)), first.join(','));
  check('a second Surprise gives a different plan', second.join() !== first.join(), `${first} -> ${second}`);
  check('Undo restores the previous plan', undone.join() === first.join(), undone.join(','));
  check('plan/undo raises no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// 5. Save -> reload -> still saved. 6. Export -> import into a fresh browser.
let backup = null;
{
  const { context, page, errors } = await openApp(browser);
  await page.evaluate(() => { ['OC01', 'OC03', 'OC04'].forEach(add); savePlan(); });
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => document.getElementById('app')?.children.length > 0);
  const saved = await page.evaluate(() => state.saved.map(s => s.ids.join(',')));
  check('saved date survives reload', saved.length === 1 && saved[0] === 'OC01,OC03,OC04', JSON.stringify(saved));
  await goView(page, 'saved');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.evaluate(() => exportBackup())]);
  backup = readFileSync(await dl.path(), 'utf8');
  check('export backup downloads JSON with the saved date', JSON.parse(backup).saved?.length === 1, dl.suggestedFilename());
  check('save/export raises no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}
{
  const { context, page, errors } = await openApp(browser);
  await goView(page, 'saved');
  await page.locator('input[type=file]').setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(backup || '{}') });
  await page.locator('#approve').click();
  await page.waitForTimeout(300);
  const saved = await page.evaluate(() => state.saved.map(s => s.ids.join(',')));
  const stored = await page.evaluate(k => JSON.parse(localStorage.getItem(k) || '{}').saved?.length, STORE_KEY);
  check('import backup restores the saved date', saved[0] === 'OC01,OC03,OC04' && stored === 1, JSON.stringify(saved));
  check('import raises no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// 7. Legacy save loads; unknown IDs dropped; old fields kept; every view still renders.
{
  const { context, page, errors } = await openApp(browser, { state: fixture('legacy-state.json') });
  const s = await page.evaluate(() => ({ saved: state.saved.map(x => [x.title, x.ids.join(',')]), plan: state.plan, region: state.region, notes: state.notes, ratings: state.ratings }));
  const bad = [];
  for (const [view, re] of Object.entries(VIEWS)) { await goView(page, view); if (!re.test(await viewHeading(page))) bad.push(view); }
  check('legacy save: saved dates kept, unknown IDs dropped', s.saved.length === 2 && s.saved[0][1] === 'OC01,OC03' && s.saved[1][1] === 'SD01,SD02' && s.saved[1][0] === 'Our date', JSON.stringify(s.saved));
  // An out-of-range rating is reset to 0 (unrated) by the app's bounded() helper. That is existing behaviour.
  check('legacy save: plan, region, notes kept; out-of-range rating reset', s.plan.join() === 'IE01,IE02' && s.region === 'SD' && s.notes.OC01 === 'Ask for the patio' && s.ratings.OC01 === 5 && s.ratings.LA01 === 0, JSON.stringify(s));
  check('legacy save: all 7 views render', bad.length === 0, bad.join(' '));
  check('legacy save: no page errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// 8. Damaged save (wrong types) must not break the app.
{
  let ok = false, detail = '';
  try {
    const { context, page, errors } = await openApp(browser, { state: fixture('damaged-state.json') });
    const bad = [];
    for (const [view, re] of Object.entries(VIEWS)) { await goView(page, view); if (!re.test(await viewHeading(page))) bad.push(view); }
    const s = await page.evaluate(() => ({ saved: state.saved.map(x => x.ids.join(',')), plan: state.plan, region: state.region, mode: state.mode }));
    ok = bad.length === 0 && errors.length === 0 && Array.isArray(s.plan) && s.region === 'OC' && s.mode === 'driving' && s.saved.includes('LA01');
    detail = JSON.stringify({ bad, errors, s });
    await context.close();
  } catch (e) { detail = e.message; }
  check('damaged save: app renders, repairs types, keeps valid dates', ok, detail);
}

await browser.close();
report('smoke', r);
