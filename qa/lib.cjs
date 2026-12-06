'use strict';
// Shared helpers for the Date Creator QA toolkit (CommonJS, Node 22).
// Nothing here edits index.html; every run reads the target file fresh.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(__dirname, 'out');

// Parse "--flag value" / "--flag=value" / positional args.
function parseArgs(argv = process.argv.slice(2)) {
  const out = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const eq = a.indexOf('=');
      if (eq > 0) out[a.slice(2, eq)] = a.slice(eq + 1);
      else if (argv[i + 1] && !argv[i + 1].startsWith('--')) out[a.slice(2)] = argv[++i];
      else out[a.slice(2)] = true;
    } else out._.push(a);
  }
  return out;
}

function targetFile(args) {
  const p = path.resolve(args._[0] || path.join(ROOT, 'index.html'));
  if (!fs.existsSync(p)) {
    console.error(`File not found: ${p}`);
    process.exit(2);
  }
  return p;
}

function fileInfo(p) {
  const buf = fs.readFileSync(p);
  return { path: p, bytes: buf.length, sha256: crypto.createHash('sha256').update(buf).digest('hex') };
}

function gitInfo() {
  try {
    const { execFileSync } = require('child_process');
    const run = a => execFileSync('git', a, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    return { head: run(['rev-parse', 'HEAD']), branch: run(['rev-parse', '--abbrev-ref', 'HEAD']), indexDirty: run(['status', '--porcelain', '--', 'index.html']) !== '' };
  } catch (e) {
    return { head: null, branch: null };
  }
}

function ensureDir(d) { fs.mkdirSync(d, { recursive: true }); return d; }

// Deterministic Math.random (mulberry32). Installed before any page script runs.
function seedScript(seed = 20261205) {
  return `(() => {
    let a = ${seed >>> 0};
    Math.random = function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  })();`;
}

// Abort every request that is not file:// (venue photos, fonts, Spotify, etc.).
async function blockNetwork(context, log) {
  await context.route('**/*', route => {
    const url = route.request().url();
    if (url.startsWith('file:') || url.startsWith('data:') || url.startsWith('blob:')) return route.continue();
    if (log) log.push(url);
    return route.abort();
  });
}

function launchChromium() {
  const { chromium } = require('playwright');
  return chromium.launch();
}

function playwrightVersion() {
  try { return require('playwright/package.json').version; } catch (e) { return null; }
}

// Known failures: assertion name -> backlog ID. Keep failing assertions in place; they turn green when fixed.
const KNOWN = {
  // Empty on purpose. T41 (Home search) and T42 (Shuffle matches) are fixed in S2, so
  // 'home-search-tacos' and 'pairs-shuffle-matches' are hard gates. Add an entry only for a
  // documented, backlog-tracked defect, never to make a run green.
};
// Page errors attributed to a known defect rather than counted as new failures.
const KNOWN_PAGE_ERRORS = [];

function classifyConsole(msg) {
  const text = msg.text();
  const url = (msg.location() && msg.location().url) || '';
  if (/Failed to load resource/.test(text) && !url.startsWith('file:')) return 'blocked-network';
  return 'app';
}

// The seven views and the heading each must render (first h1/h2 inside #app).
const VIEWS = [
  ['home', /Make time/i],
  ['discover', /Find a place/i],
  ['dates', /Two-stop dates/i],
  ['builder', /Build your date/i],
  ['beach', /Beach day/i],
  ['saved', /Saved dates/i],
  ['trends', /From the feed/i],
];

const VIEWPORTS = {
  '320x568': { width: 320, height: 568 },
  '375x667': { width: 375, height: 667 },
  '390x844': { width: 390, height: 844 },
  '430x932': { width: 430, height: 932 },
  '1440x900': { width: 1440, height: 900 },
};

function contextOptions(vp) {
  const mobile = vp.width < 800;
  return { viewport: vp, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile, acceptDownloads: true, reducedMotion: 'reduce' };
}

async function firstHeading(page) {
  return page.evaluate(() => {
    const h = document.querySelector('#app h1, #app h2');
    return h ? h.textContent.replace(/\s+/g, ' ').trim() : null;
  });
}

// Navigate by hash (the app's own routing) and wait until the view's heading renders.
async function gotoView(page, view, headingRe, timeout = 5000) {
  await page.evaluate(v => {
    const d = document.getElementById('dialog');
    if (d && d.open) d.close();
    if ((location.hash.slice(1) || 'home') !== v || !document.querySelector('#app h1, #app h2')) location.hash = v;
  }, view);
  await page.waitForFunction(v => (location.hash.slice(1).split('?')[0] || 'home') === v, view, { timeout });
  if (headingRe) {
    await page.waitForFunction(src => {
      const h = document.querySelector('#app h1, #app h2');
      return h && new RegExp(src, 'i').test(h.textContent);
    }, headingRe.source, { timeout }).catch(() => {});
  }
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  return firstHeading(page);
}

module.exports = {
  VIEWS, VIEWPORTS, contextOptions, firstHeading, gotoView,
  ROOT, OUT, parseArgs, targetFile, fileInfo, gitInfo, ensureDir, seedScript, blockNetwork,
  launchChromium, playwrightVersion, KNOWN, KNOWN_PAGE_ERRORS, classifyConsole,
};
