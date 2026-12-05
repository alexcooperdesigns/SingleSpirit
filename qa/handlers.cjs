#!/usr/bin/env node
// Inline-handler scope check (S2, after T41 and T42).
// Inside an inline on*="..." handler, a bare name is looked up on the element, then its form, then the
// document, and only then on window. So `homeSearch()` beside <input id="homeSearch">, `matches()` on a
// button (Element.prototype.matches) or `scrollTo(0,0)` (Element.prototype.scrollTo) silently call the
// wrong thing. This check fails if any inline handler calls a bare name that an element, form or
// document would capture.
//   1. Static: every on*="..." attribute in the HTML source, including templates not rendered by default,
//      checked against names found on HTMLElement/HTMLInputElement/HTMLSelectElement/HTMLFormElement/Document
//      prototypes and against every id in the source (named form controls).
//   2. Runtime: every rendered element with an on* attribute in all 7 views, checked against the real scopes.
// Usage: node qa/handlers.cjs [index.html] [--out file]
const fs = require('fs');
const path = require('path');
const { VIEWS, parseArgs, targetFile, contextOptions, VIEWPORTS, blockNetwork, seedScript, launchChromium, gotoView } = require('./lib.cjs');

const CALL_RE = /(?<![.\w$])([A-Za-z_$][\w$]*)\s*\(/g;
const JS_WORDS = new Set(['if', 'for', 'while', 'switch', 'return', 'function', 'typeof', 'new', 'catch']);

(async () => {
  const args = parseArgs(process.argv.slice(2));
  const file = targetFile(args);
  const html = fs.readFileSync(file, 'utf8');
  const b = await launchChromium();
  const ctx = await b.newContext(contextOptions(VIEWPORTS['390x844']));
  await blockNetwork(ctx);
  await ctx.addInitScript(seedScript());
  const page = await ctx.newPage();
  await page.goto('file://' + path.resolve(file));

  // Names an inline handler would resolve before reaching window. Names listed in an object's
  // Symbol.unscopables (e.g. remove, before, after, append) are skipped by handler scoping, so they are safe.
  const { common, specific } = await page.evaluate(() => {
    const collect = C => { const s = new Set(); let o = C.prototype; const un = o[Symbol.unscopables] || {};
      while (o && o !== Object.prototype) { Object.getOwnPropertyNames(o).forEach(n => { if (!un[n]) s.add(n); }); o = Object.getPrototypeOf(o); } return s; };
    const common = new Set([...collect(HTMLElement), ...collect(HTMLFormElement), ...collect(Document)]);
    const specific = new Set();
    [HTMLButtonElement, HTMLInputElement, HTMLSelectElement, HTMLTextAreaElement, HTMLAnchorElement]
      .forEach(C => collect(C).forEach(n => { if (!common.has(n)) specific.add(n); }));
    return { common: [...common], specific: [...specific] };
  });
  const shadow = new Set(common), maybe = new Set(specific);
  const ids = new Set([...html.matchAll(/\bid="([A-Za-z_$][\w$-]*)"/g)].map(m => m[1]));

  // 1. Static scan of the source (covers templates that are not rendered by default).
  const staticHits = [], warnings = [];
  for (const m of html.matchAll(/\bon[a-z]+="([^"]*)"/g)) {
    for (const c of m[1].matchAll(CALL_RE)) {
      const id = c[1];
      if (JS_WORDS.has(id)) continue;
      const handler = m[0].slice(0, 90);
      if (shadow.has(id)) staticHits.push({ name: id, reason: 'property of every element, form or document', handler });
      else if (maybe.has(id)) warnings.push({ name: id, reason: 'property of some element types; safe only if the handler is not on/inside one', handler });
      else if (ids.has(id)) warnings.push({ name: id, reason: 'also an element id; unsafe if that element is a named control in the same form', handler });
    }
  }

  // 2. Runtime scan of every rendered view.
  const runtimeHits = [];
  for (const [view, re] of VIEWS) {
    await gotoView(page, view, re);
    const hits = await page.evaluate(src => {
      const re = new RegExp(src, 'g'); const out = [];
      for (const el of document.querySelectorAll('*')) for (const a of el.getAttributeNames()) {
        if (!a.startsWith('on')) continue;
        const code = el.getAttribute(a);
        for (const m of code.matchAll(re)) {
          const id = m[1];
          const scopes = [['element', el], ['form', el.form || el.closest('form')], ['document', document]];
          for (const [nm, o] of scopes) if (o && id in o && !(o[Symbol.unscopables] || {})[id]) { out.push({ name: id, scope: nm, tag: el.tagName, handler: `${a}="${code.slice(0, 70)}"` }); break; }
        }
      }
      return out;
    }, CALL_RE.source);
    hits.forEach(h => runtimeHits.push({ view, ...h }));
  }
  await b.close();

  const pass = staticHits.length === 0 && runtimeHits.length === 0;
  const report = { check: 'inline-handler-scope', file, pass, staticHits, runtimeHits, warnings };
  if (args.out) fs.writeFileSync(args.out, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  process.exit(pass ? 0 : 1);
})().catch(e => { console.error(e); process.exit(2); });
