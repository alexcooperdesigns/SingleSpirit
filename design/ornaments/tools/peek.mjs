// Quick look: render listed SVGs on burgundy / ivory / charcoal to one PNG.
// usage: node peek.mjs out.png width file1.svg file2.svg ...
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
const [out, width, ...files] = process.argv.slice(2);
const bgs = (process.env.BGS || '#6B0D24,#F8F3E8,#2B2B2B').split(',');
const html = `<body style="margin:0;font:12px sans-serif">${files.map((f) => `<div style="display:flex">${bgs.map((b) =>
  `<div style="background:${b};padding:16px;flex:1"><img src="${pathToFileURL(resolve(f))}" style="width:100%;display:block"></div>`).join('')}</div>`).join('')}</body>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +width, height: 400 }, deviceScaleFactor: 2 });
const tmp = resolve(process.env.PEEK_TMP || tmpdir(), 'dco-peek.html');
writeFileSync(tmp, html);
await p.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
await p.screenshot({ path: out, fullPage: true });
await b.close();
