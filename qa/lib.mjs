// Shared helpers for the Date Creator QA scripts.
// The app is one static file. Tests load it from disk with all network blocked,
// so results never depend on external images, fonts or CDNs.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const APP = resolve(ROOT, process.env.APP || 'index.html');
export const OUT = resolve(ROOT, 'qa/.out');
export const STORE_KEY = 'dateCreatorSoCal.v1';

export function extractScript(file = APP) {
  const html = readFileSync(file, 'utf8');
  const blocks = [...html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)]
    .filter(m => !/\ssrc=/.test(m[1] || ''));
  if (blocks.length !== 1) throw new Error(`expected 1 inline script, found ${blocks.length}`);
  return blocks[0][2];
}

export function writeOut(name, data) {
  mkdirSync(OUT, { recursive: true });
  const p = resolve(OUT, name);
  writeFileSync(p, typeof data === 'string' ? data : JSON.stringify(data, null, 2));
  return p;
}

export async function launch() {
  const { chromium } = await import('playwright');
  return chromium.launch();
}

// Open the app in a fresh page. `state` seeds localStorage before any app code runs.
export async function openApp(browser, { width = 390, height = 844, state, hash = '', file = APP } = {}) {
  const context = await browser.newContext({ viewport: { width, height } });
  await context.route(/^(https?|wss?):/, r => r.abort());
  if (state !== undefined) {
    await context.addInitScript(([k, v]) => {
      if (!sessionStorage.getItem('__qaSeeded')) { localStorage.setItem(k, v); sessionStorage.setItem('__qaSeeded', '1'); }
    }, [STORE_KEY, typeof state === 'string' ? state : JSON.stringify(state)]);
  }
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e.message || e)));
  await page.goto(pathToFileURL(file).href + (hash ? '#' + hash : ''), { waitUntil: 'load' });
  try {
    await page.waitForFunction(() => document.getElementById('app')?.children.length > 0, null, { timeout: 10000 });
  } catch {
    await context.close();
    throw new Error(`app did not render (${file}). Page errors: ${errors.join(' | ') || 'none'}`);
  }
  return { context, page, errors };
}

// Navigate by hash (the app's own router) and wait for the view to render.
export async function goView(page, view) {
  await page.evaluate(v => { location.hash = v; }, view);
  await page.waitForFunction(v => (location.hash.slice(1).split('?')[0] || 'home') === v, view);
  await page.waitForTimeout(150);
}

export const VIEWS = {
  home: /Make time/i,
  discover: /^Find a place$/i,
  dates: /^Two-stop dates$/i,
  builder: /^Build your date$/i,
  beach: /^Beach day$/i,
  saved: /^Saved dates & memories$/i,
  trends: /^From the feed$/i,
};

export async function viewHeading(page) {
  return page.evaluate(() => {
    const h = document.querySelector('#app h1, #app h2');
    return h ? h.innerText.replace(/\s+/g, ' ').trim() : '';
  });
}

export function report(name, results) {
  const failed = results.filter(r => !r.pass);
  for (const r of results) console.log(`${r.pass ? 'PASS' : 'FAIL'}  ${r.name}${r.detail ? '  — ' + r.detail : ''}`);
  console.log(`\n${name}: ${results.length - failed.length}/${results.length} passed`);
  writeOut(`${name}.json`, { app: APP, at: new Date().toISOString(), results });
  if (failed.length) process.exitCode = 1;
}
