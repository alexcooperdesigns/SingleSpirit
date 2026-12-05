// Independent scan: inline on* handlers whose called identifiers are shadowed by element/form/document scope.
const { chromium } = require('playwright'); const path = require('path');
const file = process.argv[2];
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 } });
 const errs = []; p.on('pageerror', e => errs.push(e.message)); await p.route(/^https?:/, r => r.abort());
 await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(1000);
 const found = new Map();
 const scan = async (label) => { const r = await p.evaluate(() => {
   const out = []; const unsc = o => { const u = o && o[Symbol.unscopables]; return u ? u : {}; };
   for (const el of document.querySelectorAll('*')) for (const a of el.attributes) if (/^on/.test(a.name)) {
     const ids = [...a.value.matchAll(/(?<![.\w$])([A-Za-z_$][\w$]*)\s*\(/g)].map(m => m[1]);
     for (const id of new Set(ids)) { const scopes = [['element', el], ['form', el.form || null], ['document', document]];
       for (const [nm, o] of scopes) if (o && id in o && !unsc(o)[id]) { out.push({ id, scope: nm, tag: el.tagName, attr: a.name, global: typeof window[id] }); break; } } }
   return out; }); r.forEach(x => found.set(x.id + '@' + x.scope + '/' + x.tag, { ...x, view: label })); };
 for (const v of ['home','discover','dates','builder','beach','saved','trends']) { await p.evaluate(v => go(v), v); await p.waitForTimeout(300); await scan(v); }
 for (const d of ['regions','weekend','walks']) { await p.evaluate(d => { go('dates'); showDeck(d); }, d); await p.waitForTimeout(300); await scan('dates/' + d); }
 await p.evaluate(() => openPlace(DATA[0].id)); await p.waitForTimeout(300); await scan('place');
 console.log(JSON.stringify({ file, errors: errs, shadowed: [...found.values()] }, null, 1)); await b.close(); })();
