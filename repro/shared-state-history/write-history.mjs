// usage: node write-history.mjs <none|split|together>
// split: LPT puts a and b on different workers; together: LPT puts a and b on the same worker (maxWorkers 2)
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const hist = join(here, 'node_modules', '.cache', 'custom-test-runner', 'durations.json');
if (process.argv[2] === 'none') {
  rmSync(hist, { force: true });
  process.exit(0);
}
const cost =
  process.argv[2] === 'together'
    ? { 'a.test.mjs': 100, 'b.test.mjs': 1, 'c.test.mjs': 50, 'd.test.mjs': 50 }
    : { 'a.test.mjs': 100, 'b.test.mjs': 100, 'c.test.mjs': 1, 'd.test.mjs': 1 };
const out = Object.fromEntries(Object.entries(cost).map(([f, ms]) => [resolve(here, f), ms]));
mkdirSync(dirname(hist), { recursive: true });
writeFileSync(hist, JSON.stringify(out));
