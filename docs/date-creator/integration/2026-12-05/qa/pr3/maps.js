const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const out = {};
 for (const f of ['base.html','head.html']) { const p = await b.newPage({ viewport: { width: 390, height: 844 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.route(/^https?:/, r => r.abort()); await p.goto('file://' + path.resolve(f)); await p.waitForTimeout(900); const res = [];
  for (const n of [1, 2, 3, 8]) for (const mode of n === 3 ? ['driving','walking','transit'] : ['driving']) {
   const r = await p.evaluate(([n, mode]) => { const ids = DATA.filter(x => x.region === 'OC' && x.cat !== 'Dispensaries').slice(0, n).map(x => x.id);
     state.plan = ids.slice(); state.mode = mode; state.draftTitle = 'QA ' + n + mode; savePlan(); const s = state.saved[0]; go('saved');
     const hrefs = [...document.querySelectorAll('#app a[href*="maps.apple.com"]')].map(a => a.href);
     let share = null; try { share = planText(s.ids, s.title, s.mode, s.timing); } catch (e) { share = 'ERR ' + e.message; }
     return { names: ids.map(i => get(i).name), savedHref: hrefs[0] || null, share }; }, [n, mode]);
   const chk = href => { if (!href) return 'missing'; const u = new URL(href), q = u.searchParams, w = q.getAll('waypoint'); const pr = [];
     if (u.host !== 'maps.apple.com' || u.pathname !== '/directions') pr.push('path'); if (q.has('source') || q.has('saddr')) pr.push('source');
     if (!(q.get('destination') || '').includes(r.names[n - 1])) pr.push('dest'); if (w.length !== n - 1) pr.push('wp#' + w.length);
     r.names.slice(0, -1).forEach((s, i) => { if (!(w[i] || '').includes(s)) pr.push('wp' + (i + 1)); }); if (q.get('mode') !== mode) pr.push('mode=' + q.get('mode')); return pr.join(',') || 'ok'; };
   const shareUrl = (String(r.share).match(/https:\/\/maps\.apple\.com\/[^\s]+/) || [])[0];
   res.push(`${n}/${mode}: saved=${chk(r.savedHref)} share=${shareUrl ? chk(shareUrl) : 'no-maps-url'}`); }
  out[f] = { res, errs }; await p.close(); }
 console.log(JSON.stringify(out, null, 1)); await b.close(); })();
