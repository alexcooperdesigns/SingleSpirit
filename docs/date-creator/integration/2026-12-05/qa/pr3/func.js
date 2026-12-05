const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const out = {};
 for (const f of ['base.html', 'head.html']) { const p = await b.newPage({ viewport: { width: 390, height: 844 } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message.slice(0, 100))); await p.route(/^https?:/, r => r.abort());
  await p.goto('file://' + path.resolve(f)); await p.waitForTimeout(1000); const r = {};
  r.data = await p.evaluate(() => { const h = s => { let x = 0; for (const c of s) x = (x * 31 + c.charCodeAt(0)) | 0; return x; };
    return { DATA: h(JSON.stringify(DATA)), pairList: h(JSON.stringify(pairList)), PACKS: h(JSON.stringify(PACKS)), stories: h(JSON.stringify(stories)), IMAGES: h(JSON.stringify(IMAGES)), CLIPS: h(JSON.stringify(CLIPS)), revs: h(JSON.stringify(revs)),
      n: DATA.length, pairs: Object.values(pairList).reduce((a, x) => a + x.length, 0), routes: PACKS.length, trends: stories.length,
      key: /dateCreatorSoCal\.v1/.test(document.documentElement.innerHTML), title: document.title, release: document.body.dataset.release }; });
  // Home search
  await p.evaluate(() => go('home')); await p.fill('form.home-search input', 'tacos'); await p.press('form.home-search input', 'Enter'); await p.waitForTimeout(600);
  r.search = await p.evaluate(() => ({ view, q: filters.query, url: location.href.split('/').pop(), firstHeading: (document.querySelector('main h1,main h2,h1,h2') || {}).textContent }));
  // Shuffle matches
  await p.goto('file://' + path.resolve(f)); await p.waitForTimeout(800); errs.push('--reload--');
  await p.evaluate(() => { go('dates'); showDeck('regions'); }); await p.waitForTimeout(300);
  const before = await p.evaluate(() => JSON.stringify(state.plan || state.builder || null));
  const btn = p.locator('button', { hasText: 'Shuffle matches' }).first(); r.shuffleBtn = await btn.count();
  if (r.shuffleBtn) { await btn.click(); await p.waitForTimeout(500); r.shuffle = await p.evaluate(() => ({ view })); }
  // Walks pagination scroll
  await p.evaluate(() => { go('dates'); showDeck('walks'); }); await p.waitForTimeout(300);
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); const y0 = await p.evaluate(() => scrollY);
  const nxt = p.locator('.pages button', { hasText: 'Next' }).first(); r.walkNext = await nxt.count();
  if (r.walkNext) { await nxt.click(); await p.waitForTimeout(400); r.walk = { y0, y1: await p.evaluate(() => scrollY), page: await p.evaluate(() => page) }; }
  r.footer = await p.evaluate(() => { go('home'); return (document.querySelector('.build') || {}).textContent || null; });
  r.errors = errs; out[f] = r; await p.close(); }
 console.log(JSON.stringify(out, null, 1)); await b.close(); })();
