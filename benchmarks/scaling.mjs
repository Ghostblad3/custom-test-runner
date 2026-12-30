import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { availableParallelism, tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { parseArgs, promisify } from 'node:util';

const exec = promisify(execFile);
const root = resolve(import.meta.dirname, '..');
const { values } = parseArgs({
  options: {
    workers: { type: 'string', default: '1,2,4,8' },
    files: { type: 'string', default: '1,32' },
    samples: { type: 'string', default: '3' },
    environment: { type: 'string', default: 'node' },
    cli: { type: 'string', default: join(root, 'dist/cli.js') },
    output: { type: 'string' },
  },
});

function positiveInt(value) {
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number < 1) {
    throw new Error(`Expected a positive integer: ${value}`);
  }
  return number;
}

const workers = [...new Set(values.workers.split(',').map(positiveInt))];
const files = [...new Set(values.files.split(',').map(positiveInt))];
const samples = positiveInt(values.samples);
const environment = values.environment;
if (!['node', 'jsdom', 'happy-dom'].includes(environment)) {
  throw new Error(`Unsupported environment: ${environment}`);
}
const cli = resolve(values.cli);
const workspace = await mkdtemp(join(tmpdir(), 'runner-scaling-'));
const runs = [];
let sequence = 0;

async function measure(scenario, sample, cacheDir) {
  const prefix = join(workspace, `run-${sequence++}`);
  const { stdout, stderr } = await exec(
    '/usr/bin/time',
    [
      '-f',
      '%e %U %S %M',
      '-o',
      `${prefix}.time`,
      process.execPath,
      cli,
      'run',
      '--root',
      join(workspace, `files-${scenario.files}`),
      '--environment',
      environment,
      '--maxWorkers',
      String(scenario.workers),
    ],
    {
      env: {
        ...process.env,
        CI: 'true',
        NO_COLOR: '1',
        LC_ALL: 'C',
        NODE_OPTIONS: '',
        NODE_DISABLE_COMPILE_CACHE: '',
        NODE_COMPILE_CACHE: cacheDir,
        SCALING_ISOLATE: String(scenario.isolate),
      },
      timeout: 120_000,
      maxBuffer: 8 * 1024 * 1024,
    },
  );
  const counts = /^(\d+) passed, (\d+) failed, (\d+) skipped, (\d+) todo$/m.exec(stdout);
  if (!counts || counts.slice(1).join('/') !== `${scenario.files}/0/0/0`) {
    throw new Error(`Unexpected results:\n${stdout}\n${stderr}`);
  }
  const timing = (await readFile(`${prefix}.time`, 'utf8')).trim().split(/\s+/).map(Number);
  if (timing.length !== 4 || !timing.every(Number.isFinite)) {
    throw new Error('Invalid GNU time measurements');
  }
  const [wall, user, system, rssKiB] = timing;
  return { ...scenario, sample, wall, cpu: user + system, rssMiB: rssKiB / 1024 };
}

function median(numbers) {
  const sorted = numbers.toSorted((a, b) => a - b);
  return (sorted[Math.floor((sorted.length - 1) / 2)] + sorted[Math.floor(sorted.length / 2)]) / 2;
}

try {
  for (const count of files) {
    const project = join(workspace, `files-${count}`);
    await mkdir(join(project, 'node_modules'), { recursive: true });
    await symlink(resolve(cli, '../..'), join(project, 'node_modules/custom-test-runner'), 'junction');
    if (environment !== 'node') {
      await symlink(join(root, 'node_modules', environment), join(project, 'node_modules', environment), 'junction');
    }
    await writeFile(join(project, 'package.json'), '{"type":"module","private":true}');
    await writeFile(
      join(project, 'custom-test-runner.config.mjs'),
      `export default { test: process.env.SCALING_ISOLATE === 'vm' ? { isolate: false, vm: true } : { isolate: process.env.SCALING_ISOLATE === 'true' } }\n`,
    );
    for (let index = 0; index < count; index++) {
      await writeFile(
        join(project, `sample-${index}.test.ts`),
        `
import { expect, test } from 'custom-test-runner'
test('range ${index}', () => {
  const values: number[] = [1, 2, 3].map(n => n * 2)
  expect(values).toEqual([2, 4, 6])
  ${
    environment === 'node'
      ? ''
      : `
  const element = document.createElement('button')
  element.textContent = 'hello'
  document.body.appendChild(element)
  expect(document.body.textContent).toBe('hello')
  element.remove()
  `
  }
})
`,
      );
    }
  }

  const scenarios = files.flatMap((count) =>
    workers.flatMap((workerCount) =>
      [true, 'vm', false].map((isolate) => ({ files: count, workers: workerCount, isolate })),
    ),
  );
  // Each scenario shares one compile cache, filled by an untimed run before its samples (this also warms the DOM bundle).
  const cacheFor = (scenario) => join(workspace, `cache-${scenario.files}-${scenario.workers}-${scenario.isolate}`);
  for (const scenario of scenarios) {
    await measure(scenario, -1, cacheFor(scenario));
  }
  for (let sample = 0; sample < samples; sample++) {
    for (const scenario of sample % 2 ? scenarios.toReversed() : scenarios) {
      const run = await measure(scenario, sample, cacheFor(scenario));
      runs.push(run);
      console.error(JSON.stringify(run));
    }
  }
  const summary = scenarios.map((scenario) => {
    const selected = runs.filter(
      (run) => run.files === scenario.files && run.workers === scenario.workers && run.isolate === scenario.isolate,
    );
    return Object.assign({}, scenario, {
      wall: median(selected.map((run) => run.wall)),
      min: Math.min(...selected.map((run) => run.wall)),
      max: Math.max(...selected.map((run) => run.wall)),
      cpu: median(selected.map((run) => run.cpu)),
      rssMiB: median(selected.map((run) => run.rssMiB)),
    });
  });
  const report = {
    date: new Date().toISOString(),
    node: process.version,
    cpus: availableParallelism(),
    cli,
    environment,
    samples,
    summary,
    runs,
  };
  if (values.output) {
    await writeFile(resolve(values.output), `${JSON.stringify(report, null, 2)}\n`);
  }
  console.table(summary);
} finally {
  await rm(workspace, { recursive: true, force: true });
}
