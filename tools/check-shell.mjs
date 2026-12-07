// Checks that sw.js's SHELL list matches the repo: every file it names exists, and
// every app JS/CSS file is precached (so the app works offline on first load).
// Run: node tools/check-shell.mjs
import { readFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';

const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const shell = new Set([...sw.matchAll(/'([^']+\.(?:js|css|html|png|svg|ico|webmanifest))'/g)].map((m) => m[1]));
let bad = 0;
for (const f of shell) if (!existsSync(new URL('../' + f, import.meta.url))) { console.log('In SHELL but missing:', f); bad++; }
const files = execSync('git ls-files "core/*" "features/*"', { cwd: new URL('..', import.meta.url) }).toString().split('\n')
  .filter((f) => /\.(js|css)$/.test(f));
for (const f of files) if (!shell.has(f)) { console.log('Not in SHELL:', f); bad++; }
console.log(bad ? `${bad} problem(s)` : 'sw.js SHELL is complete');
process.exit(bad ? 1 : 0);
