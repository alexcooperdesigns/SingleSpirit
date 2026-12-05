// Before/after screenshots (Home top, Saved, footer) at iPhone 390x844, Android 360x800 and desktop 1440x900.
// Usage: node qa/screens.mjs <outDir>. Network blocked, so photos show the app's own fallback.
import { resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
import { launch, openApp, goView, APP, ROOT } from './lib.mjs';
const out = resolve(process.argv[2] || 'qa/.out/screens'); mkdirSync(out, { recursive: true });
const browser = await launch();
for (const [tag, file] of [['before', resolve(ROOT, 'qa/baseline/index.baseline.html')], ['after', APP]]) {
  for (const [w, h] of [[390, 844], [360, 800], [1440, 900]]) {
    const { context, page } = await openApp(browser, { file, width: w, height: h });
    await page.screenshot({ path: `${out}/${tag}-home-${w}.png` });
    await goView(page, 'saved');
    await page.screenshot({ path: `${out}/${tag}-saved-${w}.png`, fullPage: true });
    await context.close();
  }
}
await browser.close();
console.log('screens written to', out);
