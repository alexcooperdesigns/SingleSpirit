#!/usr/bin/env node
'use strict';
// T02: extract every inline <script> from an HTML file and syntax-check it with `node --check`.
// Usage: node qa/extract.cjs [path=index.html] [--keep]
// Exit 0 when every inline script compiles; 1 on a syntax error; 2 on usage/IO problems.
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { spawnSync } = require('child_process');
const { parseArgs, targetFile, fileInfo } = require('./lib.cjs');

const args = parseArgs();
const file = targetFile(args);
const html = fs.readFileSync(file, 'utf8');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'dc-extract-'));

const re = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
const results = [];
let m, n = 0;
while ((m = re.exec(html))) {
  const attrs = m[1];
  const body = m[2];
  const type = (attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i) || [])[1] || 'text/javascript';
  const startLine = html.slice(0, m.index).split('\n').length;
  n++;
  if (/\bsrc\s*=/.test(attrs)) { results.push({ index: n, line: startLine, type, skipped: 'external src' }); continue; }
  if (/json/i.test(type)) {
    let ok = true, error = null;
    try { JSON.parse(body); } catch (e) { ok = false; error = e.message; }
    results.push({ index: n, line: startLine, type, bytes: body.length, ok, error });
    continue;
  }
  if (!/^(text\/javascript|application\/javascript|module)$/i.test(type)) { results.push({ index: n, line: startLine, type, skipped: 'non-JS type' }); continue; }
  const ext = /module/i.test(type) ? '.mjs' : '.cjs';
  // Pad with blank lines so node's error line numbers match the HTML file.
  const out = path.join(tmp, `inline-${n}${ext}`);
  fs.writeFileSync(out, '\n'.repeat(startLine - 1) + body);
  const r = spawnSync(process.execPath, ['--check', out], { encoding: 'utf8' });
  // Second opinion with browser classic-script semantics (node --check on .cjs allows a top-level `return`).
  let classic = null;
  if (ext === '.cjs') { try { new vm.Script(body, { filename: `inline-${n}` }); } catch (e) { classic = String(e.message); } }
  const ok = r.status === 0 && !classic;
  const error = r.status !== 0 ? (r.stderr || '').trim().split('\n').slice(0, 6).join('\n') : classic ? `classic-script compile: ${classic}` : null;
  results.push({ index: n, line: startLine, type, bytes: body.length, ok, error, tempFile: out });
}

if (!args.keep) fs.rmSync(tmp, { recursive: true, force: true });
const checked = results.filter(r => !r.skipped);
const failed = checked.filter(r => !r.ok);
const summary = {
  check: 'extract-syntax',
  file: fileInfo(file),
  node: process.version,
  scriptsFound: n,
  scriptsChecked: checked.length,
  failed: failed.length,
  scripts: results.map(({ tempFile, ...r }) => (args.keep ? { ...r, tempFile } : r)),
  pass: checked.length > 0 && failed.length === 0,
};
console.log(JSON.stringify(summary, null, 2));
if (!checked.length) console.error('No inline scripts found.');
for (const f of failed) console.error(`Syntax error in inline script #${f.index} (HTML line ${f.line}):\n${f.error}`);
process.exit(summary.pass ? 0 : 1);
