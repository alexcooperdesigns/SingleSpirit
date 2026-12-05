// Stage C smoke: node smoke.js <html> <label> <outdir>
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [html, label, out] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const res = { label, browser: b.version(), viewports: {} };
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const p = await ctx.newPage(); const errs = [], blocked = { n: 0 };
    p.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
    await p.route(/^https?:/, r => { blocked.n++; r.abort(); });
    await p.goto('file://' + path.resolve(html)); await p.waitForTimeout(1200);
    const vp = { errors: errs, views: {} };
    if (w === 390) vp.counts = await p.evaluate(() => {
      const ids = DATA.map(x => x.id), reg = {}; DATA.forEach(x => reg[x.region] = (reg[x.region] || 0) + 1);
      const idset = new Set(ids); const pr = {}; let pairs = 0, unresolved = [], sameRole = 0;
      Object.keys(pairList).forEach(k => { pr[k] = pairList[k].length; pairs += pr[k];
        pairList[k].forEach(([area, a, bb, u, v]) => { if (!idset.has(a)) unresolved.push(a); if (!idset.has(bb)) unresolved.push(bb); if (u === v) sameRole++; }); });
      const routeRefs = PACKS.flatMap(d => d.stops.map(s => s[0])).filter(i => !idset.has(i));
      const ies = DATA.find(x => x.id === 'IESN01');
      return { places: DATA.length, regions: reg, dupIds: ids.length - idset.size, pairs, pairsByRegion: pr, unresolvedPairRefs: unresolved,
        samePairRole: sameRole, routes: PACKS.length, unresolvedRouteRefs: routeRefs, trends: stories.length,
        visibleDefault: DATA.filter(visible).length, IESN01: ies ? JSON.stringify(ies) : null,
        storageKeyPresent: /dateCreatorSoCal\.v1/.test(document.documentElement.outerHTML) };
    });
    for (const v of ['home', 'discover', 'dates', 'builder', 'beach', 'saved', 'trends']) {
      await p.evaluate(v => go(v), v); await p.waitForTimeout(300);
      vp.views[v] = await p.evaluate(() => {
        const overflow = document.documentElement.scrollWidth - window.innerWidth;
        const small = [...document.querySelectorAll('button,a[href],input,select,[role=button]')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44); }).length;
        return { h: (document.querySelector('main h1,main h2,h1,h2') || {}).textContent?.trim().slice(0, 60), hOverflowPx: overflow, sub44: small };
      });
      await p.screenshot({ path: `${out}/${label}_${w}x${h}_${v}.png` });
    }
    // Home search submit (T41 on live wizardly-meitner branch)
    await p.evaluate(() => go('home')); await p.waitForTimeout(300);
    const nav = []; p.on('framenavigated', f => { if (f === p.mainFrame()) nav.push(f.url()); });
    const before = errs.length;
    try { await p.fill('form.home-search input', 'tacos'); await p.press('form.home-search input', 'Enter'); await p.waitForTimeout(800);
      vp.homeSearch = { url: p.url().replace(/^.*\//, ''), view: await p.evaluate(() => typeof view !== 'undefined' ? view : null), query: await p.evaluate(() => typeof filters !== 'undefined' ? filters.query : null), newErrors: errs.slice(before), navigations: nav.length };
    } catch (e) { vp.homeSearch = { error: String(e).slice(0, 200) }; }
    vp.blockedRequests = blocked.n; res.viewports[`${w}x${h}`] = vp; await ctx.close();
  }
  await b.close(); fs.writeFileSync(`${out}/${label}_smoke.json`, JSON.stringify(res, null, 1)); console.log(JSON.stringify(res, null, 1));
})();
