import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createContext, runInContext, Script } from 'node:vm';
import { compileModule } from '../dist/vm-compiler.js';

const mode = process.argv[2];
if (!mode) {
  for (const variant of ['async-function', 'cached-data', 'script']) {
    execFileSync(process.execPath, [import.meta.filename, variant], { stdio: 'inherit' });
  }
  process.exit(0);
}

const sources = Array.from(
  { length: 128 },
  (_, i) =>
    Array.from({ length: 100 }, (_, j) => `const v${j} = ${i + j};`).join('\n') +
    `\nexports.value = v99;\n//# sourceURL=module-${i}.js`,
);
const cache = new Map();
let cold = 0;
let warm = 0;
let evaluate = 0;

for (let round = 0; round < 32; round++) {
  const context = createContext();
  const AsyncFunction = runInContext('(async () => {}).constructor', context);
  for (const [i, source] of sources.entries()) {
    const id = `module-${i}.js`;
    // Worker messages deliver equal strings, not references to the first transform.
    const code = structuredClone(source);
    const exports = {};
    const start = performance.now();
    let execute;
    if (mode === 'async-function') {
      execute = new AsyncFunction('exports', `"use strict";\n${code}`);
    } else if (mode === 'cached-data') {
      const entry = cache.get(id);
      const cachedData = entry?.code === code ? entry.data : undefined;
      const script = new Script(`(async function(exports\n) {\n"use strict";\n${code}\n})`, {
        filename: id,
        cachedData,
      });
      if (cachedData) {
        assert.equal(script.cachedDataRejected, false);
      } else {
        cache.set(id, { code, data: script.createCachedData() });
      }
      execute = script.runInContext(context);
    } else {
      execute = compileModule(context, id, code, 'exports');
    }
    const compiled = performance.now();
    await execute(exports);
    evaluate += performance.now() - compiled;
    if (round === 0) {
      cold += compiled - start;
    } else {
      warm += compiled - start;
    }
    assert.equal(exports.value, i + 99);
  }
}

console.log(mode, {
  coldMs: cold.toFixed(2),
  warmMsPerContext: (warm / 31).toFixed(2),
  evaluationMsPerContext: (evaluate / 32).toFixed(2),
  peakRssMiB: (process.resourceUsage().maxRSS / 1024).toFixed(1),
});
