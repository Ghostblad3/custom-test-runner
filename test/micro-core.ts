// Microbenchmarks for the runner's hot paths. Whole run stays under 5 s (needs a built dist/).
// Usage: node test/micro-core.ts [filter]   (BENCH_TOTAL_MS sets the total sampling budget, default 2500)
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { performance } from 'node:perf_hooks';
import { pathToFileURL } from 'node:url';

const dist = (path: string) => pathToFileURL(new URL(`../dist/${path}`, import.meta.url).pathname).href;
const { withCollection } = await import(dist('runner/collection.js'));
const { runCollected } = await import(dist('runner/execution.js'));
const { test } = await import(dist('runner/test-api.js'));
const { describe } = await import(dist('runner/suite-api.js'));
const { assertions } = await import(dist('runner/context.js'));
const { expect } = await import(dist('assertion/expect.js'));
const { vi } = await import(dist('vi/api.js'));
const { createHoistTransform } = await import(dist('modules/hoists.js'));
const { updateInline } = await import(dist('snapshots/inline.js'));

const filter = process.argv[2];
const sink = { value: 0 };
const runOptions = { testTimeout: 5000, hookTimeout: 5000, restoreMocks: false, clearMocks: false };

const hoistSource = Array.from(
  { length: 40 },
  (_, i) => `
  import dep${i} from './dep-${i}.js'
  vi.mock('./dep-${i}.js', () => ({ default: ${i} }))
  export const value${i} = dep${i} + ${i}
`,
).join('\n');
let hoistCounter = 0;

const inlineSource = Array.from(
  { length: 300 },
  (_, i) => `test('t${i}', () => { expect(${i}).toMatchInlineSnapshot() })\n`,
).join('');
const tmp = await mkdtemp(join(tmpdir(), 'micro-bench-'));
const inlineFile = join(tmp, 'sample.test.ts');
const inlineEdits = Array.from({ length: 300 }, (_, i) => ({
  line: i + 1,
  column: 33,
  method: 'toMatchInlineSnapshot',
  value: String(i),
}));

/** Each benchmark: fn runs one iteration (sync or async); optional setup. */
const benchmarks = {
  'runner: collect+run 500 flat tests': async () => {
    const results = await withCollection(() => {
      for (let i = 0; i < 500; i++) {
        test(`t${i}`, () => {
          sink.value++;
        });
      }
      return runCollected(runOptions);
    });
    if (results.length !== 500) {
      throw new Error('unexpected result count');
    }
  },
  'runner: 20 suites x 25 tests': async () => {
    await withCollection(() => {
      for (let s = 0; s < 20; s++) {
        describe(`suite${s}`, () => {
          for (let t = 0; t < 25; t++) {
            test(`t${t}`, () => {
              sink.value++;
            });
          }
        });
      }
      return runCollected(runOptions);
    });
  },
  'runner: classify 1000 skipped flat tests': async () => {
    const results = await withCollection(() => {
      for (let i = 0; i < 1000; i++) {
        test.skip(`t${i}`, () => {});
      }
      return runCollected(runOptions);
    });

    if (results.length !== 1000 || results[0]?.status !== 'skipped') {
      throw new Error('unexpected skipped test results');
    }
  },
  'runner: classify 1000 skipped tests at depth 8': async () => {
    const results = await withCollection(() => {
      const registerDepth = (depth: number) => {
        describe(`level${depth}`, () => {
          if (depth < 7) {
            registerDepth(depth + 1);
          } else {
            for (let i = 0; i < 1000; i++) {
              test.skip(`t${i}`, () => {});
            }
          }
        });
      };

      registerDepth(0);
      return runCollected(runOptions);
    });

    if (
      results.length !== 1000 ||
      results[0]?.status !== 'skipped' ||
      results[0]?.name !== 'level0 > level1 > level2 > level3 > level4 > level5 > level6 > level7 > t0'
    ) {
      throw new Error('unexpected deeply nested skipped test results');
    }
  },
  'expect: 2000 toBe assertions': () =>
    assertions.run({ softErrors: [], pending: [], name: 'b', finished: [], acceptingCleanup: true }, () => {
      for (let i = 0; i < 2000; i++) {
        expect(i).toBe(i);
      }
    }),
  'expect: 1000 nested toEqual assertions': () =>
    assertions.run({ softErrors: [], pending: [], name: 'b', finished: [], acceptingCleanup: true }, () => {
      for (let i = 0; i < 1000; i++) {
        expect({ a: [i, 2], b: 'x' }).toEqual({ a: [i, 2], b: 'x' });
      }
    }),
  'expect: 2000 toBe/toEqual assertions': () =>
    assertions.run({ softErrors: [], pending: [], name: 'b', finished: [], acceptingCleanup: true }, () => {
      for (let i = 0; i < 1000; i++) {
        expect(i).toBe(i);
        expect({ a: [i, 2], b: 'x' }).toEqual({ a: [i, 2], b: 'x' });
      }
    }),
  'vi.fn: 20000 calls + assertion': () => {
    const fn = vi.fn((x: number) => x + 1);
    for (let i = 0; i < 20000; i++) {
      fn(i);
    }
    assertions.run({ softErrors: [], pending: [], name: 'b', finished: [], acceptingCleanup: true }, () => {
      expect(fn).toHaveBeenCalledTimes(20000);
    });
  },
  'hoists: rewrite 120-line module (cache miss)': () => {
    const transform = createHoistTransform();
    return transform(`${hoistSource}\n// ${hoistCounter++}`, 'bench.ts');
  },
  'snapshots: update 300 inline snapshots': async () => {
    await writeFile(inlineFile, inlineSource);
    await updateInline({ file: inlineFile, inline: inlineEdits });
  },
};

async function measure(fn: () => unknown, budget: number): Promise<{ runs: number; median: number; min: number }> {
  for (let i = 0; i < 3; i++) {
    await fn();
  }
  const samples: number[] = [];
  const deadline = performance.now() + budget;
  while (performance.now() < deadline || samples.length < 5) {
    const start = performance.now();
    await fn();
    samples.push(performance.now() - start);
  }
  samples.sort((a, b) => a - b);
  return { runs: samples.length, median: samples[samples.length >> 1], min: samples[0] };
}

const selected = Object.entries(benchmarks).filter(([name]) => !filter || name.includes(filter));
const budget = Number(process.env.BENCH_TOTAL_MS ?? 2500) / selected.length;
const rows: Array<{ benchmark: string; runs: number; 'median ms': number; 'min ms': number }> = [];
try {
  for (const [name, fn] of selected) {
    const { runs, median, min } = await measure(fn, budget);
    rows.push({ benchmark: name, runs, 'median ms': +median.toFixed(3), 'min ms': +min.toFixed(3) });
  }
} finally {
  await rm(tmp, { recursive: true, force: true });
}
console.table(rows);
