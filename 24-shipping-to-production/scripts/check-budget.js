// Fails the build when the JavaScript on first load grows past the budget.
import { readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const BUDGET_KB = 90;

const html = readFileSync('dist/index.html', 'utf8');
const files = [...html.matchAll(/(?:src|href)="\/(assets\/[^"]+\.js)"/g)].map((match) => match[1]);
if (files.length === 0) throw new Error('No scripts found in dist/index.html. Did the build run?');

const total = files.reduce((sum, file) => sum + gzipSync(readFileSync(`dist/${file}`)).length, 0);
const kb = total / 1000;

console.log(`First-load JavaScript: ${kb.toFixed(1)} kB of ${BUDGET_KB} kB (gzip)`);
if (kb > BUDGET_KB) {
  console.error('Over budget. Run a build, open stats.html and look for what grew.');
  process.exit(1);
}
