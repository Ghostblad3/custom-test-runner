import { join } from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { ResolverFactory } from 'oxc-resolver';

const root = fileURLToPath(new URL('../', import.meta.url)).replace(/\/$/, '');
const indexFile = fileURLToPath(new URL('../src/index.ts', import.meta.url));
const workerFile = join(root, 'src/worker.ts');
const oxc = new ResolverFactory({
  alias: { vitest: [indexFile] },
  conditionNames: ['node', 'import'],
  extensions: ['.js', '.ts', '.json', '.node'],
  extensionAlias: { '.js': ['.ts', '.js'] },
  tsconfig: 'auto',
});

function median(values) {
  values.sort((a, b) => a - b);
  return values[Math.floor(values.length / 2)];
}

function measure(name, iterations, fn) {
  for (let i = 0; i < 1000; i++) {
    fn();
  }

  const samples = Array.from({ length: 11 });
  for (let sample = 0; sample < 11; sample++) {
    const start = performance.now();
    for (let i = 0; i < iterations; i++) {
      fn();
    }
    samples[sample] = ((performance.now() - start) * 1e6) / iterations;
  }

  return { benchmark: name, median_ns: Math.round(median(samples)), iterations };
}

function nodeAlias(specifier) {
  if (specifier === 'vitest') {
    return { url: new URL(`file://${indexFile}`).href, format: 'module', shortCircuit: true };
  }
  return undefined;
}

const cases = [
  measure('alias: Node callback', 100_000, () => nodeAlias('vitest')),
  measure('alias: Oxc resolver', 100_000, () => oxc.sync(root, 'vitest')),
  measure('package: Node import.meta.resolve', 100_000, () => import.meta.resolve('vite')),
  measure('package: Oxc resolver', 10_000, () => oxc.sync(root, 'vite')),
  measure('relative: Node import.meta.resolve', 100_000, () =>
    import.meta.resolve('./environment.js', new URL('./src/worker.ts', import.meta.url)),
  ),
  measure('relative: Oxc resolver', 10_000, () => oxc.resolveFileSync(workerFile, './environment.js')),
];

console.log(`Node ${process.version}; oxc-resolver ${oxc.constructor.name}`);
console.table(
  cases.map(({ benchmark, median_ns, iterations }) => ({
    benchmark,
    'median ns/op': median_ns,
    iterations,
  })),
);
