// JS loop-style microbenchmarks. Usage: pnpm bench:micro:loops [filter]
//   BENCH_MS  sampling budget per case (default 300)
import { performance } from 'node:perf_hooks';

const budget = Number(process.env.BENCH_MS ?? 300);
const filter = process.argv[2];
let sink = 0;

type NumberArrayLoop = (values: number[]) => number;
type NumberObjectLoop = (values: Record<string, number>) => number;
type NumberMapLoop = (values: Map<string, number>) => number;

const loops: Record<string, NumberArrayLoop> = {
  'for-index': (a) => {
    let s = 0;
    for (let i = 0; i < a.length; i++) {
      s += a[i];
    }
    return s;
  },
  'for-index-cached': (a) => {
    let s = 0;
    for (let i = 0, n = a.length; i < n; i++) {
      s += a[i];
    }
    return s;
  },
  'for-reverse': (a) => {
    let s = 0;
    for (let i = a.length - 1; i >= 0; i--) {
      s += a[i];
    }
    return s;
  },
  'for-of': (a) => {
    let s = 0;
    for (const v of a) {
      s += v;
    }
    return s;
  },
  forEach: (a) => {
    let s = 0;
    a.forEach((v) => {
      s += v;
    });
    return s;
  },
  reduce: (a) => a.reduce((s, v) => s + v, 0),
  while: (a) => {
    let s = 0,
      i = 0;
    while (i < a.length) {
      s += a[i++];
    }
    return s;
  },
  'for-in': (a) => {
    let s = 0;
    for (const i in a) {
      s += a[i];
    }
    return s;
  },
  'entries-for-of': (a) => {
    let s = 0;
    for (const [, v] of a.entries()) {
      s += v;
    }
    return s;
  },
};

const objectLoops: Record<string, NumberObjectLoop> = {
  'Object.keys for-of': (o) => {
    let s = 0;
    for (const k of Object.keys(o)) {
      s += o[k];
    }
    return s;
  },
  'Object.keys for-index': (o) => {
    let s = 0;
    const k = Object.keys(o);
    for (let i = 0; i < k.length; i++) {
      s += o[k[i]];
    }
    return s;
  },
  'Object.entries for-of': (o) => {
    let s = 0;
    for (const [, v] of Object.entries(o)) {
      s += v;
    }
    return s;
  },
  'for-in': (o) => {
    let s = 0;
    for (const k in o) {
      s += o[k];
    }
    return s;
  },
};

const mapLoops: Record<string, NumberMapLoop> = {
  'Map for-of entries': (m) => {
    let s = 0;
    for (const [, v] of m) {
      s += v;
    }
    return s;
  },
  'Map values()': (m) => {
    let s = 0;
    for (const v of m.values()) {
      s += v;
    }
    return s;
  },
  'Map forEach': (m) => {
    let s = 0;
    m.forEach((v) => {
      s += v;
    });
    return s;
  },
};

function measure<T>(fn: (value: T) => number, input: T): number {
  for (let i = 0; i < 2000; i++) {
    sink += fn(input);
  } // warm-up
  let iterations = 0;
  const start = performance.now();
  let elapsed = 0;
  do {
    for (let i = 0; i < 1000; i++) {
      sink += fn(input);
    }
    iterations += 1000;
    elapsed = performance.now() - start;
  } while (elapsed < budget);
  return (elapsed * 1e6) / iterations;
}

function run<T>(title: string, cases: Record<string, (value: T) => number>, input: T): void {
  const rows: Array<[string, number]> = Object.entries(cases)
    .filter(([name]) => !filter || `${title} ${name}`.includes(filter))
    .map(([name, fn]) => [name, measure(fn, input)]);
  if (!rows.length) {
    return;
  }
  const best = Math.min(...rows.map(([, ns]) => ns));
  console.log(`\n${title}`);
  for (const [name, ns] of rows) {
    console.log(`  ${name.padEnd(24)} ${ns.toFixed(1).padStart(10)} ns/op  ${(ns / best).toFixed(2)}x`);
  }
}

for (const size of [3, 10, 100, 10000]) {
  run(
    `array (${size} items)`,
    loops,
    Array.from({ length: size }, (_, i) => i),
  );
}
for (const size of [5, 100]) {
  run(`object (${size} keys)`, objectLoops, Object.fromEntries(Array.from({ length: size }, (_, i) => [`k${i}`, i])));
  run(`map (${size} entries)`, mapLoops, new Map(Array.from({ length: size }, (_, i) => [`k${i}`, i])));
}
if (sink === 0.5) {
  console.log(sink);
}
