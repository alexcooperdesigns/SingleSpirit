// T03 — catalog integrity. Reads the app's own data in a real browser (network blocked) and checks:
// 547 unique places by region, 525 pairs with resolvable endpoints, 118 routes, 19 curated ideas,
// storage key, and that the stable ID sets are identical to the frozen baseline.
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { launch, openApp, report, ROOT, APP, STORE_KEY } from './lib.mjs';

const EXPECT = { places: 547, regions: { OC: 219, LA: 86, IE: 107, SD: 135 }, pairs: { OC: 153, LA: 94, IE: 114, SD: 164 }, routes: 118, ideas: 19 };

async function snapshot(browser, file) {
  const { context, page, errors } = await openApp(browser, { file });
  const s = await page.evaluate(() => {
    const ids = DATA.map(x => x.id);
    const byRegion = {}; for (const x of DATA) byRegion[x.region] = (byRegion[x.region] || 0) + 1;
    const missing = DATA.filter(x => !['id', 'name', 'city', 'region', 'cat', 'desc'].every(k => String(x[k] ?? '').trim())).map(x => x.id);
    const pairs = Object.fromEntries(Object.entries(pairList).map(([k, v]) => [k, v.length]));
    const badEndpoints = [], sameStop = [], sameRole = [], pairKeys = [];
    for (const [k, list] of Object.entries(pairList)) list.forEach(([area, a, b, u, v], i) => {
      if (!get(a) || !get(b)) badEndpoints.push(`${k}P${i}`);
      if (a === b) sameStop.push(`${k}P${i}`);
      if (u === v) sameRole.push(`${k}P${i}`);
      pairKeys.push(`${k}:${a}+${b}`);
    });
    const routeKeys = PACKS.map(p => p.key);
    const badRoutes = PACKS.filter(p => !p.stops?.length || p.stops.some(([id]) => !get(id))).map(p => p.key);
    const badIdeas = stories.map((s, i) => [i, String(s[2] || '').split(/\s+/).filter(Boolean)]).filter(([, ids]) => !ids.length || ids.some(id => !get(id))).map(([i]) => i);
    return { ids, byRegion, missing, pairs, badEndpoints, sameStop, sameRole, pairKeys, routeKeys, badRoutes, ideas: stories.length, badIdeas, storeKey };
  });
  await context.close();
  return { ...s, errors };
}

const sha = a => createHash('sha256').update([...a].sort().join('\n')).digest('hex').slice(0, 16);
const browser = await launch();
let cur;
try { cur = await snapshot(browser, APP); } catch (e) { await browser.close(); report('integrity', [{ name: 'app renders', pass: false, detail: e.message }]); process.exit(1); }
const base = await snapshot(browser, resolve(ROOT, 'qa/baseline/index.baseline.html'));
await browser.close();

const dup = cur.ids.filter((x, i, a) => a.indexOf(x) !== i);
const total = o => Object.values(o).reduce((a, b) => a + b, 0);
const r = [];
const check = (name, pass, detail = '') => r.push({ name, pass: !!pass, detail });
check('places = 547', cur.ids.length === EXPECT.places, String(cur.ids.length));
check('no duplicate place IDs', dup.length === 0, dup.join(' '));
check('places by region OC219/LA86/IE107/SD135', JSON.stringify(cur.byRegion) === JSON.stringify(EXPECT.regions), JSON.stringify(cur.byRegion));
check('name/city/region/cat/desc present', cur.missing.length === 0, cur.missing.slice(0, 10).join(' '));
check('pairs = 525 (153/94/114/164)', JSON.stringify(cur.pairs) === JSON.stringify(EXPECT.pairs) && total(cur.pairs) === 525, JSON.stringify(cur.pairs));
check('every pair endpoint resolves', cur.badEndpoints.length === 0, cur.badEndpoints.join(' '));
check('no pair uses the same stop twice', cur.sameStop.length === 0, cur.sameStop.join(' '));
check('every pair has two different activity roles', cur.sameRole.length === 0, `${cur.sameRole.length} same-role: ${cur.sameRole.slice(0, 10).join(' ')}`);
check('routes = 118, every stop resolves', cur.routeKeys.length === EXPECT.routes && cur.badRoutes.length === 0, `${cur.routeKeys.length} routes; bad: ${cur.badRoutes.join(' ')}`);
check('curated ideas = 19, every stop resolves', cur.ideas === EXPECT.ideas && cur.badIdeas.length === 0, `${cur.ideas}; bad: ${cur.badIdeas.join(' ')}`);
check(`storage key = ${STORE_KEY}`, cur.storeKey === STORE_KEY, cur.storeKey);
check('place ID set identical to baseline', sha(cur.ids) === sha(base.ids), `${sha(cur.ids)} vs ${sha(base.ids)}`);
check('pair endpoint set identical to baseline', sha(cur.pairKeys) === sha(base.pairKeys), `${sha(cur.pairKeys)} vs ${sha(base.pairKeys)}`);
check('route key set identical to baseline', sha(cur.routeKeys) === sha(base.routeKeys), `${sha(cur.routeKeys)} vs ${sha(base.routeKeys)}`);
check('no page errors while loading', cur.errors.length === 0, cur.errors.join(' | '));
report('integrity', r);
