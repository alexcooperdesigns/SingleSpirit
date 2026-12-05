// T05 — accessibility baseline. Per view at 390x844: axe-core violations by impact, and the number of
// visible buttons/links/inputs smaller than 44x44 CSS px. Writes a per-view table for the current app and
// the frozen baseline, and FAILS only on regression (more serious/critical violations or more small targets).
// Automated checks are not a WCAG certification; contrast/keyboard/screen-reader still need manual review.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { launch, openApp, goView, report, writeOut, VIEWS, APP, ROOT } from './lib.mjs';

const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

async function audit(browser, file) {
  const { context, page, errors } = await openApp(browser, { file });
  const rows = {};
  for (const view of Object.keys(VIEWS)) {
    await goView(page, view);
    await page.addScriptTag({ content: axeSource });
    const res = await page.evaluate(async () => {
      const out = await axe.run(document, { resultTypes: ['violations'], runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } });
      const v = out.violations.map(x => ({ id: x.id, impact: x.impact, nodes: x.nodes.length }));
      const small = [...document.querySelectorAll('button, a[href], input:not([type=hidden]), select, summary, [role=button]')].filter(el => {
        const b = el.getBoundingClientRect(); const cs = getComputedStyle(el);
        return b.width > 0 && b.height > 0 && cs.visibility !== 'hidden' && (b.width < 44 || b.height < 44);
      }).length;
      return { v, small };
    });
    const by = i => res.v.filter(x => x.impact === i).reduce((a, x) => a + x.nodes, 0);
    rows[view] = { critical: by('critical'), serious: by('serious'), moderate: by('moderate'), minor: by('minor'), rules: res.v.map(x => `${x.id}(${x.nodes})`).join(' '), under44: res.small };
  }
  await context.close();
  return { rows, errors };
}

const browser = await launch();
const cur = await audit(browser, APP);
const base = await audit(browser, resolve(ROOT, 'qa/baseline/index.baseline.html'));
await browser.close();

const table = ['| View | critical | serious | moderate | minor | under 44px | baseline (crit/ser/44px) | rules |', '|---|---:|---:|---:|---:|---:|---|---|'];
const r = [];
for (const view of Object.keys(VIEWS)) {
  const c = cur.rows[view], b = base.rows[view];
  table.push(`| ${view} | ${c.critical} | ${c.serious} | ${c.moderate} | ${c.minor} | ${c.under44} | ${b.critical}/${b.serious}/${b.under44} | ${c.rules || '—'} |`);
  r.push({ name: `${view}: no more serious/critical axe issues than baseline`, pass: c.critical + c.serious <= b.critical + b.serious, detail: `${c.critical + c.serious} vs ${b.critical + b.serious}` });
  r.push({ name: `${view}: no more sub-44px targets than baseline`, pass: c.under44 <= b.under44, detail: `${c.under44} vs ${b.under44}` });
}
r.push({ name: 'no page errors during audit', pass: cur.errors.length === 0, detail: cur.errors.join(' | ') });
writeOut('a11y-table.md', table.join('\n') + '\n');
console.log(table.join('\n') + '\n');
report('a11y', r);
