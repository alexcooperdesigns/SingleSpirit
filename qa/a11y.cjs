#!/usr/bin/env node
'use strict';
// T05: per-view accessibility baseline (headless Chromium; not an accessibility certification).
//  - counts visible interactive controls whose target box is smaller than 44x44 CSS px
//  - runs axe-core (WCAG 2.0/2.1/2.2 A+AA tags) when the axe-core package is installed
// State: qa/fixtures/legacy-state.json is loaded so Build and Saved have content. Math.random is seeded,
// external network is aborted (venue photos and web fonts do not load; fallback fonts are measured).
//
// Usage: node qa/a11y.cjs [path=index.html] [--baseline qa/baseline/a11y-baseline.json] [--update-baseline]
//                         [--label "why/which build"] [--out qa/out]
// Exit 0 when nothing regressed vs the baseline file; 1 on any regression; 2 on setup errors.
// Regression = more sub-44px controls than baseline in a view, or an axe rule with more failing nodes
// (or a new rule) than baseline. Improvements are reported; refresh with --update-baseline deliberately.
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const L = require('./lib.cjs');

const args = L.parseArgs();
const file = L.targetFile(args);
const url = pathToFileURL(file).href;
const OUT = path.resolve(String(args.out || L.OUT));
const BASELINE = path.resolve(String(args.baseline || path.join(__dirname, 'baseline', 'a11y-baseline.json')));
const FIXTURE = path.join(__dirname, 'fixtures', 'legacy-state.json');
const VPS = ['390x844', '1440x900'];
const MIN = 44;
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

let axeSource = null, axeVersion = null;
try {
  const p = require.resolve('axe-core/axe.min.js', { paths: [__dirname, L.ROOT] });
  axeSource = fs.readFileSync(p, 'utf8');
  axeVersion = require(require.resolve('axe-core/package.json', { paths: [__dirname, L.ROOT] })).version;
} catch (e) { /* axe optional */ }

async function measureTargets(page, min) {
  return page.evaluate(min => {
    const sel = 'a[href], button, input:not([type="hidden"]), select, textarea, summary, [role="button"], [tabindex]:not([tabindex="-1"])';
    const seen = new Set();
    const rows = [];
    let visuallyHidden = 0;
    for (const el of document.querySelectorAll(sel)) {
      if (el.closest('dialog:not([open])') || el.closest('[hidden]')) continue;
      if (el.disabled) continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || cs.display === 'none' || !el.getClientRects().length) continue;
      // A checkbox/radio/file input inside a <label> is activated through the label: measure the label.
      let target = el;
      if (el.tagName === 'INPUT' && /^(checkbox|radio|file)$/.test(el.type) && el.closest('label')) target = el.closest('label');
      if (seen.has(target)) continue;
      seen.add(target);
      const r = target.getBoundingClientRect();
      if (r.width <= 1 || r.height <= 1) { visuallyHidden++; continue; }
      const p = target.parentElement;
      const inline = target.tagName === 'A' && getComputedStyle(target).display === 'inline' && p && /^(P|SMALL|SPAN|LI|DIV)$/.test(p.tagName) && p.textContent.trim().length > target.textContent.trim().length;
      if (r.width < min || r.height < min) {
        rows.push({
          tag: target.tagName.toLowerCase() + (target.className && typeof target.className === 'string' ? '.' + target.className.trim().split(/\s+/).join('.') : ''),
          text: (target.getAttribute('aria-label') || target.textContent || target.value || '').replace(/\s+/g, ' ').trim().slice(0, 40),
          w: Math.round(r.width), h: Math.round(r.height), inline,
          region: target.closest('#nav') ? 'top-nav' : target.closest('#bottom') ? 'bottom-nav' : target.closest('#app') ? 'app' : 'chrome',
        });
      }
    }
    return { controls: seen.size, visuallyHidden, under: rows };
  }, min);
}

(async () => {
  const browser = await L.launchChromium();
  const fixture = JSON.stringify(JSON.parse(fs.readFileSync(FIXTURE, 'utf8')));
  const result = {
    check: 'a11y', file: L.fileInfo(file), git: L.gitInfo(), playwright: L.playwrightVersion(), browser: `chromium ${browser.version()}`,
    axe: axeVersion ? { version: axeVersion, tags: AXE_TAGS } : 'not installed (npm install --prefix qa axe-core)',
    minTarget: MIN, state: 'qa/fixtures/legacy-state.json', viewports: {},
  };
  const pageErrors = [];
  for (const vpName of VPS) {
    const ctx = await browser.newContext(L.contextOptions(L.VIEWPORTS[vpName]));
    await ctx.addInitScript(L.seedScript());
    await L.blockNetwork(ctx);
    const page = await ctx.newPage();
    page.on('pageerror', e => pageErrors.push(`${vpName}: ${e.message}`));
    await page.goto(url, { waitUntil: 'load' });
    await page.evaluate(v => localStorage.setItem('dateCreatorSoCal.v1', v), fixture);
    await page.goto('about:blank');
    await page.goto(url, { waitUntil: 'load' });
    const views = {};
    for (const [view, re] of L.VIEWS) {
      const heading = await L.gotoView(page, view, re);
      await page.waitForTimeout(150);
      const t = await measureTargets(page, MIN);
      const v = {
        heading,
        controls: t.controls,
        under44: t.under.length,
        under44Inline: t.under.filter(r => r.inline).length,
        visuallyHidden: t.visuallyHidden,
        byRegion: t.under.reduce((m, r) => (m[r.region] = (m[r.region] || 0) + 1, m), {}),
        sample: t.under.slice(0, 25),
      };
      if (axeSource) {
        if (!(await page.evaluate(() => typeof window.axe === 'object'))) await page.addScriptTag({ content: axeSource });
        const ax = await page.evaluate(async tags => {
          const r = await axe.run(document, { runOnly: { type: 'tag', values: tags }, resultTypes: ['violations'] });
          return r.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, help: v.help, targets: v.nodes.slice(0, 5).map(n => n.target.join(' ')) }));
        }, AXE_TAGS);
        v.axe = Object.fromEntries(ax.map(a => [a.id, a.nodes]));
        v.axeDetail = ax;
      }
      views[view] = v;
    }
    result.viewports[vpName] = views;
    await ctx.close();
  }
  await browser.close();
  result.pageErrors = pageErrors;

  // Compact table = what gets committed as the baseline.
  const table = {};
  for (const [vp, views] of Object.entries(result.viewports)) {
    table[vp] = {};
    for (const [view, v] of Object.entries(views)) table[vp][view] = { controls: v.controls, under44: v.under44, under44Inline: v.under44Inline, ...(v.axe ? { axe: v.axe } : {}) };
  }

  const regressions = [], improvements = [];
  let baseline = null;
  if (args['update-baseline']) {
    baseline = {
      _note: 'Recorded baseline, not a target. Regenerate deliberately with: node qa/a11y.cjs --update-baseline (and say why in the commit).',
      recordedFrom: { label: args.label ? String(args.label) : null, file: path.relative(L.ROOT, file) || file, sha256: result.file.sha256, repoHead: result.git.head, date: new Date().toISOString().slice(0, 10) },
      tool: { playwright: result.playwright, browser: result.browser, axe: axeVersion, tags: AXE_TAGS, minTarget: MIN, state: result.state },
      table,
    };
    L.ensureDir(path.dirname(BASELINE));
    fs.writeFileSync(BASELINE, JSON.stringify(baseline, null, 2) + '\n');
    console.error(`[a11y] baseline written: ${path.relative(process.cwd(), BASELINE)}`);
  } else if (fs.existsSync(BASELINE)) {
    baseline = JSON.parse(fs.readFileSync(BASELINE, 'utf8'));
    for (const [vp, views] of Object.entries(table)) for (const [view, cur] of Object.entries(views)) {
      const b = baseline.table?.[vp]?.[view];
      if (!b) { regressions.push(`${vp} ${view}: not in baseline`); continue; }
      if (cur.under44 > b.under44) regressions.push(`${vp} ${view}: sub-44px controls ${b.under44} -> ${cur.under44}`);
      else if (cur.under44 < b.under44) improvements.push(`${vp} ${view}: sub-44px controls ${b.under44} -> ${cur.under44}`);
      if (cur.axe && b.axe) {
        for (const [rule, n] of Object.entries(cur.axe)) {
          const was = b.axe[rule] || 0;
          if (n > was) regressions.push(`${vp} ${view}: axe ${rule} ${was} -> ${n} nodes`);
          else if (n < was) improvements.push(`${vp} ${view}: axe ${rule} ${was} -> ${n} nodes`);
        }
        for (const rule of Object.keys(b.axe)) if (!(rule in cur.axe)) improvements.push(`${vp} ${view}: axe ${rule} ${b.axe[rule]} -> 0 nodes`);
      } else if (b.axe && !cur.axe) regressions.push(`${vp} ${view}: axe not run (baseline has axe results; install axe-core)`);
    }
  } else {
    regressions.push(`baseline file missing: ${BASELINE} (create it with --update-baseline)`);
  }
  for (const e of pageErrors) if (!L.KNOWN_PAGE_ERRORS.some(k => k.re.test(e))) regressions.push(`page error ${e}`);

  result.table = table;
  result.baselineFile = path.relative(L.ROOT, BASELINE);
  result.summary = { pass: regressions.length === 0, regressions, improvements };
  L.ensureDir(OUT);
  fs.writeFileSync(path.join(OUT, 'a11y.json'), JSON.stringify(result, null, 2));
  // Human-readable table on stderr, JSON summary on stdout.
  const rows = [];
  for (const [vp, views] of Object.entries(table)) for (const [view, v] of Object.entries(views)) {
    rows.push(`${vp.padEnd(9)} ${view.padEnd(9)} controls=${String(v.controls).padStart(3)} <44px=${String(v.under44).padStart(3)} (inline ${v.under44Inline})` + (v.axe ? `  axe: ${Object.entries(v.axe).map(([k, n]) => `${k}:${n}`).join(', ') || 'none'}` : ''));
  }
  console.error(rows.join('\n'));
  console.log(JSON.stringify(result.summary, null, 2));
  process.exit(regressions.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
