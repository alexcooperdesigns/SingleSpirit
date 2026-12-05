// Verifies the venue social-proof audit against the app catalog in index.html.
// Usage: node docs/date-creator/venue-audit/2026-12-05/verify_audit.js [path/to/index.html]
// Needs Playwright + Chromium (the app assembles its catalog at runtime). Exits 1 on any failure.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const here = __dirname;
const html = path.resolve(process.argv[2] || path.join(here, '../../../../index.html'));
const audit = JSON.parse(fs.readFileSync(path.join(here, 'venue_social_proof.json'), 'utf8'));
const csv = fs.readFileSync(path.join(here, 'venue_social_proof.csv'), 'utf8');
const results = []; const check = (name, ok, detail = '') => results.push({ name, ok: !!ok, detail });
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.route(/^https?:/, r => r.abort());           // offline: catalog only
  await p.goto('file://' + html); await p.waitForTimeout(1200);
  const app = await p.evaluate(() => DATA.map(x => ({ id: x.id, region: x.region, name: x.name })));
  await b.close();
  const appIds = new Set(app.map(x => x.id)), ids = audit.map(r => r.id), idSet = new Set(ids);
  check('app catalog has 547 places', app.length === 547, app.length);
  check('audit has 547 rows', audit.length === 547, audit.length);
  check('audit ids unique', idSet.size === ids.length);
  const missing = [...appIds].filter(i => !idSet.has(i)), extra = ids.filter(i => !appIds.has(i));
  check('every app id present in audit', missing.length === 0, missing.join(','));
  check('no audit id outside app', extra.length === 0, extra.join(','));
  const byId = Object.fromEntries(app.map(x => [x.id, x]));
  const mism = audit.filter(r => byId[r.id] && (byId[r.id].name !== r.name || byId[r.id].region !== r.region)).map(r => r.id);
  check('name and region match app for every id', mism.length === 0, mism.join(','));
  const reg = {}; audit.forEach(r => reg[r.region] = (reg[r.region] || 0) + 1);
  check('region counts OC219 LA86 IE107 SD135', reg.OC === 219 && reg.LA === 86 && reg.IE === 107 && reg.SD === 135, JSON.stringify(reg));
  check('csv has header + 547 rows', csv.trim().split('\n').length >= 548);
  const lv = {}; audit.forEach(r => lv[r.evidence_level] = (lv[r.evidence_level] || 0) + 1);
  check('evidence levels are known values', Object.keys(lv).every(k => ['review', 'press', 'fallback', 'none'].includes(k)), JSON.stringify(lv));
  const blob = JSON.stringify(audit) + csv;
  check('no Notion workspace URLs', !/notion\.(so|site)|app\.notion\.com/i.test(blob));
  check('no email addresses', !/[\w.+-]+@[\w-]+\.[\w.]+/.test(blob.replace(/https?:\/\/\S+/g, '')));
  const badUrl = audit.flatMap(r => ['best_back_link', 'second_link', 'in_app_rating_link', 'notion_research_link'].map(k => r[k]).filter(u => u && !/^https:\/\//.test(u)));
  check('all links are https', badUrl.length === 0, badUrl.slice(0, 5).join(' '));
  results.forEach(r => console.log(`${r.ok ? 'PASS' : 'FAIL'}  ${r.name}${r.detail !== '' ? '  [' + r.detail + ']' : ''}`));
  const failed = results.filter(r => !r.ok).length; console.log(`\n${results.length - failed}/${results.length} passed`); process.exit(failed ? 1 : 0);
})();
