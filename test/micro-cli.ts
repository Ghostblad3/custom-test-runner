// CLI-level React unit-test benchmarks: generates tiny TSX projects and times `dist/cli.js run`.
// Covers startup, Vite transforms, worker launch and module loading, which test/micro.ts does not.
// Whole run stays under 5 s (needs a built dist/).
// Usage: pnpm bench:micro:cli [filter]   (BENCH_SAMPLES sets runs per scenario, default 2; each run is ~0.6 s)
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const exec = promisify(execFile);
const root = fileURLToPath(new URL('../', import.meta.url));
const cli = join(root, 'dist', 'cli.js');
const env = { ...process.env, NO_COLOR: '1', CI: 'true' };
const workspace = await mkdtemp(join(tmpdir(), 'micro-cli-'));

const reactTest = (index: number) => `
  import React, { useState } from 'react'
  import { fireEvent, render, screen } from '@testing-library/react'
  import { expect, test } from 'custom-test-runner'
  function Counter({ label }: { label: string }) {
    const [count, set] = useState(0)
    return <button onClick={() => set(count + 1)}>{label}: {count}</button>
  }
  test('renders and handles an event ${index}', () => {
    render(<Counter label="Count" />)
    const button = screen.getByRole('button', { name: 'Count: 0' })
    fireEvent.click(button)
    expect(button.textContent).toBe('Count: 1')
  })
`;
const nodeTest = (index: number) => `
  import { expect, test } from 'custom-test-runner'
  test('range ${index}', () => {
    const values: number[] = [1, 2, 3].map((n) => n * 2)
    expect(values).toEqual([2, 4, 6])
  })
`;

const scenarios = [
  { name: 'node: 8 ts files, no DOM', environment: 'node', files: 8, source: nodeTest, ext: 'ts' },
  { name: 'react + jsdom: 1 file', environment: 'jsdom', files: 1, source: reactTest, ext: 'tsx' },
  { name: 'react + happy-dom: 3 files', environment: 'happy-dom', files: 3, source: reactTest, ext: 'tsx' },
];

type Scenario = { name: string; environment: string; files: number; source: (index: number) => string; ext: string };

async function createProject({ name, environment, files, source, ext }: Scenario): Promise<string> {
  const project = join(workspace, name.replace(/\W+/g, '-'));
  await mkdir(join(project, 'node_modules', '@testing-library'), { recursive: true });
  for (const dependency of ['react', 'react-dom', 'jsdom', 'happy-dom', '@testing-library/react']) {
    await symlink(join(root, 'node_modules', dependency), join(project, 'node_modules', dependency), 'junction');
  }
  await symlink(root, join(project, 'node_modules', 'custom-test-runner'), 'junction');
  await writeFile(join(project, 'package.json'), '{"type":"module","private":true}');
  await writeFile(
    join(project, 'custom-test-runner.config.mjs'),
    `export default { test: { maxWorkers: 2, environment: ${JSON.stringify(environment)} } }\n`,
  );
  await Promise.all(
    Array.from({ length: files }, (_, i) => writeFile(join(project, `sample-${i}.test.${ext}`), source(i))),
  );
  return project;
}

async function runOnce(project: string, files: number): Promise<number> {
  const start = performance.now();
  const { stdout } = await exec(process.execPath, [cli, 'run'], { cwd: project, env });
  const elapsed = performance.now() - start;
  if (!new RegExp(`\\b${files} passed\\b`).test(stdout)) {
    throw new Error(`Expected ${files} passing tests:\n${stdout}`);
  }
  return elapsed;
}

const filter = process.argv[2];
const selected = scenarios.filter(({ name }) => !filter || name.includes(filter));
const sampleCount = Number(process.env.BENCH_SAMPLES ?? 2);
const rows: Array<{ benchmark: string; runs: number; 'median ms': number; 'min ms': number }> = [];
try {
  for (const scenario of selected) {
    const project = await createProject(scenario);
    const samples: number[] = [];
    for (let i = 0; i < sampleCount; i++) {
      samples.push(await runOnce(project, scenario.files));
    }
    samples.sort((a, b) => a - b);
    rows.push({
      benchmark: scenario.name,
      runs: samples.length,
      'median ms': Math.round(samples[samples.length >> 1]),
      'min ms': Math.round(samples[0]),
    });
  }
} finally {
  await rm(workspace, { recursive: true, force: true });
}
console.log(`Node ${process.version}; 2 workers`);
console.table(rows);
