// T28a — Apple Maps hand-off. For 1, 2, 3 and 8 stops, in Build, in Saved and in the share text:
// URL is maps.apple.com/directions, has NO source (Maps starts from the device location),
// destination = last stop, every earlier stop is a waypoint in order, travel mode is kept.
// This tests URLs only. It does not prove real-device routing.
import { launch, openApp, goView, report } from './lib.mjs';

const r = [];
const check = (name, pass, detail = '') => r.push({ name, pass: !!pass, detail });
const browser = await launch();
const { context, page, errors } = await openApp(browser);
const ids = await page.evaluate(() => DATA.filter(x => x.region === 'OC' && x.cat !== 'Dispensaries').slice(0, 8).map(x => x.id));

function verify(url, stops, mode) {
  const u = new URL(url);
  const wp = u.searchParams.getAll('waypoint');
  const problems = [];
  if (u.host !== 'maps.apple.com' || u.pathname !== '/directions') problems.push('not maps.apple.com/directions');
  if (u.searchParams.has('source') || u.searchParams.has('saddr')) problems.push('has a source');
  const last = stops[stops.length - 1];
  if (!u.searchParams.get('destination')?.includes(last.name)) problems.push('destination is not the last stop');
  if (wp.length !== stops.length - 1) problems.push(`${wp.length} waypoints for ${stops.length} stops`);
  stops.slice(0, -1).forEach((s, i) => { if (!wp[i]?.includes(s.name)) problems.push(`waypoint ${i + 1} is not ${s.name}`); });
  if (u.searchParams.get('mode') !== mode) problems.push(`mode ${u.searchParams.get('mode')} != ${mode}`);
  return problems;
}

for (const n of [1, 2, 3, 8]) {
  const plan = ids.slice(0, n);
  const stops = await page.evaluate(p => p.map(id => ({ name: get(id).name })), plan);
  for (const mode of n === 3 ? ['driving', 'walking', 'transit'] : ['driving']) {
    await page.evaluate(([p, m]) => { state.plan = p.slice(); state.mode = m; state.saved = []; persist(); }, [plan, mode]);
    await goView(page, 'builder');
    const build = await page.evaluate(() => [...document.querySelectorAll('#app a[href*="maps.apple.com/directions"]')].map(a => a.href));
    await page.evaluate(() => savePlan());
    await goView(page, 'saved');
    const saved = await page.evaluate(() => [...document.querySelectorAll('#app a[href*="maps.apple.com/directions"]')].map(a => a.href));
    const text = await page.evaluate(() => planText(state.saved[0].ids, state.saved[0].title, state.saved[0].mode, state.saved[0].timing));
    const shareUrl = (text.match(/https:\/\/maps\.apple\.com\/directions\?\S+/) || [])[0];
    const label = `${n} stop${n > 1 ? 's' : ''} (${mode})`;
    check(`Build link, ${label}`, build.length >= 1 && verify(build[0], stops, mode).length === 0, build.length ? verify(build[0], stops, mode).join('; ') : 'no link');
    check(`Saved link, ${label}`, saved.length >= 1 && verify(saved[0], stops, mode).length === 0, saved.length ? verify(saved[0], stops, mode).join('; ') : 'no link');
    check(`share text link, ${label}`, !!shareUrl && verify(shareUrl, stops, mode).length === 0, shareUrl ? verify(shareUrl, stops, mode).join('; ') : 'no link');
  }
}
check('no page errors', errors.length === 0, errors.join(' | '));
await context.close();
await browser.close();
report('routes', r);
