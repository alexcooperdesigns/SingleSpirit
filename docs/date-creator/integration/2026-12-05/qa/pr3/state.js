const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const out = {};
 for (const f of ['base.html', 'head.html']) for (const fx of ['damaged_sleepy.json', 'legacy.json']) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); await ctx.route(/^https?:/, r => r.abort());
  const raw = fs.readFileSync(fx, 'utf8');
  await ctx.addInitScript(s => { if (!sessionStorage.getItem('s')) { localStorage.setItem('dateCreatorSoCal.v1', s); sessionStorage.setItem('s', 1); } }, raw);
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 80)));
  await p.goto('file://' + path.resolve(f)); await p.waitForTimeout(900); const views = {};
  for (const v of ['home','discover','dates','builder','beach','saved','trends']) { try { await p.evaluate(v => go(v), v); await p.waitForTimeout(150); views[v] = await p.evaluate(() => !!document.querySelector('#app h1,#app h2')); } catch (e) { views[v] = 'ERR'; } }
  const st = await p.evaluate(() => { let st = null; try { persist(); st = JSON.parse(localStorage.getItem('dateCreatorSoCal.v1')); } catch (e) { return 'ERR ' + e.message; }
    return { saved: (Array.isArray(st.saved)?st.saved:[]).map(s => s ? s.title + ':' + (Array.isArray(s.ids) ? s.ids.join('/') : String(s.ids)) : 'null'), region: st.region, mode: st.mode, fav: st.favorites, ratings: st.ratings, notes: Object.keys(st.notes || {}).length, plan: st.plan }; });
  out[f + ' ' + fx] = { errors: [...new Set(errs)], views: Object.values(views).every(x => x === true) ? 'all ok' : views, persisted: st }; await ctx.close(); }
 console.log(JSON.stringify(out, null, 1)); await b.close(); })();
