// Prints the facts the mockups use, read straight from the live app's
// embedded data (index.html), so reviewers can confirm nothing was invented.
// Usage (from repo root):  node design/tools/check-data.js
// Loads index.html in headless Chromium with all network blocked; read-only.
const path = require('path');
let playwright;
try { playwright = require('playwright'); }
catch (e) { playwright = require(path.join(require('child_process').execSync('npm root -g').toString().trim(), 'playwright')); }

const IDS = ['X020', 'OC14', 'X143', 'X142', 'X163', 'X119', 'OC01', 'OCB1', 'OC17', 'OC18', 'OC15', 'OC13'];
const PAIRS = ['OCP99', 'OCP113', 'OCP140', 'OCP4'];

(async () => {
  const browser = await playwright.chromium.launch();
  const page = await browser.newPage();
  await page.route(/^https?:/, r => r.abort());
  await page.goto('file://' + path.resolve(__dirname, '../../index.html'));
  const out = await page.evaluate(({ IDS, PAIRS }) => {
    const all = ['OC', 'LA', 'IE', 'SD'].flatMap(r => combos(r));
    const cnt = (f) => DATA.filter(f).length;
    return {
      totals: { places: DATA.length, pairs: all.length, withRating: DATA.filter(x => revs[x.id]).length, priceUnknown: cnt(x => x.band === 'Unknown') },
      regionCounts: Object.fromEntries(['OC', 'LA', 'IE', 'SD'].map(r => [r, cnt(x => x.region === r)])),
      ocCategoryCounts: Object.fromEntries(['Restaurants', 'Views', 'Parks', 'Culture'].map(c => [c, cnt(x => x.region === 'OC' && x.cat === c)])),
      ocRestaurantsPlusViews: cnt(x => x.region === 'OC' && (x.cat === 'Restaurants' || x.cat === 'Views')),
      venues: IDS.map(id => { const x = DATA.find(d => d.id === id); return { id, name: x.name, city: x.city, cat: x.cat, band: x.band, duration: x.duration, addr: x.addr || null, hours: x.hours || null, website: x.website || null, rating: revs[id] || null, photos: (IMAGES[id] || []).length }; }),
      pairs: PAIRS.map(id => { const d = all.find(p => p.id === id); return { id, title: d.title, ids: d.ids, timing: d.timing }; }),
    };
  }, { IDS, PAIRS });
  console.log(JSON.stringify(out, null, 2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
