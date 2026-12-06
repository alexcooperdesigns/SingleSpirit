#!/usr/bin/env node
// T20: damaged or wrong-type saved state must not break the app.
// Loads a deliberately damaged `dateCreatorSoCal.v1` state and requires every view to render its
// heading with no page errors, the valid saved date kept, and wrong-type fields repaired.
// Usage: node qa/resilience.cjs [index.html]
const path = require('path');
const { VIEWS, parseArgs, targetFile, contextOptions, VIEWPORTS, blockNetwork, seedScript, launchChromium, gotoView } = require('./lib.cjs');
const DAMAGED = {
  favorites: 'OC01', plan: [null, 'OC01', 5], trends: 'x', notes: null, ratings: ['bad'], region: 'LA',
  saved: [null, 7, { id: 'a1', title: 'Valid date', ids: ['OC01', 'LA02'] }, { id: 'b2' }],
};
(async () => {
  const file = targetFile(parseArgs(process.argv.slice(2)));
  const b = await launchChromium();
  const ctx = await b.newContext(contextOptions(VIEWPORTS['390x844']));
  await blockNetwork(ctx); await ctx.addInitScript(seedScript());
  await ctx.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('dateCreatorSoCal.v1', s); sessionStorage.setItem('seeded', '1'); } }, JSON.stringify(DAMAGED));
  const page = await ctx.newPage(); const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto('file://' + path.resolve(file));
  const views = {};
  for (const [v, re] of VIEWS) { const h = await gotoView(page, v, re); views[v] = { heading: h, ok: !!h && re.test(h) }; }
  const st = await page.evaluate(() => ({ favoritesIsArray: Array.isArray(state.favorites), plan: state.plan, savedTitles: (Array.isArray(state.saved) ? state.saved : []).map(s => s && s.title), ratingsIsObject: !!state.ratings && !Array.isArray(state.ratings) }));
  await b.close();
  const checks = {
    allViewsRender: Object.values(views).every(x => x.ok), noPageErrors: errors.length === 0,
    validSavedKept: st.savedTitles.includes('Valid date'), favoritesRepaired: st.favoritesIsArray,
    planCleaned: JSON.stringify(st.plan) === '["OC01"]', ratingsRepaired: st.ratingsIsObject,
  };
  const pass = Object.values(checks).every(Boolean);
  console.log(JSON.stringify({ check: 'damaged-state-resilience (T20)', file, pass, checks, views, errors: [...new Set(errors)], state: st }, null, 2));
  process.exit(pass ? 0 : 1);
})().catch(e => { console.error(e); process.exit(2); });
