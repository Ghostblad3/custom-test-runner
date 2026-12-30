import { performance } from 'node:perf_hooks';

const calls = 52_800;
const rounds = 51;
const keys = Array.from({ length: 240 }, (_, index) => `__defineBenchmark_${index}`);
const target = {};
const originalPrevious = new Map();
const optimizedPrevious = new Map();

function original(key, value) {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, key);

  if (descriptor && !descriptor.configurable) {
    return;
  }

  originalPrevious.set(key, descriptor);
  Object.defineProperty(globalThis, key, { configurable: true, ...value });
}

function optimized(key, value) {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, key);

  if (descriptor && !descriptor.configurable) {
    return;
  }

  optimizedPrevious.set(key, descriptor);
  value.configurable = true;
  Object.defineProperty(globalThis, key, value);
}

function run(fn) {
  for (let index = 0; index < calls; index++) {
    const key = keys[index % keys.length];
    const value = index % 60 < 4 ? { value: target, writable: true } : { get: () => target, set: () => {} };

    fn(key, value);
  }
}

function sample(fn) {
  const start = performance.now();
  run(fn);
  return performance.now() - start;
}

for (let round = 0; round < 5; round++) {
  run(original);
  run(optimized);
}

const samples = { original: Array.from({ length: rounds }), optimized: Array.from({ length: rounds }) };

try {
  for (let round = 0; round < rounds; round++) {
    if (round % 2) {
      samples.optimized[round] = sample(optimized);
      samples.original[round] = sample(original);
    } else {
      samples.original[round] = sample(original);
      samples.optimized[round] = sample(optimized);
    }
  }
} finally {
  for (const key of keys) {
    Reflect.deleteProperty(globalThis, key);
  }
}

function median(values) {
  values.sort((a, b) => a - b);
  return values[values.length >> 1];
}

const originalMs = median(samples.original);
const optimizedMs = median(samples.optimized);

console.log(`Node ${process.version}; ${calls.toLocaleString()} calls per sample; ${rounds} measured samples`);
console.table([
  {
    implementation: 'original',
    'median ms': +originalMs.toFixed(3),
    'ns/call': Math.round((originalMs * 1e6) / calls),
  },
  {
    implementation: 'optimized',
    'median ms': +optimizedMs.toFixed(3),
    'ns/call': Math.round((optimizedMs * 1e6) / calls),
  },
]);
const savedMs = originalMs - optimizedMs;
const improvement = (savedMs / originalMs) * 100;
console.log(`Difference: ${savedMs.toFixed(3)} ms saved (${improvement.toFixed(1)}%)`);
