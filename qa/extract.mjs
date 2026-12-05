// T02 — extract the single inline <script> from index.html and syntax-check it with `node --check`.
import { execFileSync } from 'node:child_process';
import { extractScript, writeOut, APP } from './lib.mjs';

const file = writeOut('app.js', extractScript());
try {
  execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  console.log(`PASS  syntax  — ${APP}`);
} catch (e) {
  console.error(`FAIL  syntax  — ${APP}\n${e.stderr?.toString() || e.message}`);
  process.exit(1);
}
