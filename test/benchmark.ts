import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const exec = promisify(execFile);
const root = fileURLToPath(new URL('../', import.meta.url));
const vitest = process.env.BASELINE_VITEST;
if (!vitest) {
  throw new Error('Set BASELINE_VITEST to Vitest’s CLI in a separate checkout');
}
const baseline = resolve(vitest);
const custom = join(root, 'dist', 'cli.js');
const runs = Number(process.env.BENCH_RUNS ?? 7);
if (!Number.isSafeInteger(runs) || runs < 3) {
  throw new Error('BENCH_RUNS must be an integer >= 3');
}
const workers = 2;
const env = { ...process.env, NO_COLOR: '1', CI: 'true' };
const workspace = await mkdtemp(join(tmpdir(), 'custom-test-benchmark-'));

async function createSuite(
  directory: string,
  runner: 'custom-test-runner' | 'vitest',
  count: number,
  environment: string,
) {
  const project = join(workspace, directory, runner);
  await mkdir(join(project, 'node_modules', '@testing-library'), { recursive: true });
  for (const dep of ['react', 'react-dom', 'jsdom', 'happy-dom', '@testing-library/react']) {
    await symlink(join(root, 'node_modules', dep), join(project, 'node_modules', dep), 'junction');
  }
  await symlink(root, join(project, 'node_modules', 'custom-test-runner'), 'junction');
  await symlink(join(baseline, '..'), join(project, 'node_modules', 'vitest'), 'junction');
  await writeFile(join(project, 'package.json'), '{"type":"module","private":true}');
  const configName = runner === 'vitest' ? 'vitest.config.mjs' : 'custom-test-runner.config.mjs';
  await writeFile(
    join(project, configName),
    `export default { test: { maxWorkers: ${workers}, environment: ${JSON.stringify(environment)} } }\n`,
  );
  await Promise.all(
    Array.from({ length: count }, (_, i) =>
      writeFile(
        join(project, `sample-${i}.test.${environment === 'node' ? 'ts' : 'tsx'}`),
        environment === 'node'
          ? `
      import { expect, test } from '${runner}'
      test('range', () => {
        const values: number[] = [1, 2, 3].map(n => n * 2)
        expect(values).toEqual([2, 4, 6])
        expect(values).toHaveLength(3)
      })
    `
          : `
      import React, { useState } from 'react'
      import { fireEvent, render, screen } from '@testing-library/react'
      import { expect, test } from '${runner}'
      function Counter() {
        const [count, set] = useState(0)
        return <button onClick={() => set(count + 1)}>Count: {count}</button>
      }
      test('renders and handles an event', () => {
        render(<Counter />)
        const button = screen.getByRole('button', { name: 'Count: 0' })
        fireEvent.click(button)
        expect(button.textContent).toBe('Count: 1')
      })
    `,
      ),
    ),
  );
  return project;
}

async function measure(cli: string, cwd: string, count: number): Promise<number> {
  const args = ['run'];
  if (cli === baseline) {
    args.push('--reporter=verbose');
  }
  const start = performance.now();
  const { stdout, stderr } = await exec(process.execPath, [cli, ...args], { cwd, env });
  const elapsed = performance.now() - start;
  if (!new RegExp(`\\b${count} passed\\b`).test(stdout)) {
    throw new Error(`Benchmark did not report ${count} passing tests:\n${stdout}\n${stderr}`);
  }
  return elapsed;
}

function stats(samples: number[]): { median: number; min: number; max: number } {
  const times = [...samples].sort((a, b) => a - b);
  return {
    median: (times[Math.floor((times.length - 1) / 2)] + times[Math.ceil((times.length - 1) / 2)]) / 2,
    min: times[0]!,
    max: times.at(-1)!,
  };
}

const workloads: Array<[string, number, string]> = [
  ['startup-ts', 1, 'node'],
  ['node-100', 100, 'node'],
  ['react-jsdom', 20, 'jsdom'],
  ['react-happy-dom', 20, 'happy-dom'],
];

try {
  const version = await exec(process.execPath, [baseline, '--version'], { env });
  console.log(`Node ${process.version}; ${version.stdout.trim()}; ${workers} workers; ${runs} samples each`);
  for (const [label, count, environment] of workloads) {
    const [customProject, baselineProject] = await Promise.all([
      createSuite(label, 'custom-test-runner', count, environment),
      createSuite(label, 'vitest', count, environment),
    ]);
    await measure(custom, customProject, count);
    await measure(baseline, baselineProject, count);
    const customSamples: number[] = [];
    const baselineSamples: number[] = [];
    const a = async () => customSamples.push(await measure(custom, customProject, count));
    const b = async () => baselineSamples.push(await measure(baseline, baselineProject, count));
    for (let i = 0; i < runs; i++) {
      for (const measureVersion of i % 2 ? [b, a] : [a, b]) {
        await measureVersion();
      }
    }
    const candidate = stats(customSamples);
    const reference = stats(baselineSamples);
    const pass = candidate.median <= reference.median;
    const summary = ({ median, min, max }: { median: number; min: number; max: number }) =>
      `${median.toFixed(1)} ms [${min.toFixed(1)}–${max.toFixed(1)}]`;
    console.log(`${label}: custom ${summary(candidate)}; baseline ${summary(reference)}; ${pass ? 'PASS' : 'FAIL'}`);
    if (!pass) {
      process.exitCode = 1;
    }
  }
} finally {
  await rm(workspace, { recursive: true, force: true });
}
