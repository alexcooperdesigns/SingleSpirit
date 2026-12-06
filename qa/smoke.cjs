#!/usr/bin/env node
'use strict';
// T04: Playwright smoke test of the Date Creator single-file app (headless Chromium, file://, network aborted,
// seeded Math.random). These are emulated viewports, not real-device results.
//
// Usage: node qa/smoke.cjs [path=index.html] [--viewports 320x568,1440x900] [--out qa/out] [--no-screens]
// Output: <out>/smoke.json, <out>/screens/<viewport>-<view>.png, <out>/downloads/*.json
// Exit 0 when every non-known check passes; 1 on any new failure; 2 on setup errors.
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const L = require('./lib.cjs');

const STORE = 'dateCreatorSoCal.v1';
const FIXTURE = path.join(__dirname, 'fixtures', 'legacy-state.json');
const args = L.parseArgs();
const file = L.targetFile(args);
const url = pathToFileURL(file).href;
const OUT = path.resolve(String(args.out || L.OUT));
const SCREENS = L.ensureDir(path.join(OUT, 'screens'));
const DOWNLOADS = L.ensureDir(path.join(OUT, 'downloads'));
const vpNames = args.viewports ? String(args.viewports).split(',') : Object.keys(L.VIEWPORTS);

function assert(cond, msg) { if (!cond) throw new Error(msg); }
const readState = page => page.evaluate(k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return 'UNPARSEABLE'; } }, STORE);
const rawState = page => page.evaluate(k => localStorage.getItem(k), STORE);
const memPlan = page => page.evaluate(() => (typeof state === 'object' ? state.plan.slice() : null));

async function freshLoad(page, hash = '') {
  await page.goto(url + (hash ? '#' + hash : ''), { waitUntil: 'load' });
  await page.evaluate(k => localStorage.removeItem(k), STORE);
  await page.goto('about:blank');
  await page.goto(url + (hash ? '#' + hash : ''), { waitUntil: 'load' });
  await page.waitForSelector('#app h1, #app h2', { timeout: 5000 });
}

async function overflow(page) {
  return page.evaluate(() => {
    const de = document.documentElement;
    const px = Math.max(de.scrollWidth, document.body.scrollWidth) - de.clientWidth;
    let offenders = [];
    if (px > 0) {
      const w = de.clientWidth;
      offenders = [...document.querySelectorAll('body *')].filter(el => {
        const r = el.getBoundingClientRect();
        return r.width && r.right > w + 1;
      }).slice(0, 6).map(el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : '') + ` right=${Math.round(el.getBoundingClientRect().right)}`);
    }
    return { px, offenders };
  });
}

async function clickAddOnCard(page, index) {
  const btn = page.locator('#results .card .card-actions button.primary').nth(index);
  await btn.click({ timeout: 5000 });
}

async function buildPlan(page, n) {
  await freshLoad(page, 'discover');
  await page.waitForSelector('#results .card', { timeout: 5000 });
  for (let i = 0; i < n; i++) await clickAddOnCard(page, i);
  return memPlan(page);
}

async function checkRoute(page, n, vpName) {
  const plan = await buildPlan(page, n);
  assert(plan.length === n, `expected ${n} stops in plan, got ${plan.length}`);
  let capNote = null;
  if (n === 8) {
    await clickAddOnCard(page, 8);
    const after = await memPlan(page);
    assert(after.length === 8, `9th add should be refused (cap 8), plan has ${after.length}`);
    capNote = '9th add refused';
  }
  await L.gotoView(page, 'builder', /Build your date/);
  const info = await page.evaluate(ids => ({
    names: ids.map(id => get(id).name),
    rendered: [...document.querySelectorAll('#app .timeStop b[draggable]')].map(b => b.textContent.replace(/^\d+\s*·\s*/, '').trim()),
    hrefs: [...document.querySelectorAll('#app a[href*="maps.apple.com"]')].map(a => a.href),
  }), plan);
  assert(info.hrefs.length >= 1, 'no Apple Maps link in builder');
  assert(JSON.stringify(info.rendered) === JSON.stringify(info.names), `builder stop order ${JSON.stringify(info.rendered)} != plan ${JSON.stringify(info.names)}`);
  const u = new URL(info.hrefs[0]);
  const q = u.searchParams;
  assert(u.hostname === 'maps.apple.com', `host ${u.hostname}`);
  assert(u.pathname === '/directions', `path ${u.pathname}`);
  assert(!q.has('source'), `has source param: ${q.get('source')}`);
  assert(!q.has('saddr') && !q.has('daddr'), 'uses legacy saddr/daddr params');
  const dest = q.get('destination') || '';
  assert(dest.includes(info.names[n - 1]), `destination "${dest}" does not contain last stop "${info.names[n - 1]}"`);
  const wps = q.getAll('waypoint');
  assert(wps.length === n - 1, `expected ${n - 1} waypoints, got ${wps.length}`);
  wps.forEach((w, i) => assert(w.includes(info.names[i]), `waypoint ${i + 1} "${w}" does not contain stop ${i + 1} "${info.names[i]}"`));
  return { stops: n, plan, href: info.hrefs[0], waypoints: wps.length, mode: q.get('mode'), capNote };
}

const TESTS = {
  async 'home-search-tacos'(page) {
    await freshLoad(page);
    const input = page.locator('#app form[role="search"] input[type="search"], #app form.home-search input').first();
    await input.fill('tacos', { timeout: 5000 });
    const nav = page.waitForEvent('load', { timeout: 3000 }).catch(() => null);
    await input.press('Enter');
    await Promise.race([nav, page.waitForFunction(() => location.hash === '#discover', null, { timeout: 3000 }).catch(() => null)]);
    await page.waitForTimeout(300);
    const r = await page.evaluate(() => ({
      href: location.href.replace(/^.*\//, ''),
      hash: location.hash,
      heading: (document.querySelector('#app h1, #app h2') || {}).textContent || null,
      query: typeof filters === 'object' ? filters.query : null,
      box: (document.querySelector('#app .searchbox input[type="search"]') || {}).value ?? null,
    }));
    assert(r.hash === '#discover', `expected #discover, landed on ${r.href}`);
    assert(r.query === 'tacos' && r.box === 'tacos', `query not applied (filters.query=${r.query}, box=${r.box})`);
    return r;
  },

  async 'plan-generate-undo'(page) {
    await freshLoad(page);
    const surprise = () => page.locator('#app button', { hasText: 'Surprise me' }).first().click({ timeout: 5000 });
    await surprise();
    await page.waitForFunction(() => location.hash === '#builder', null, { timeout: 5000 });
    const a = await memPlan(page);
    assert(a.length >= 2, `generated plan should have 2+ stops, got ${a.length}`);
    assert(JSON.stringify((await readState(page)).plan) === JSON.stringify(a), 'generated plan not persisted');
    assert(await page.locator('#app button', { hasText: 'Undo' }).count() === 1, 'Undo not offered after generation');
    await L.gotoView(page, 'home', /Make time/);
    await surprise();
    await page.waitForFunction(p => JSON.stringify(state.plan) !== p, JSON.stringify(a), { timeout: 5000 });
    const b = await memPlan(page);
    assert(b.length >= 2 && b.join() !== a.join(), `second plan should differ: ${a} vs ${b}`);
    await page.locator('#app button', { hasText: 'Undo' }).first().click({ timeout: 5000 });
    await page.waitForFunction(p => JSON.stringify(state.plan) === p, JSON.stringify(a), { timeout: 3000 }).catch(() => {});
    const c = await memPlan(page);
    assert(c.join() === a.join(), `undo should restore ${a}, got ${c}`);
    assert(JSON.stringify((await readState(page)).plan) === JSON.stringify(a), 'undone plan not persisted');
    assert(await page.locator('#app button', { hasText: 'Undo' }).count() === 0, 'Undo button still shown after undo');
    return { first: a, second: b, afterUndo: c };
  },

  // Every other plan generator reachable from the UI, one click each.
  async 'plan-entry-points'(page) {
    const steps = [
      ['dates', null, 'Build date'],
      ['dates', 'Weekends', 'Use this date'],
      ['dates', 'Weekends', '✧ Shuffle'],
      ['dates', 'OC walks', 'Use this date'],
      ['beach', null, 'Make a beach date'],
      ['trends', null, 'Build this date'],
      ['discover', null, 'Pair it'],
      ['builder', null, '✧ Random region'],
      ['builder', null, 'Shuffle '],
    ];
    const done = [];
    await freshLoad(page);
    for (const [view, chip, label] of steps) {
      await L.gotoView(page, view);
      if (chip) await page.locator('#app button.chip', { hasText: chip }).first().click({ timeout: 5000 });
      const before = JSON.stringify(await memPlan(page));
      const btn = page.locator('#app button', { hasText: label }).first();
      if (!(await btn.count())) { done.push({ view, chip, label, ok: false, error: 'button not found' }); continue; }
      await btn.click({ timeout: 5000 });
      const ok = await page.waitForFunction(b => location.hash === '#builder' && state.plan.length > 0 && JSON.stringify(state.plan) !== b, before, { timeout: 4000 }).then(() => true, () => false);
      done.push({ view, chip, label, ok, stops: (await memPlan(page)).length });
    }
    const bad = done.filter(d => !d.ok);
    assert(!bad.length, 'generators failed: ' + bad.map(d => `${d.view}${d.chip ? '/' + d.chip : ''} "${d.label}"${d.error ? ' (' + d.error + ')' : ''}`).join(', '));
    return done;
  },

  async 'pairs-shuffle-matches'(page) {
    await freshLoad(page, 'dates');
    const before = JSON.stringify(await memPlan(page));
    await page.locator('#app button', { hasText: 'Shuffle matches' }).first().click({ timeout: 5000 });
    const ok = await page.waitForFunction(b => location.hash === '#builder' && state.plan.length === 2 && JSON.stringify(state.plan) !== b, before, { timeout: 3000 }).then(() => true, () => false);
    assert(ok, 'Shuffle matches did not produce a 2-stop plan (see page errors)');
    return { plan: await memPlan(page) };
  },

  'route-1-stop': page => checkRoute(page, 1),
  'route-2-stops': page => checkRoute(page, 2),
  'route-3-stops': page => checkRoute(page, 3),
  'route-8-stops': page => checkRoute(page, 8),

  async 'save-reload'(page) {
    const plan = await buildPlan(page, 3);
    await L.gotoView(page, 'builder', /Build your date/);
    await page.locator('#draftTitle').fill('QA smoke date');
    await page.locator('#app button', { hasText: 'Save date' }).first().click({ timeout: 5000 });
    await page.waitForFunction(() => location.hash === '#saved', null, { timeout: 5000 });
    await page.reload({ waitUntil: 'load' });
    await L.gotoView(page, 'saved', /Saved dates/);
    const titles = await page.locator('#app .saved article h3').allTextContents();
    const st = await readState(page);
    assert(titles.includes('QA smoke date'), `saved title not rendered after reload: ${JSON.stringify(titles)}`);
    assert(st && st.saved.length === 1 && JSON.stringify(st.saved[0].ids) === JSON.stringify(plan), 'saved date not persisted with the same stops');
    return { titles, ids: st.saved[0].ids };
  },

  async 'export-import'(page, vpName) {
    const plan = await buildPlan(page, 2);
    await L.gotoView(page, 'builder', /Build your date/);
    await page.locator('#draftTitle').fill('QA backup date');
    await page.locator('#app button', { hasText: 'Save date' }).first().click({ timeout: 5000 });
    await page.waitForFunction(() => location.hash === '#saved', null, { timeout: 5000 });
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 5000 }), page.locator('#app button', { hasText: 'Export backup' }).click()]);
    const target = path.join(DOWNLOADS, `backup-${vpName}.json`);
    await dl.saveAs(target);
    const backup = JSON.parse(fs.readFileSync(target, 'utf8'));
    assert(backup.saved.length === 1 && backup.saved[0].title === 'QA backup date', 'exported backup missing saved date');
    // Wipe browser state, then import the file through the real file input + confirm dialog.
    await freshLoad(page, 'saved');
    assert((await page.locator('#app .saved article').count()) === 0, 'state not cleared before import');
    await page.locator('#app input[type="file"]').setInputFiles(target);
    await page.locator('#approve').click({ timeout: 5000 });
    await page.waitForFunction(() => document.querySelectorAll('#app .saved article').length > 0, null, { timeout: 5000 });
    const st = await readState(page);
    assert(st.saved.length === 1 && st.saved[0].title === 'QA backup date', 'import did not restore saved date');
    assert(JSON.stringify(st.saved[0].ids) === JSON.stringify(plan), 'imported stops differ');
    return { file: path.relative(L.ROOT, target), savedTitle: st.saved[0].title, ids: st.saved[0].ids };
  },

  async 'legacy-fixture'(page) {
    const fixture = fs.readFileSync(FIXTURE, 'utf8');
    const raw = JSON.stringify(JSON.parse(fixture));
    await page.goto(url, { waitUntil: 'load' });
    await page.evaluate(([k, v]) => localStorage.setItem(k, v), [STORE, raw]);
    await page.goto('about:blank');
    await page.goto(url + '#saved', { waitUntil: 'load' });
    await L.gotoView(page, 'saved', /Saved dates/);
    const exp = JSON.parse(fixture);
    const titles = await page.locator('#app .saved article h3').allTextContents();
    assert(JSON.stringify(titles) === JSON.stringify(exp.saved.map(s => s.title)), `saved titles ${JSON.stringify(titles)}`);
    const favCards = await page.locator('#app .grid .card h3').allTextContents();
    const favExpected = await page.evaluate(f => DATA.filter(x => f.includes(x.id) && visible(x)).map(x => x.name), exp.favorites);
    assert(JSON.stringify(favCards) === JSON.stringify(favExpected), `favorites ${JSON.stringify(favCards)} != ${JSON.stringify(favExpected)}`);
    await L.gotoView(page, 'builder', /Build your date/);
    const draft = await page.evaluate(() => ({ title: document.getElementById('draftTitle')?.value, stops: document.querySelectorAll('#app .timeStop').length }));
    assert(draft.title === exp.draftTitle && draft.stops === exp.plan.length, `draft ${JSON.stringify(draft)}`);
    for (const [v, re] of L.VIEWS) await L.gotoView(page, v, re);
    const after = await rawState(page);
    assert(after === raw, 'stored state changed just by loading/viewing (silent migration)');
    return { savedTitles: titles, favorites: favCards, draft, storageUnchanged: true };
  },
};

(async () => {
  const browser = await L.launchChromium();
  const report = {
    check: 'smoke', file: L.fileInfo(file), git: L.gitInfo(), playwright: L.playwrightVersion(),
    browser: `chromium ${browser.version()}`, node: process.version,
    method: 'headless Chromium, emulated viewports (isMobile+hasTouch below 800px), file://, external network aborted, Math.random seeded (mulberry32 20261205), reducedMotion=reduce',
    viewports: [],
  };
  const failures = [], known = [], knownPassing = [];
  for (const name of vpNames) {
    const vp = L.VIEWPORTS[name];
    if (!vp) { console.error(`Unknown viewport ${name}`); process.exit(2); }
    const ctx = await browser.newContext(L.contextOptions(vp));
    await ctx.addInitScript(L.seedScript());
    const blocked = [];
    await L.blockNetwork(ctx, blocked);
    const page = await ctx.newPage();
    page.setDefaultTimeout(8000);
    let current = 'load';
    const pageErrors = [], consoleErrors = [];
    let blockedConsole = 0;
    page.on('pageerror', e => {
      const k = L.KNOWN_PAGE_ERRORS.find(x => x.re.test(e.message));
      pageErrors.push({ test: current, message: e.message, known: k ? k.id : null });
    });
    page.on('console', m => {
      if (m.type() !== 'error') return;
      if (L.classifyConsole(m) === 'blocked-network') blockedConsole++;
      else consoleErrors.push({ test: current, text: m.text().slice(0, 300) });
    });
    const vr = { viewport: name, ...vp, views: [], tests: [] };

    // 1) All seven views, verified by rendered heading, plus horizontal overflow and a screenshot.
    current = 'views';
    await freshLoad(page);
    for (const [view, re] of L.VIEWS) {
      const r = { view, expected: String(re) };
      try {
        r.heading = await L.gotoView(page, view, re);
        r.headingOk = !!r.heading && re.test(r.heading);
        const o = await overflow(page);
        r.overflowPx = o.px;
        if (o.offenders.length) r.overflowOffenders = o.offenders;
        if (!args['no-screens']) {
          const shot = path.join(SCREENS, `${name}-${view}.png`);
          await page.screenshot({ path: shot });
          r.screenshot = path.relative(L.ROOT, shot);
        }
      } catch (e) { r.error = e.message.split('\n')[0]; }
      r.pass = !!r.headingOk && r.overflowPx === 0 && !r.error;
      vr.views.push(r);
      if (!r.pass) failures.push(`${name} view ${view}: ${r.error || (!r.headingOk ? `heading "${r.heading}"` : `overflow ${r.overflowPx}px`)}`);
    }

    // 2) Interaction checks.
    for (const [tname, fn] of Object.entries(TESTS)) {
      current = tname;
      const t0 = Date.now();
      const r = { test: tname };
      try { r.details = await fn(page, name); r.pass = true; }
      catch (e) { r.pass = false; r.error = e.message.split('\n')[0]; }
      // Overflow check after the interaction (e.g. the builder with 8 stops).
      try { const o = await overflow(page); r.overflowPx = o.px; if (o.px > 0) { r.pass = false; r.error = (r.error ? r.error + '; ' : '') + `horizontal overflow ${o.px}px`; r.overflowOffenders = o.offenders; } } catch (e) {}
      r.ms = Date.now() - t0;
      if (L.KNOWN[tname]) {
        r.knownFailure = L.KNOWN[tname];
        if (r.pass) knownPassing.push(`${tname} (${L.KNOWN[tname]}) now passes at ${name}`);
        else known.push(`${name} ${tname} (${L.KNOWN[tname]}): ${r.error}`);
      } else if (!r.pass) failures.push(`${name} ${tname}: ${r.error}`);
      vr.tests.push(r);
    }

    vr.pageErrors = pageErrors;
    vr.consoleErrors = consoleErrors;
    vr.blockedRequests = blocked.length;
    vr.blockedResourceConsoleErrors = blockedConsole;
    for (const e of pageErrors) if (!e.known) failures.push(`${name} page error during ${e.test}: ${e.message}`);
    for (const e of consoleErrors) failures.push(`${name} console error during ${e.test}: ${e.text}`);
    report.viewports.push(vr);
    await ctx.close();
    const vf = vr.views.filter(v => !v.pass).length, tf = vr.tests.filter(t => !t.pass).length;
    console.error(`[smoke] ${name}: views ${vr.views.length - vf}/${vr.views.length} ok, tests ${vr.tests.length - tf}/${vr.tests.length} ok, pageErrors ${pageErrors.length}, consoleErrors ${consoleErrors.length}`);
  }
  await browser.close();
  report.summary = { pass: failures.length === 0, failures, knownFailures: known, knownNowPassing: knownPassing };
  const out = path.join(L.ensureDir(OUT), 'smoke.json');
  fs.writeFileSync(out, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report.summary, null, 2));
  console.error(`[smoke] report: ${path.relative(process.cwd(), out)}`);
  process.exit(failures.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
