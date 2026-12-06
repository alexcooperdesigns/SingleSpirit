#!/usr/bin/env node
'use strict';
// T03: assert the frozen Date Creator data baseline.
// Loads the HTML in headless Chromium (file://, all network aborted, empty localStorage) and reads the
// app's own runtime globals after its script has run (DATA after DATA.push(...places), PACKS after the
// D1 runtime edit, pairList, stories, visible(), storeKey).
//
// Usage: node qa/integrity.cjs [path=index.html] [--expect overrides.json] [--out qa/out/integrity.json]
// --expect: JSON object deep-merged over EXPECTED below. Use only for a deliberate, documented data change;
//           record the reason in the file's "_reason" field and in the release notes.
// Exit 0 when every check matches; 1 on any mismatch; 2 on load/usage errors.
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { parseArgs, targetFile, fileInfo, gitInfo, blockNetwork, launchChromium, playwrightVersion, OUT, ensureDir } = require('./lib.cjs');

const EXPECTED = {
  storageKey: 'dateCreatorSoCal.v1',
  places: { total: 547, OC: 219, LA: 86, IE: 107, SD: 135 },
  duplicatePlaceIds: 0,
  placesMissingName: 0,
  placesMissingCity: 0,
  placesMissingDesc: 0,
  placesUnknownCategory: 0,
  pairs: { total: 525, OC: 153, LA: 94, IE: 114, SD: 164 },
  pairUnresolvedEndpoints: 0,
  pairSelfPairs: 0,
  pairDuplicates: 0,
  pairCrossRegion: 0,
  // Pair rows are [area, idA, idB, roleA, roleB]; roleA/roleB are the app's activity labels
  // (Taste, Shows, Art, Coast, ...). The app's role() helper is unused at runtime.
  pairSameActivityRole: 0,
  pairWithDispensary: 0,
  // Informational baselines (frozen so any change is noticed, not a rule): both stops in food
  // categories (Restaurants / Mexican snacks) — currently OC Laguna X020 + X143 (Taste + Shows).
  pairBothFoodCategory: 1,
  pairSameCategory: 16,
  routes: { total: 118, weekend: 18, walks: 100 },
  routeUnresolvedStops: 0,
  routeDuplicateKeys: 0,
  routeEmpty: 0,
  routeWithDispensary: 0,
  routeMaxStops: 8,
  trends: 19,
  trendUnresolvedStops: 0,
  visibleDefault: 545,
  hiddenAdultOnly: 2,
};

function deepMerge(a, b) {
  const out = Array.isArray(a) ? a.slice() : { ...a };
  for (const [k, v] of Object.entries(b || {})) {
    if (k.startsWith('_')) continue;
    out[k] = v && typeof v === 'object' && !Array.isArray(v) && a[k] && typeof a[k] === 'object' ? deepMerge(a[k], v) : v;
  }
  return out;
}

function compare(expected, actual, prefix = '', diffs = []) {
  for (const [k, v] of Object.entries(expected)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object') compare(v, (actual || {})[k], key, diffs);
    else if (!actual || actual[k] !== v) diffs.push({ check: key, expected: v, actual: actual ? actual[k] : undefined });
  }
  return diffs;
}

(async () => {
  const args = parseArgs();
  const file = targetFile(args);
  let expected = EXPECTED, expectFile = null;
  if (args.expect) {
    expectFile = path.resolve(String(args.expect));
    expected = deepMerge(EXPECTED, JSON.parse(fs.readFileSync(expectFile, 'utf8')));
  }
  const source = fs.readFileSync(file, 'utf8');
  const browser = await launchChromium();
  const pageErrors = [];
  let actual;
  try {
    const context = await browser.newContext();
    await blockNetwork(context);
    const page = await context.newPage();
    page.on('pageerror', e => pageErrors.push(e.message));
    await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
    actual = await page.evaluate(() => {
      const need = ['DATA', 'pairList', 'PACKS', 'stories', 'get', 'visible', 'storeKey', 'CATS'];
      const missing = need.filter(n => { try { return eval('typeof ' + n) === 'undefined'; } catch (e) { return true; } });
      if (missing.length) return { error: 'App globals not found: ' + missing.join(', ') };
      const REG = ['OC', 'LA', 'IE', 'SD'];
      const count = (arr, f) => arr.filter(f).length;
      const places = { total: DATA.length };
      for (const r of REG) places[r] = count(DATA, x => x.region === r);
      const ids = DATA.map(x => x.id);
      const all = Object.entries(pairList).flatMap(([k, l]) => l.map(p => ({ k, area: p[0], a: p[1], b: p[2], u: p[3], v: p[4] })));
      const pairs = { total: all.length };
      for (const r of REG) pairs[r] = (pairList[r] || []).length;
      const food = c => c === 'Restaurants' || c === 'Mexican snacks';
      const resolved = all.filter(p => get(p.a) && get(p.b));
      const pkeys = all.map(p => [p.a, p.b].sort().join('|'));
      const stops = PACKS.flatMap(d => d.stops);
      const rkeys = PACKS.map(d => d.key);
      const storyIds = stories.flatMap(s => String(s[2]).split(' '));
      const examples = {
        pairSameActivityRole: all.filter(p => p.u === p.v).slice(0, 5),
        pairBothFoodCategory: resolved.filter(p => food(get(p.a).cat) && food(get(p.b).cat)).slice(0, 5),
        pairUnresolvedEndpoints: all.filter(p => !get(p.a) || !get(p.b)).slice(0, 5),
        routeUnresolvedStops: PACKS.filter(d => d.stops.some(s => !get(s[0]))).map(d => d.key).slice(0, 5),
        duplicatePlaceIds: ids.filter((x, i) => ids.indexOf(x) !== i).slice(0, 5),
      };
      return {
        storageKey: storeKey,
        places,
        duplicatePlaceIds: ids.length - new Set(ids).size,
        placesMissingName: count(DATA, x => !x.name),
        placesMissingCity: count(DATA, x => !x.city),
        placesMissingDesc: count(DATA, x => !x.desc),
        placesUnknownCategory: count(DATA, x => !CATS.includes(x.cat)),
        pairs,
        pairUnresolvedEndpoints: all.reduce((n, p) => n + (get(p.a) ? 0 : 1) + (get(p.b) ? 0 : 1), 0),
        pairSelfPairs: count(all, p => p.a === p.b),
        pairDuplicates: pkeys.length - new Set(pkeys).size,
        pairCrossRegion: count(resolved, p => get(p.a).region !== p.k || get(p.b).region !== p.k),
        pairSameActivityRole: count(all, p => p.u === p.v),
        pairWithDispensary: count(resolved, p => get(p.a).cat === 'Dispensaries' || get(p.b).cat === 'Dispensaries'),
        pairBothFoodCategory: count(resolved, p => food(get(p.a).cat) && food(get(p.b).cat)),
        pairSameCategory: count(resolved, p => get(p.a).cat === get(p.b).cat),
        routes: { total: PACKS.length, weekend: count(PACKS, d => d.key[0] === 'D'), walks: count(PACKS, d => d.key[0] === 'W') },
        routeUnresolvedStops: count(stops, s => !get(s[0])),
        routeDuplicateKeys: rkeys.length - new Set(rkeys).size,
        routeEmpty: count(PACKS, d => !d.stops.length),
        routeWithDispensary: count(stops, s => get(s[0]) && get(s[0]).cat === 'Dispensaries'),
        routeMaxStops: Math.max(...PACKS.map(d => d.stops.length)),
        trends: stories.length,
        trendUnresolvedStops: count(storyIds, k => !get(k)),
        visibleDefault: count(DATA, visible),
        hiddenAdultOnly: count(DATA, x => !visible(x)),
        _examples: examples,
      };
    });
  } catch (e) {
    console.error('Failed to load app:', e.message);
    await browser.close();
    process.exit(2);
  }
  await browser.close();

  const diffs = [];
  if (actual.error) diffs.push({ check: 'app-globals', expected: 'present', actual: actual.error });
  else compare(expected, actual, '', diffs);
  const keyInSource = source.includes(expected.storageKey);
  if (!keyInSource) diffs.push({ check: 'storageKeyInSource', expected: true, actual: false });
  if (pageErrors.length) diffs.push({ check: 'pageErrorsOnLoad', expected: 0, actual: pageErrors.length });

  const { _examples, ...counts } = actual || {};
  const summary = {
    check: 'integrity',
    file: fileInfo(file),
    git: gitInfo(),
    playwright: playwrightVersion(),
    expectOverrides: expectFile,
    method: 'headless Chromium runtime read of app globals; network aborted; empty localStorage',
    actual: counts,
    storageKeyInSource: keyInSource,
    pageErrors,
    mismatches: diffs,
    examples: diffs.length ? _examples : undefined,
    pass: diffs.length === 0,
  };
  const json = JSON.stringify(summary, null, 2);
  console.log(json);
  const out = args.out ? path.resolve(String(args.out)) : path.join(OUT, 'integrity.json');
  ensureDir(path.dirname(out));
  fs.writeFileSync(out, json);
  for (const d of diffs) console.error(`MISMATCH ${d.check}: expected ${JSON.stringify(d.expected)}, got ${JSON.stringify(d.actual)}`);
  process.exit(summary.pass ? 0 : 1);
})().catch(e => { console.error(e); process.exit(2); });
