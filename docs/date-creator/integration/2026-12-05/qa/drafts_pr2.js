const { chromium } = require('playwright'); const path = require('path');
const pages = ['docs/date-creator/mvp/design/mvp-concept.html','design/mockups/index.html','design/mockups/01-home.html','design/mockups/00-design-system.html','design/ornaments/index.html'];
(async () => { const b = await chromium.launch();
 for (const f of pages) { const p = await b.newPage({ viewport: { width: 390, height: 844 } }); const errs = [], missing = [], ext = [];
  p.on('pageerror', e => errs.push(e.message.slice(0,120)));
  p.on('requestfailed', r => { if (r.url().startsWith('file:')) missing.push(r.url().split('/').slice(-2).join('/')); });
  await p.route(/^https?:/, r => { ext.push(new URL(r.request().url()).host); r.abort(); });
  await p.goto('file://' + path.resolve(f)); await p.waitForTimeout(1500);
  const keys = await p.evaluate(() => Object.keys(localStorage));
  console.log(JSON.stringify({ f, errors: errs, missingLocal: missing, externalHosts: [...new Set(ext)], localStorageKeys: keys })); await p.close(); }
 await b.close(); })();
