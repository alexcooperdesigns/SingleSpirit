// Render specimen previews to design/ornaments/previews/*.png (deviceScaleFactor 2).
import { createRequire } from 'node:module';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { mkdirSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(ROOT, 'previews');
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
await page.goto(pathToFileURL(resolve(ROOT, 'index.html')).href, { waitUntil: 'networkidle' });
await page.evaluate(async () => { for (const i of document.images) { i.loading = 'eager'; if (!i.complete) await new Promise((r) => { i.onload = i.onerror = r; }); } await document.fonts.ready; });
const shots = [['#overview', 'overview'], ...['dividers', 'crest-parts', 'corners', 'monogram', 'laurel', 'icons', 'patterns', 'badges', 'app-icons', 'context'].map((s) => [`#sec-${s}`, s])];
for (const [sel, name] of shots) {
  await page.locator(sel).screenshot({ path: resolve(OUT, `${name}.png`) });
  console.log('wrote previews/' + name + '.png');
}
const broken = await page.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src));
if (broken.length) console.log('BROKEN IMAGES', broken);
await browser.close();
// Optional: palette-compress the PNGs (needs python3 + Pillow); previews stay valid if this is skipped.
import { spawnSync } from 'node:child_process';
const r = spawnSync('python3', ['-I', resolve(ROOT, 'tools/compress_previews.py')], { stdio: 'inherit' });
if (r.status !== 0) console.log('preview compression skipped');
