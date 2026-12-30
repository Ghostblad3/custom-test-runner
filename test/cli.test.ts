import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { test, type TestContext } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { createContext, Script } from 'node:vm';
import { compileModule } from '../dist/runtime/vm-compiler.js';

const exec = promisify(execFile);
const root = fileURLToPath(new URL('../', import.meta.url));
const cli = join(root, 'dist', 'cli.js');

async function fixture(t: TestContext, files: Record<string, string>) {
  const cwd = await mkdtemp(join(root, '.fixture-'));
  t.after(() => rm(cwd, { force: true, recursive: true }));
  for (const [file, contents] of Object.entries(files)) {
    const path = join(cwd, file);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, contents);
  }
  const runWithEnv = (env: NodeJS.ProcessEnv, ...args: string[]) =>
    exec(process.execPath, [cli, 'run', ...args], {
      cwd,
      env: { ...process.env, NO_COLOR: '1', ...env },
    });
  return { cwd, run: (...args: string[]) => runWithEnv({}, ...args), runWithEnv };
}

test('polls thrown errors and pending promises with real and fake timers', async (t) => {
  const { run } = await fixture(t, {
    'wait.test.ts': `
      import { expect, test, vi } from 'custom-test-runner'
      test('retries rejections and returns even a falsy value', async () => {
        let attempts = 0
        const result = await vi.waitFor(async () => {
          if (++attempts < 3) throw new Error('not ready')
          return false
        }, { interval: 1 })
        expect(result).toBe(false)
        const reason = new Error('still not ready')
        await expect(vi.waitFor(() => { throw reason }, 10)).rejects.toBe(reason)
        await expect(vi.waitFor(() => new Promise(() => {}), 10)).rejects.toThrow('10 ms')
      })
      test('advances fake timers even while the callback is pending', async () => {
        vi.useFakeTimers()
        try {
          const callback = vi.fn(() => new Promise(resolve => setTimeout(resolve, 20, 'ready')))
          await expect(vi.waitFor(callback, { interval: 5 })).resolves.toBe('ready')
          expect(callback).toHaveBeenCalledTimes(1)
        } finally {
          vi.useRealTimers()
        }
      })
    `,
  });
  const { stdout, stderr } = await run();
  assert.equal(stderr, '');
  assert.match(stdout, /2 passed, 0 failed/);
});

test('passes intact rows and test context to .for and resets per-attempt state', async (t) => {
  const { cwd, run } = await fixture(t, {
    'custom-test-runner.config.ts': `export default { test: { clearMocks: true } }`,
    'attempts.test.ts': `
      import { afterAll, afterEach, beforeEach, expect, it, vi } from 'custom-test-runner'
      const seen = []
      const spy = vi.fn(() => 'implementation')
      beforeEach(() => {
        expect(spy).not.toHaveBeenCalled()
        expect(spy()).toBe('implementation')
      })
      afterEach(() => seen.push('after'))
      let attempts = 0
      it('retries', { retry: 1 }, ({ onTestFinished }) => {
        ++attempts
        expect.assertions(4)
        onTestFinished(() => seen.push('cleanup'))
        expect(attempts).toMatchSnapshot()
        expect(attempts).toBe(2)
      })
      it.for([[1, 2]])('row %#', (row, { onTestFinished }) => {
        expect(row).toEqual([1, 2])
        onTestFinished(() => seen.push('row cleanup'))
      })
      it.for([{ name: 'object' }])('$name', (row) => {
        expect(row).haveOwnProperty('name')
      })
      afterAll(() => expect(seen).toEqual([
        'after', 'cleanup', 'after', 'cleanup', 'after', 'row cleanup', 'after',
      ]))
    `,
  });
  const { stdout, stderr } = await run('-u');
  assert.equal(stderr, '');
  assert.match(stdout, /passed attempts.test.ts > row 0/);
  assert.match(stdout, /passed attempts.test.ts > object/);
  assert.match(stdout, /3 passed, 0 failed/);
  assert.deepEqual(JSON.parse(await readFile(join(cwd, '__snapshots__/attempts.test.ts.snap'), 'utf8')), {
    'retries 1': '2',
  });
});

test('shares fetch constructors with Node without breaking abortable DOM listeners', async (t) => {
  const { run } = await fixture(t, {
    'headers.test.ts': `
      // @vitest-environment jsdom
      import { expect, test } from 'vitest'
      test('recognizes native response headers and uses signals in both APIs', () => {
        const headers = new Response(null, { headers: { authorization: 'test' } }).headers
        expect(headers).toBeInstanceOf(window.Headers)
        expect(Object.fromEntries(headers)).toEqual({ authorization: 'test' })
        const controller = new AbortController()
        const request = new Request('http://localhost/', { signal: controller.signal })
        const element = document.createElement('button')
        let calls = 0
        element.addEventListener('click', () => calls++, { signal: controller.signal })
        element.click()
        controller.abort('done')
        element.click()
        expect(calls).toBe(1)
        expect(request.signal.reason).toBe('done')
      })
    `,
  });
  assert.match((await run('--vitest-alias')).stdout, /1 passed, 0 failed/);
});

for (const environment of ['jsdom', 'happy-dom']) {
  test(`delivers BroadcastChannel messages under the ${environment} environment with Vitest aliased`, async (t) => {
    // Node creates MessageEvent on the first message and extends the global Event at that moment. A DOM Event
    // installed first made every delivery throw "The event argument must be an instance of Event".
    const { run } = await fixture(t, {
      'broadcast.test.ts': `
        import { expect, it } from 'vitest'
        it('delivers a BroadcastChannel message', async () => {
          const a = new BroadcastChannel('x')
          const b = new BroadcastChannel('x')
          const got = new Promise((resolve) => { b.onmessage = (e) => resolve(e.data) })
          a.postMessage('hi')
          expect(await got).toBe('hi')
          a.close()
          b.close()
        })
      `,
    });
    const { stdout, stderr } = await run('--environment', environment, '--vitest-alias');
    assert.equal(stderr, '');
    assert.match(stdout, /1 passed, 0 failed/);
  });
}

test('reads static Vitest snapshots, preserves their format on update, and rejects expressions', async (t) => {
  const header = '// Vitest Snapshot v1, https://vitest.dev/guide/snapshot.html\n\n';
  const snapshot = '__snapshots__/external.test.ts.snap';
  const original = header + 'exports[`legacy > value 1`] = `\n{\n  "named": [Function],\n}\n`;\n';
  const { cwd, run } = await fixture(t, {
    'vm.config.mjs': 'export default { test: { isolate: false, vm: true } }',
    'external.test.ts': `
      import { expect, test } from 'vitest'
      test('legacy', () => expect({ named() {} }).toMatchSnapshot('value'))
    `,
    [snapshot]: original,
  });
  const path = join(cwd, snapshot);
  assert.match((await run('--vitest-alias')).stdout, /1 passed, 0 failed/);
  assert.match((await run('--vitest-alias', '--config', 'vm.config.mjs')).stdout, /1 passed, 0 failed/);
  assert.equal(await readFile(path, 'utf8'), original);
  await writeFile(path, original.replace('[Function]', 'old value'));
  await run('--vitest-alias', '-u');
  assert.ok((await readFile(path, 'utf8')).startsWith(header));
  assert.match((await run('--vitest-alias')).stdout, /1 passed, 0 failed/);
  await writeFile(path, header + 'exports[`legacy > value 1`] = `${process.exit(0)}`;\n');
  await assert.rejects(
    run('--vitest-alias'),
    (error: { code: number; stderr: string }) => error.code === 1 && /Unsupported snapshot entry/.test(error.stderr),
  );
});

test('uses native CommonJS interop for generated ESM bundles imported by file URL', async (t) => {
  const { run } = await fixture(t, {
    'custom-test-runner.config.ts': `export default { ssr: { noExternal: true } }`,
    'import.test.ts': `
      import { expect, test } from 'vitest'
      test('native file URL', async () => {
        const url = new URL('./generated.mjs', import.meta.url)
        expect((await import(url.href)).default).toBe('native')
      })
    `,
    'generated.mjs': `import cjs from 'fixture-cjs'; export default cjs.value`,
    'node_modules/fixture-cjs/package.json': '{"main":"index.js"}',
    'node_modules/fixture-cjs/index.js': `module.exports = { value: 'native' }`,
  });
  const { stdout } = await run('--vitest-alias');
  assert.match(stdout, /1 passed, 0 failed/);
});

test('only skips Vite transforms for file URLs explicitly listed in ssr.external', async (t) => {
  const { run, runWithEnv } = await fixture(t, {
    'package.json': '{"type":"module"}',
    'custom-test-runner.config.ts': `
      export default {
        test: process.env.TEST_VM ? { isolate: false, vm: true } : { isolate: true },
        ssr: { external: [new URL('./generated.js', import.meta.url).href] },
        plugins: [{
          name: 'replace-fixture',
          transform(code, id) {
            if (id.endsWith('/generated.js') || id.endsWith('/local.js')) {
              return code.replace('original', 'transformed')
            }
          },
        }],
      }
    `,
    'import.test.ts': `
      import { expect, test } from 'custom-test-runner'
      test('native and transformed file URLs', async () => {
        const generated = new URL('./generated.js', import.meta.url)
        const local = new URL('./local.js', import.meta.url)
        expect((await import(generated.href)).default).toBe('original')
        expect((await import(generated.href)).bytes).toBeInstanceOf(Uint8Array)
        expect((await import(local.href)).default).toBe('transformed')
      })
    `,
    'generated.js': `export default 'original'; export const bytes = Buffer.from('native')`,
    'local.js': `export default 'original'`,
  });
  assert.match((await run()).stdout, /1 passed, 0 failed/);
  assert.match((await runWithEnv({ TEST_VM: '1' })).stdout, /1 passed, 0 failed/);
});

test('allows native Vite dependencies without falling back from the shared VM context', async (t) => {
  const { run } = await fixture(t, {
    'package.json': '{"type":"module"}',
    'custom-test-runner.config.ts': `
      export default {
        test: { isolate: false, vm: true, vmNative: true },
        ssr: { external: [new URL('./generated.mjs', import.meta.url).href] },
      }
    `,
    'generated.mjs': `export { createServer } from 'vite'`,
    'required.mjs': `export const value = 'esm'`,
    'compiled.cjs': `throw new Error('the custom extension hook was not used')`,
    'a.test.ts': `
      import { createRequire } from 'node:module'
      import { expect, test } from 'custom-test-runner'
      const require = createRequire(import.meta.url)
      test('runs Vite and compiles custom CommonJS in the VM', async () => {
        const { createServer } = await import(new URL('./generated.mjs', import.meta.url).href)
        const server = await createServer({ configFile: false, server: { middlewareMode: true, ws: false } })
        await server.close()

        require.extensions['.cjs'] = (module, filename) => {
          module._compile('module.exports = { value: require("./required.mjs").value }', filename)
        }
        expect(require('./compiled.cjs')).toStrictEqual({ value: 'esm' })
        process.__vmNativeWorker = true
        globalThis.__vmNativeFile = true
      })
    `,
  });

  assert.match((await run('--maxWorkers', '1')).stdout, /1 passed, 0 failed/);
});

test('runs every file of a worker in one shared VM context with isolate false and vm true', async (t) => {
  const { run } = await fixture(t, {
    'custom-test-runner.config.ts': `export default { test: { isolate: false, vm: true } }`,
    'a.test.ts': `
      import { runInThisContext } from 'node:vm'
      import { expect, test } from 'custom-test-runner'
      test('runs outside the worker global and leaves state behind', () => {
        expect(runInThisContext('globalThis')).not.toBe(globalThis)
        globalThis.__sharedAcrossFiles = 1
      })
    `,
    'b.test.ts': `
      import { runInThisContext } from 'node:vm'
      import { expect, test } from 'custom-test-runner'
      test('sees the state of the previous file in the same context', () => {
        expect(runInThisContext('globalThis')).not.toBe(globalThis)
        expect(globalThis.__sharedAcrossFiles).toBe(1)
        expect(runInThisContext('globalThis.__sharedAcrossFiles')).toBeUndefined()
      })
    `,
  });

  assert.match((await run('--maxWorkers', '1')).stdout, /2 passed, 0 failed/);
});

test('rejects vm with isolate true', async (t) => {
  const { run } = await fixture(t, {
    'custom-test-runner.config.ts': `export default { test: { isolate: true, vm: true } }`,
    'a.test.ts': `import { test } from 'custom-test-runner'\ntest('a', () => {})`,
  });

  await assert.rejects(run(), /vm requires isolate: false/);
});

test('collects nested asynchronous suites after the test module initializes', async (t) => {
  const { run } = await fixture(t, {
    'suites.test.ts': `
      import { describe, expect, test } from 'custom-test-runner'
      describe('outer', async () => {
        await Promise.resolve()
        describe('inner', () => {
          for (const value of values) test(value, () => expect(value).toBe('registered'))
        })
      })
      const values = ['registered']
    `,
  });
  const { stdout, stderr } = await run();
  assert.equal(stderr, '');
  assert.match(stdout, /passed suites\.test\.ts > outer > inner > registered/);
  assert.match(stdout, /1 passed, 0 failed/);
});

test('supports Vitest spy aliases, inline snapshot formatting, and node export conditions', async (t) => {
  const { run } = await fixture(t, {
    'custom-test-runner.config.ts': `
      export default {
        ssr: { resolve: { conditions: ['custom'], externalConditions: ['custom'] } },
        test: { vitestAlias: true },
      }
    `,
    'node_modules/node-export/package.json': '{"type":"module","exports":{"node":"./index.js"}}',
    'node_modules/node-export/index.js': `export default 'node'`,
    'compat.test.ts': `
      import { expect, test, vi } from 'vitest'
      import target from 'node-export'
      test('matches Vitest snapshot formatting and aliases', () => {
        const spy = vi.fn()
        expect(spy).not.toBeCalled()
        spy(target)
        expect(spy).toBeCalled()
        expect(spy).toBeCalledWith('node')
        expect(function named() {}).toMatchInlineSnapshot('[Function]')
        expect('"quoted"').toMatchInlineSnapshot(${JSON.stringify('""quoted""')})
        expect(/a+b/).toMatchInlineSnapshot(${JSON.stringify('/a\\+b/')})
        expect(() => { throw new Error('test error') }).toThrowErrorMatchingInlineSnapshot('[Error: test error]')
      })
    `,
  });
  const { stdout, stderr } = await run();
  assert.equal(stderr, '');
  assert.match(stdout, /1 passed, 0 failed/);
});

test('bounds live isolated workers and gives every worker exactly one file', async (t) => {
  const { cwd, runWithEnv } = await fixture(t, {
    'track-workers.mjs': `
      import threads from 'node:worker_threads'
      import { syncBuiltinESMExports } from 'node:module'
      import { writeFileSync } from 'node:fs'
      if (threads.isMainThread) {
        let live = 0
        let peak = 0
        const runs = []
        threads.Worker = class extends threads.Worker {
          constructor(filename, options) {
            super(filename, options)
            if (filename.href !== ${JSON.stringify(new URL('../dist/runtime/worker.js', import.meta.url).href)}) return
            const files = []
            runs.push(files)
            peak = Math.max(peak, ++live)
            this.once('exit', () => --live)
            const postMessage = this.postMessage
            this.postMessage = function(message, ...args) {
              if (message.kind === 'run') files.push(message.file)
              return postMessage.call(this, message, ...args)
            }
          }
        }
        syncBuiltinESMExports()
        process.on('exit', () => writeFileSync('workers.json', JSON.stringify({ live, peak, runs })))
      }
    `,
    ...Object.fromEntries(
      Array.from({ length: 12 }, (_, index) => [
        `sample-${index}.test.ts`,
        `
        import { expect, test } from 'custom-test-runner'
        test('fresh global', async () => {
          expect(globalThis.visited).toBeUndefined()
          globalThis.visited = true
          await new Promise(resolve => setTimeout(resolve, 10))
        })
      `,
      ]),
    ),
  });
  for (const [environment, workers, single] of [
    ['node', 1, false],
    ['node', 4, false],
    ['jsdom', 8, false],
    ['jsdom', 8, true],
  ] as [string, number, boolean][]) {
    await t.test(`${environment}, ${workers} workers, ${single ? 1 : 12} files`, async () => {
      const count = single ? 1 : 12;
      const { stdout, stderr } = await runWithEnv(
        { NODE_OPTIONS: `--import=${JSON.stringify(join(cwd, 'track-workers.mjs'))}` },
        '--environment',
        environment,
        '--maxWorkers',
        String(workers),
        ...(single ? ['sample-0.test.ts'] : []),
      );
      assert.equal(stderr, '');
      assert.match(stdout, new RegExp(`${count} passed, 0 failed, 0 skipped, 0 todo`));
      const { live, peak, runs } = JSON.parse(await readFile(join(cwd, 'workers.json'), 'utf8')) as {
        live: number;
        peak: number;
        runs: string[][];
      };
      assert.equal(live, 0);
      assert.ok(peak > 0 && peak <= Math.min(workers, count), `peak live workers: ${peak}`);
      assert.equal(runs.length, count);
      assert.ok(runs.every((files) => files.length === 1));
      assert.equal(new Set(runs.flat()).size, count);
    });
  }
});

test('re-evaluates modules evicted after a mocking file in a reused worker', async (t) => {
  const { run } = await fixture(t, {
    'custom-test-runner.config.ts': `export default { test: { isolate: false } }`,
    'dep.ts': `
      export const state = { reads: 0 }
      export function read() { return ++state.reads }
    `,
    'other.ts': `export const value = 'real'`,
    'a.test.ts': `
      import { expect, test, vi } from 'custom-test-runner'
      vi.mock('./other', () => ({ value: 'mock' }))
      import { read } from './dep'
      import { value } from './other'
      test('mocks a module and uses the dependency', () => {
        expect(value).toBe('mock')
        expect(read()).toBe(1)
        expect(read()).toBe(2)
      })
    `,
    'b.test.ts': `
      import { expect, test } from 'custom-test-runner'
      import { read } from './dep'
      import { value } from './other'
      test('gets a fresh dependency and the real module again', () => {
        expect(value).toBe('real')
        expect(read()).toBe(1)
      })
    `,
  });

  assert.match((await run('--maxWorkers', '1')).stdout, /2 passed, 0 failed/);
});

test('prefetches imports ahead of a worker and keeps one module instance per worker', async (t) => {
  const { runWithEnv } = await fixture(t, {
    'custom-test-runner.config.ts': `export default { test: { isolate: false } }`,
    'leaf.ts': `export const state = { count: 0 }`,
    'shared.ts': `
      import { state } from './leaf'
      export function bump() { return ++state.count }
    `,
    'a.test.ts': `
      import { expect, test } from 'custom-test-runner'
      import { bump } from './shared'
      test('first file bumps the shared leaf', () => { expect(bump()).toBe(1) })
    `,
    'b.test.ts': `
      import { expect, test } from 'custom-test-runner'
      import { bump } from './shared'
      import { state } from './leaf'
      test('second file sees the same leaf instance', () => {
        expect(bump()).toBe(2)
        expect(state.count).toBe(2)
      })
    `,
  });
  const { stdout, stderr } = await runWithEnv({ CTR_WORKER_STATS: '1' }, '--maxWorkers', '1');

  assert.match(stdout, /2 passed, 0 failed/);
  const stats = JSON.parse(stderr.match(/\[ctr-worker-stats\] (.*)/)![1]!);
  assert.ok(stats.prefetched > 0, 'the parent should prefetch imports ahead of the worker');
});

test('shares the environment and dependency cache only with test.isolate disabled', async (t) => {
  const { runWithEnv } = await fixture(t, {
    'shared.config.ts': `export default {
      test: { isolate: false, environment: 'jsdom', setupFiles: ['./setup.ts', './setup.cjs'] },
    }`,
    'isolated.config.ts': `
      import base from './shared.config.ts'
      export default { test: { ...base.test, isolate: true } }
    `,
    'dep.ts': `export const counter = { value: 0 }`,
    'setup.ts': `
      import { beforeEach } from 'custom-test-runner'
      globalThis.setupCount = (globalThis.setupCount ?? 0) + 1
      beforeEach(() => { globalThis.hookCount = (globalThis.hookCount ?? 0) + 1 })
    `,
    'setup.cjs': `globalThis.cjsSetupCount = (globalThis.cjsSetupCount ?? 0) + 1`,
    'a.test.ts': `
      import { threadId } from 'node:worker_threads'
      import { expect, test } from 'custom-test-runner'
      import { counter } from './dep'
      test('writes shared state', () => {
        expect(globalThis.setupCount).toBe(1)
        expect(globalThis.cjsSetupCount).toBe(1)
        globalThis.firstThread = threadId
        document.body.textContent = 'from first file'
        counter.value++
      })
    `,
    'b.test.ts': `
      import { threadId } from 'node:worker_threads'
      import { expect, test } from 'custom-test-runner'
      import { counter } from './dep'
      test('observes state with exactly one hook for this file', () => {
        const shared = process.env.SHARED === 'yes'
        expect(globalThis.firstThread === threadId).toBe(shared)
        expect(document.body.textContent).toBe(shared ? 'from first file' : '')
        expect(counter.value).toBe(shared ? 1 : 0)
        const count = shared ? 2 : 1
        expect(globalThis.setupCount).toBe(count)
        expect(globalThis.cjsSetupCount).toBe(count)
        expect(globalThis.hookCount).toBe(count)
      })
    `,
    'c.test.ts': `
      // @vitest-environment node
      import { expect, test } from 'custom-test-runner'
      test('does not reuse a worker with a different environment', () => {
        expect(typeof document).toBe('undefined')
        expect(globalThis.setupCount).toBe(1)
      })
    `,
  });
  for (const [config, shared] of [
    ['shared.config.ts', 'yes'],
    ['isolated.config.ts', 'no'],
  ]) {
    const { stdout, stderr } = await runWithEnv({ SHARED: shared }, '--maxWorkers', '1', '--config', config);
    assert.equal(stderr, '');
    assert.match(stdout, /3 passed, 0 failed/);
  }
});

test('VM compilation reuses scripts but binds each wrapper to its own global and imports', async (t) => {
  const run = t.mock.method(Script.prototype, 'runInContext');
  const first = createContext();
  const second = createContext();
  const code = 'globalThis.value = await load() + 1';
  const a = compileModule(first, 'shared.ts', code, 'load');
  const b = compileModule(second, 'shared.ts', code, 'load');
  assert.equal(run.mock.calls[0].this, run.mock.calls[1].this);
  await a(async () => 10);
  await b(async () => 20);
  assert.equal(first.value, 11);
  assert.equal(second.value, 21);

  const changed = compileModule(second, 'shared.ts', code.replace('+ 1', '+ 2'), 'load');
  await changed(async () => 20);
  assert.equal(second.value, 22);
});

test('VM compilation evicts cold modules before recently reused ones', (t) => {
  const run = t.mock.method(Script.prototype, 'runInContext');
  const context = createContext();
  const script = (id: string) => {
    compileModule(context, id, 'return 1', '');
    return run.mock.calls.at(-1)!.this;
  };
  const cold = script('cold');
  const hot = script('hot');
  for (let i = 0; i < 512; i++) {
    script(`module-${i}`);
    assert.equal(script('hot'), hot);
  }
  assert.notEqual(script('cold'), cold);
});

test('spies on live re-exports and restores them before the next test', async (t) => {
  const { run } = await fixture(t, {
    'custom-test-runner.config.ts': `export default { test: { restoreMocks: true } }`,
    'source.ts': `export const message = () => 'original'`,
    'barrel.ts': `export * from './source'`,
    'consumer.ts': `import { message } from './barrel'; export const read = () => message()`,
    'spy.test.ts': `
      import { beforeEach, expect, test, vi } from 'custom-test-runner'
      import * as barrel from './barrel'
      import { read } from './consumer'
      beforeEach(() => expect(read()).toBe('original'))
      test('calls the spy from another module', () => {
        const spy = vi.spyOn(barrel, 'message').mockReturnValue('replacement')
        expect(read()).toBe('replacement')
        expect(spy).toHaveBeenCalledOnce()
      })
      test('calls the original again', () => expect(read()).toBe('original'))
    `,
  });
  const { stdout, stderr } = await run();
  assert.equal(stderr, '');
  assert.match(stdout, /2 passed, 0 failed/);
});

test('runs test cleanup in reverse order after afterEach even on failure', async (t) => {
  const { run } = await fixture(t, {
    'cleanup.test.ts': `
      import { afterAll, afterEach, expect, onTestFinished, test } from 'custom-test-runner'
      const calls: string[] = []
      afterEach(() => { calls.push('afterEach') })
      afterAll(() => expect(calls).toEqual(['afterEach', 'context', 'import']))
      test('failing body', ({ onTestFinished: finish }) => {
        onTestFinished(() => { calls.push('import') })
        finish(async () => { await Promise.resolve(); calls.push('context') })
        throw new Error('intentional test failure')
      })
    `,
  });
  await assert.rejects(run(), ({ stdout, stderr }) => {
    assert.match(stdout + stderr, /intentional test failure/);
    assert.match(stdout, /0 passed, 1 failed/);
    return true;
  });
});

test('shares the DOM timer with the test global and starts at the current time', async (t) => {
  const { run } = await fixture(t, {
    'custom-test-runner.config.ts': `export default { test: { restoreMocks: true, vitestAlias: true } }`,
    'dom-timer.test.ts': `
      // @vitest-environment jsdom
      import { expect, test, vi } from 'custom-test-runner'
      const realSetTimeout = setTimeout
      test('uses the same fake clock via window and globalThis', () => {
        const before = Date.now()
        vi.useFakeTimers()
        expect(Date.now()).toBeGreaterThanOrEqual(before)
        const spy = vi.spyOn(window, 'setTimeout')
        try {
          const target = vi.fn()
          setTimeout(target, 10)
          expect(spy).toHaveBeenCalledWith(target, 10)
          vi.advanceTimersByTime(10)
          expect(target).toHaveBeenCalledOnce()
        } finally {
          vi.useRealTimers()
        }
      })
      test('does not reinstall the previous fake timer when restoring mocks', () => {
        expect(setTimeout).toBe(realSetTimeout)
      })
    `,
  });
  const { stdout, stderr } = await run();
  assert.equal(stderr, '');
  assert.match(stdout, /2 passed, 0 failed/);
});

test('collects TypeScript suites, supports matchers and timers, and filters test names', async (t) => {
  const { run } = await fixture(t, {
    'custom-test-runner.config.ts': `
      import { defineConfig } from 'custom-test-runner/config'
      export default defineConfig({ test: { setupFiles: './setup.ts', globals: true } })
    `,
    'setup.ts': `expect.extend({ toBeOdd(value: number) {
      return { pass: value % 2 === 1, message: () => 'expected an odd number' }
    } })`,
    'numbers.test.ts': `
      import { assert, describe, expect, it, vi } from 'custom-test-runner'
      describe('numbers', () => {
        let value: number
        beforeEach(() => { value = 2 })
        afterEach(() => { vi.useRealTimers() })
        it.each([[1, 3], [3, 5]])('%i yields %i', async (input, total) => {
          expect.assertions(8)
          assert.equal(input + value, total)
          expect(total).to.be.greaterThan(value)
          expect(total).not.to.equal(value)
          expect(total).toBeOdd()
          expect({ total }).toEqual(expect.objectContaining({ total: expect.any(Number) }))
          await expect(Promise.resolve(total)).resolves.toBeOneOf([3, 5])
          vi.useFakeTimers()
          const fn = vi.fn()
          setTimeout(fn, 25, total)
          vi.advanceTimersByTime(25)
          expect(fn).toHaveBeenCalledExactlyOnceWith(total)
          expect(fn).to.have.been.calledOnce
          await expect.poll(() => total).toBe(total)
          expect(total, 'explicit message').toBe(total)
          const fetch = vi.fn(async () => total)
          await fetch()
          expect(fetch).toHaveLastResolvedWith(total)
        })
        it.each\`
          input | total
          \${2}  | \${4}
        \`('table: $input yields $total', ({ input, total }) => {
          expect(input + value).toBe(total)
        })
        it.todo('write later')
      })
    `,
  });
  const { stdout, stderr } = await run('-t', '1 yields 3|table');
  assert.equal(stderr, '');
  assert.match(stdout, /passed numbers\.test\.ts > numbers > 1 yields 3/);
  assert.match(stdout, /passed numbers\.test\.ts > numbers > table: 2 yields 4/);
  assert.match(stdout, /2 passed, 0 failed, 1 skipped, 1 todo/);
});

test('dispatches registered matchers with the same sync, async, negation, and Chai behavior', async (t) => {
  const { run } = await fixture(t, {
    'dispatch.test.ts': `
      import { expect, test } from 'custom-test-runner'
      const calls = []
      expect.extend({
        toHaveValue(this: any, received: { value: number }, expected: number) {
          calls.push({ received, expected, isNot: this.isNot, promise: this.promise })
          return { pass: received.value === expected, message: () => 'value did not match' }
        },
        async toResolveTo(this: any, received: number, expected: number) {
          calls.push({ received, expected, isNot: this.isNot, promise: this.promise })
          await Promise.resolve()
          return { pass: received === expected, message: () => 'resolved value did not match' }
        },
      })
      test('dispatch', async () => {
        expect.assertions(10)
        const subject = { value: 7 }
        expect(subject).toHaveValue(7)
        expect(subject).not.toHaveValue(8)
        await expect(Promise.resolve(7)).resolves.toResolveTo(7)
        await expect(Promise.reject(7)).rejects.not.toResolveTo(8)
        expect(7).to.equal(7)
        expect(() => expect(subject).toHaveValue(8)).toThrow('value did not match')
        expect(() => expect(subject).not.toHaveValue(7)).toThrow('value did not match')
        expect(calls.map(call => [call.expected, call.isNot, call.promise])).toEqual([
          [7, false, ''], [8, true, ''], [7, false, 'resolves'], [8, true, 'rejects'],
          [8, false, ''], [7, true, ''],
        ])
        expect(calls[0].received).toBe(subject)
      })
    `,
  });
  const { stdout, stderr } = await run();
  assert.equal(stderr, '');
  assert.match(stdout, /1 passed, 0 failed/);
});

test('handles registered matcher lifecycle, errors, invalid results, and promise mode failures', async (t) => {
  const { run } = await fixture(t, {
    'matcher-errors.test.ts': `
      import { expect, test } from 'custom-test-runner'
      test('dispatch edge cases', async () => {
        const assertion = expect(4)
        expect.extend({
          toBeFour(value: number) {
            return { pass: value === 4, message: () => 'expected four' }
          },
          toThrowMatcher() {
            throw new Error('matcher exploded')
          },
          toReturnInvalid() {
            return { pass: 'yes', message: () => 'invalid result' } as any
          },
        })

        expect.assertions(6)
        assertion.toBeFour()
        expect(() => expect(4).toThrowMatcher()).toThrow('matcher exploded')
        expect(() => expect(4).toReturnInvalid()).toThrow('Invalid matcher result from toReturnInvalid')
        await expect(Promise.resolve(4)).resolves.toBeFour()
        await expect(() => Promise.resolve(4)).rejects.toBeFour().catch(error => {
          expect(error.message).toMatch('Expected promise to reject but it resolved')
        })
        expect.soft(3).not.toBeFour()
      })
    `,
  });
  const { stdout, stderr } = await run();
  assert.equal(stderr, '');
  assert.match(stdout, /1 passed, 0 failed/);
});

test('reports soft assertion failures and test timeouts', async (t) => {
  const { run } = await fixture(t, {
    'failure.test.ts': `
      import { expect, test } from 'custom-test-runner'
      test('soft', () => {
        expect.soft(false, 'first failure').toBe(true)
        expect.soft(false, 'second failure').toBe(true)
        expect.soft(Promise.resolve(false), 'async failure').resolves.toBe(true)
      })
      test('hangs', () => new Promise(() => {}), 25)
    `,
  });
  await assert.rejects(run(), (error: { code: number; stderr: string; stdout: string }) => {
    assert.equal(error.code, 1);
    assert.match(error.stderr, /first failure/);
    assert.match(error.stderr, /second failure/);
    assert.match(error.stderr, /async failure/);
    assert.match(error.stderr, /hangs timed out after 25 ms/);
    assert.match(error.stdout, /0 passed, 2 failed/);
    return true;
  });
});

test('renders React with both isolated DOM environments and a Vite alias', async (t) => {
  const dom = `
    import React from 'react'
    import { render, screen, fireEvent } from '@testing-library/react'
    import { test, expect } from 'custom-test-runner'
    import { Counter } from '#counter'
    test('increments', () => {
      render(<Counter />)
      const button = screen.getByRole('button', { name: 'Count: 0' })
      fireEvent.click(button)
      expect(button.textContent).toBe('Count: 1')
    })
  `;
  const { run, runWithEnv } = await fixture(t, {
    'vite.config.ts': `
      import { fileURLToPath } from 'node:url'
      import { defineConfig } from 'custom-test-runner/config'
      export default defineConfig({
        resolve: { alias: { '#counter': fileURLToPath(new URL('./counter.tsx', import.meta.url)) } },
        test: { environment: 'jsdom', ...(process.env.TEST_VM ? { isolate: false, vm: true } : { isolate: true }) },
      })
    `,
    'counter.tsx': `
      import React, { useState } from 'react'
      import label from './button.txt?raw'
      import './button.css'
      export function Counter() {
        const [count, set] = useState(0)
        return <button onClick={() => set(count + 1)}>{label.trim()}: {count}</button>
      }
    `,
    'button.txt': 'Count\n',
    'button.css': 'button { font: inherit; }',
    'jsdom.test.tsx': `// @custom-test-runner-environment jsdom\n${dom}`,
    'jsdom-again.test.tsx': `// @custom-test-runner-environment jsdom\n${dom}`,
    'happy.test.tsx': `// @custom-test-runner-environment happy-dom\n${dom}`,
    'node.test.ts': `
      // @custom-test-runner-environment node
      import { test, expect } from 'custom-test-runner'
      test('no DOM globals', () => expect(typeof document).toBe('undefined'))
    `,
  });
  const { stdout, stderr } = await run('--maxWorkers', '2');
  assert.equal(stderr, '');
  assert.match(stdout, /4 passed, 0 failed/);
  const vm = await runWithEnv({ TEST_VM: '1' }, '--maxWorkers', '1');
  assert.match(vm.stdout, /4 passed, 0 failed/);
});

for (const environment of ['jsdom', 'happy-dom']) {
  test(`loads ${environment} from the cached bundle`, async (t) => {
    const { cwd, run, runWithEnv } = await fixture(t, {
      'track-dom.mjs': `
        import { registerHooks } from 'node:module'
        import { isMainThread } from 'node:worker_threads'
        if (!isMainThread) {
          globalThis.domLoads = []
          registerHooks({
            load(url, context, next) {
              if (url.endsWith('/dom-bundle.js') || /\\/${environment}-[a-f0-9]+\\.cjs$/.test(url))
                globalThis.domLoads.push(url)
              return next(url, context)
            },
          })
        }
      `,
      'dom.test.ts': `
        // @custom-test-runner-environment ${environment}
        import { expect, test } from 'custom-test-runner'
        test('computes styles', () => {
          if (process.env.CHECK_DOM_LOADS) {
            expect(globalThis.domLoads).toHaveLength(1)
            expect(globalThis.domLoads[0]).toContain('/${environment}-')
          }
          document.body.innerHTML = '<p style="display:none">x</p>'
          expect(getComputedStyle(document.querySelector('p')).display).toBe('none')
          expect(typeof XMLHttpRequest).toBe('function')
        })
      `,
    });
    // Warm the cache, then use the file override to exercise a non-prewarmed worker.
    await run('--environment', environment);
    const { stdout, stderr } = await runWithEnv({
      CHECK_DOM_LOADS: '1',
      NODE_OPTIONS: `--import=${JSON.stringify(join(cwd, 'track-dom.mjs'))}`,
    });
    assert.equal(stderr, '');
    assert.match(stdout, /1 passed, 0 failed/);
  });
}

test('hoists factory mocks above static imports without leaking across files', async (t) => {
  const { cwd, run } = await fixture(t, {
    'value.ts': `export const value = 'actual'; export default 'default'`,
    'consumer.ts': `export { value, default } from './value'`,
    'mock.test.ts': `
      import fallback, { value } from './consumer'
      import { expect, test, vi } from 'custom-test-runner'
      /* ${String.fromCodePoint(0x1f680)} */ const replacement = vi.hoisted(() => 'mock')
      ;(vi.mock(import('./value'), async (original) => ({ ...(await original()), value: replacement })))
      test('loads mock', () => {
        expect(value).toBe('mock')
        expect(fallback).toBe('default')
        expect(value).toMatchInlineSnapshot()
      })
    `,
    'plain.test.ts': `
      import { expect, test, vi } from 'custom-test-runner'
      import { value } from './consumer'
      test('loads actual', async () => {
        expect(value).toBe('actual')
        expect((await import('./value')).value).toBe('actual')
        vi.doMock(import('./value'), () => ({ value: 'later' }))
        const [first, second] = await Promise.all([import('./value'), import('./value')])
        expect(first.value).toBe('later')
        expect(second).toBe(first)
        vi.doUnmock(import('./value'))
        expect((await import('./value')).value).toBe('actual')
      })
    `,
  });
  const { stdout, stderr } = await run('--maxWorkers', '2', '-u');
  assert.equal(stderr, '');
  assert.match(stdout, /2 passed, 0 failed/);
  const updated = await readFile(join(cwd, 'mock.test.ts'), 'utf8');
  assert.ok(updated.includes(String.raw`expect(value).toMatchInlineSnapshot("\"mock\"")`));
});

test('resetModules preserves source maps for existing imports and reevaluates dependencies', async (t) => {
  const { run } = await fixture(t, {
    'state.ts': `export const state = {}
      export function trace(): string | undefined {
        return new Error().stack
      }`,
    'entry.ts': `export { state, trace } from './state'`,
    'reset.test.ts': `
      import { expect, test, vi } from 'custom-test-runner'
      import { state, trace } from './entry'
      test('reset', async () => {
        vi.resetModules()
        expect(trace()).toContain('state.ts:3:')
        const fresh = await import('./entry')
        expect(fresh.state).not.toBe(state)
        expect((await import('./entry')).state).toBe(fresh.state)
      })
    `,
  });
  const { stdout } = await run();
  assert.match(stdout, /1 passed, 0 failed/);
});

test('rewrites mock hoists from new Vite source when the module ID is unchanged', async () => {
  const { createHoistTransform } = await import('../dist/modules/hoists.js');
  const rewrite = createHoistTransform();
  const id = '/example.js';
  const source = (target: string) => `const value = await __vite_ssr_import__("./value");\nvi.mock("${target}");`;
  assert.ok((await rewrite(source('./first'), id)).startsWith('vi.mock("./first");\n'));
  assert.ok((await rewrite(source('./second'), id)).startsWith('vi.mock("./second");\n'));
  assert.equal(await rewrite('export const value = 42', id), 'export const value = 42');
});

test('discovers manual mocks beside local modules and at the project root for packages', async (t) => {
  const { run } = await fixture(t, {
    'local.ts': `export const local = 'original'`,
    '__mocks__/local.ts': `export const local = 'local manual mock'`,
    '__mocks__/react.ts': `export const version = 'package manual mock'`,
    'manual.test.ts': `
            import { expect, test, vi } from 'custom-test-runner'
            import { version } from 'react'
            import { local } from './local'
            vi.mock('react')
            vi.mock('./local')
            test('imports both manual mocks', async () => {
              expect(version).toBe('package manual mock')
              expect(local).toBe('local manual mock')
              expect((await vi.importActual('./local')).local).toBe('original')
              vi.doMock('./local', () => ({ local: 'factory wins' }))
              expect((await import('./local')).local).toBe('factory wins')
            })
          `,
  });
  const { stdout, stderr } = await run();
  assert.equal(stderr, '');
  assert.match(stdout, /1 passed, 0 failed/);
});

test('intercepts direct and transitive CommonJS requires and supports unmocking', async (t) => {
  const { run } = await fixture(t, {
    'vm.config.ts': `export default { test: { isolate: false, vm: true } }`,
    'target.cjs': `module.exports = { value: 'actual' }`,
    'consumer.cjs': `module.exports = () => require('./target.cjs').value`,
    'eager.cjs': `module.exports = require('./target.cjs')`,
    'manual.cjs': `module.exports = { value: 'real manual target' }`,
    '__mocks__/manual.cjs': `module.exports = { value: 'manual mock' }`,
    'native.test.cjs': `
            const { expect, test, vi } = require('custom-test-runner')
            const consumer = require('./consumer.cjs')
            test('mocks native requires', () => {
              expect(consumer()).toBe('actual')
              vi.doMock('./target.cjs', () => ({ ...vi.requireActual('./target.cjs'), value: 'factory mock' }))
              expect(require('./target.cjs').value).toBe('factory mock')
              expect(consumer()).toBe('factory mock')
              vi.doUnmock('./target.cjs')
              expect(consumer()).toBe('actual')
              vi.doMock('./manual.cjs')
              expect(require('./manual.cjs').value).toBe('manual mock')
              vi.doMock('./target.cjs', async () => ({ value: 'async factory' }))
              expect(() => require('./target.cjs')).toThrow('CommonJS mock factories must be synchronous')
            })
          `,
    'esm.test.ts': `
            import { expect, test, vi } from 'custom-test-runner'
            import eager from './eager.cjs'
            vi.mock('./target.cjs', () => ({ value: 'hoisted from ESM' }))
            test('intercepts native requires from an ESM suite', () => {
              expect(eager.value).toBe('hoisted from ESM')
            })
          `,
  });
  const { stdout, stderr } = await run();
  assert.equal(stderr, '');
  assert.match(stdout, /2 passed, 0 failed/);
  assert.match((await run('--config', 'vm.config.ts', '--maxWorkers', '1')).stdout, /2 passed, 0 failed/);
});

test('mocks class constructors, methods, and accessors without running the originals', async (t) => {
  const { run } = await fixture(t, {
    'client.ts': `
            class Parent {
              inherited() { return 'parent' }
            }
            export class Client extends Parent {
              constructor() { super(); throw new Error('original constructor ran') }
              method() { return 'original' }
              get property() { throw new Error('original getter ran') }
              static status() { return 'original status' }
            }
          `,
    'class.test.ts': `
            import { expect, test, vi } from 'custom-test-runner'
            import { Client } from './client'
            vi.mock('./client')
            test('uses mock constructor and methods', () => {
              const client = new Client()
              expect(Client).toHaveBeenCalledTimes(1)
              expect(client.inherited()).toBeUndefined()
              expect(client.property).toBeUndefined()
              expect(Client.status()).toBeUndefined()
              vi.mocked(client.method).mockReturnValue('replacement')
              expect(client.method()).toBe('replacement')
              expect(client.method).toHaveBeenCalledTimes(1)
            })
          `,
  });
  const { stdout, stderr } = await run();
  assert.equal(stderr, '');
  assert.match(stdout, /1 passed, 0 failed/);
});
test('shares asymmetric equality across Chai matchers, collections and mock calls', async (t) => {
  const { run } = await fixture(t, {
    'equality.test.ts': `
      import { expect, test, vi } from 'custom-test-runner'
      test('matches cyclic data and distinguishes strict keys', async () => {
        expect.extend({
          toBeEven(value) { return { pass: value % 2 === 0, message: () => 'expected even' } }
        })
        const a = { values: new Set([2, 3]) }
        const b = { values: new Set([3, expect.toBeEven()]) }
        a.self = a
        b.self = b
        expect(a).toEqual(b)
        const assertion = expect(3)
        assertion.not.toBeEven()
        assertion.toBe(3)
        expect({ x: undefined }).toEqual({})
        expect({ x: undefined }).not.toStrictEqual({})
        const fn = vi.fn()
        vi.when(fn).calledWith(b).thenReturnOnce('matched')
        expect(fn(a)).toBe('matched')
        expect(fn).to.have.been.calledWith(b)
        await expect(Promise.resolve(3)).resolves.not.toBeEven()
        const original = globalThis.Map
        try {
          delete globalThis.Map
          expect({ nested: true }).toEqual({ nested: true })
        } finally {
          globalThis.Map = original
        }
      })
    `,
  });
  const { stdout } = await run();
  assert.match(stdout, /1 passed, 0 failed/);
});

test('tracks thrown calls and restores inherited spies and temporary implementations', async (t) => {
  const { run } = await fixture(t, {
    'spy.test.ts': `
      import { expect, test, vi } from 'custom-test-runner'
      test('keeps queued calls and descriptors intact', async () => {
        const target = Object.create({ get value() { return 2 }, read() { return this.value } })
        const getter = vi.spyOn(target, 'value', 'get').mockReturnValue(4)
        const read = vi.spyOn(target, 'read').mockImplementationOnce(() => { throw Error('once') })
        await expect(read.withImplementation(() => 7, async () => {
          expect(target.read()).toBe(7)
          throw Error('callback')
        })).rejects.toThrow('callback')
        expect(() => target.read()).toThrow('once')
        expect(target.read()).toBe(4)
        expect(read).toHaveReturnedTimes(2)
        expect(read.mock.results[1].type).toBe('throw')
        expect(read.mock.contexts[2]).toBe(target)
        expect(getter).toHaveBeenCalledOnce()
        vi.restoreAllMocks()
        expect(Object.hasOwn(target, 'value')).toBe(false)
        expect(Object.hasOwn(target, 'read')).toBe(false)
        expect(target.read()).toBe(2)
      })
    `,
  });
  const { stdout } = await run();
  assert.match(stdout, /1 passed, 0 failed/);
});

test('consumes conditional mock behaviors without consuming queued fallbacks', async (t) => {
  const { run } = await fixture(t, {
    'when.test.ts': `
      import { expect, test, vi } from 'custom-test-runner'
      test('uses the last available conditional behavior first', async () => {
        const api = { fetch: async (id: number) => id }
        const spy = vi.spyOn(api, 'fetch').mockResolvedValueOnce(8)
        const behavior = vi.when(spy).calledWith(1).thenResolve(2).thenResolveOnce(3)
        expect(behavior).not.toHaveBeenExhausted()
        expect(await api.fetch(1)).toBe(3)
        expect(await api.fetch(1)).toBe(2)
        expect(behavior).toHaveBeenExhausted()
        expect(await api.fetch(10)).toBe(8)
        expect(await api.fetch(12)).toBe(12)
        expect(spy).toHaveResolvedTimes(4)
        expect(spy).toHaveNthResolvedWith(3, 8)
        vi.resetAllMocks()
        expect(behavior).not.toHaveBeenExhausted()
      })
    `,
  });
  const { stderr, stdout } = await run();
  assert.equal(stderr, '');
  assert.match(stdout, /1 passed, 0 failed/);
});

test('writes snapshots only with update and validates persisted inline and external snapshots', async (t) => {
  const { run, cwd } = await fixture(t, {
    'snapshot.test.tsx': `
      import { expect, test } from 'custom-test-runner'
      const component = (label: string) => <span>{label}</span>
      test('writes snapshots', () => {
        expect(typeof component).toBe('function')
        expect({ answer: 42 }).toMatchSnapshot()
        /* ${String.fromCodePoint(0x1f680)} */ expect('inline').toMatchInlineSnapshot(); expect('updated').toMatchInlineSnapshot(\`old\`)
        expect('file value').toMatchFileSnapshot('./output.txt')
        const fail = () => { throw new Error('test error') }
        expect(fail).toThrowErrorMatchingSnapshot()
        expect(fail).toThrowErrorMatchingInlineSnapshot(); expect('next').toMatchInlineSnapshot()
        expect({ count: 3 }).toMatchInlineSnapshot({ count: expect.any(Number) }, )
        expect({ count: 4 }).toMatchInlineSnapshot({ count: expect.any(Number) })
      })
    `,
  });
  await assert.rejects(run(), { code: 1, stderr: /Missing snapshot/ });
  assert.match((await run('-u')).stdout, /1 passed, 0 failed/);
  const updated = await readFile(join(cwd, 'snapshot.test.tsx'), 'utf8');
  assert.ok(updated.includes(String.raw`expect('inline').toMatchInlineSnapshot("\"inline\"")`));
  assert.ok(updated.includes(String.raw`expect('updated').toMatchInlineSnapshot("\"updated\"")`));
  assert.ok(
    updated.includes(
      String.raw`expect(fail).toThrowErrorMatchingInlineSnapshot("\"test error\""); expect('next').toMatchInlineSnapshot("\"next\"")`,
    ),
  );
  assert.equal(await readFile(join(cwd, 'output.txt'), 'utf8'), 'file value');
  assert.match((await run()).stdout, /1 passed, 0 failed/);
});

test('rejects overlapping inline snapshot updates without writing the file', async (t) => {
  const source = `
    import { expect, test } from 'custom-test-runner'
    test('nested snapshot argument', () => {
      expect('outer').toMatchInlineSnapshot(\`old \${
        expect('inner').toMatchInlineSnapshot()
      }\`)
    })
  `;
  const { run, cwd } = await fixture(t, { 'overlap.test.ts': source });
  await assert.rejects(run('-u'), { code: 1, stderr: /Overlapping inline snapshot edits/ });
  assert.equal(await readFile(join(cwd, 'overlap.test.ts'), 'utf8'), source);
});

test('aliases Vitest imports in upstream tests and external setup dependencies only when enabled', async (t) => {
  const { run } = await fixture(t, {
    'custom-test-runner.config.ts': `
      export default { test: { environment: 'jsdom', setupFiles: './setup.ts' } }
    `,
    'alias.config.ts': `
      import base from './custom-test-runner.config.ts'
      export default { ...base, test: { ...base.test, vitestAlias: true } }
    `,
    'node_modules/vitest/package.json': '{"type":"module","exports":"./index.js"}',
    'node_modules/vitest/index.js': `throw new Error('the existing Vitest package was loaded')`,
    'setup.ts': `
      import '@testing-library/jest-dom/vitest'
      import { beforeEach } from 'vitest'
      beforeEach(() => {
        document.body.innerHTML = '<button>Save</button>'
      })
    `,
    'native.test.cjs': `
      const { expect, test } = require('vitest')
      test('native CommonJS sees the same matchers', () => {
        expect(document.querySelector('button')).toBeInTheDocument()
      })
    `,
    'value.ts': `export const value = 'actual'`,
    'upstream.test.ts': `
      import { expect, test, vi } from 'vitest'
      import { value } from './value'
      vi.mock('./value', () => ({ value: 'mock' }))
      test('keeps test imports and mock hoisting unchanged', () => {
        expect(document.querySelector('button')).toBeInTheDocument()
        expect(value).toBe('mock')
      })
    `,
  });
  await assert.rejects(run(), { code: 1 });
  for (const flags of [['--vitest-alias'], ['--config', 'alias.config.ts']]) {
    const { stdout, stderr } = await run(...flags);
    assert.equal(stderr, '');
    assert.match(stdout, /2 passed, 0 failed/);
  }
});

test('restores original global descriptors after repeated stubs in the DOM environment', async (t) => {
  const { run } = await fixture(t, {
    'globals.test.ts': `
      import { expect, test, vi } from 'custom-test-runner'
      test('stubs both globalThis and window without losing the original properties', () => {
        const key = Symbol('new global')
        const original = { configurable: true, get: () => 'original' }
        Object.defineProperty(globalThis, 'compatValue', original)
        vi.stubGlobal('compatValue', 'first').stubGlobal('compatValue', 'second')
        vi.stubGlobal(key, undefined)
        expect(globalThis.compatValue).toBe('second')
        expect(window.compatValue).toBe('second')
        expect(Object.hasOwn(window, key)).toBe(true)
        vi.unstubAllGlobals()
        expect(Object.getOwnPropertyDescriptor(globalThis, 'compatValue')).toEqual({
          ...original, enumerable: false, set: undefined,
        })
        expect(Object.hasOwn(window, 'compatValue')).toBe(false)
        expect(Object.hasOwn(globalThis, key)).toBe(false)
        expect(Object.hasOwn(window, key)).toBe(false)
      })
    `,
  });
  const { stdout, stderr } = await run('--environment', 'jsdom');
  assert.equal(stderr, '');
  assert.match(stdout, /1 passed, 0 failed/);
});

test('keeps the native scheduler available unless explicitly faked', async (t) => {
  const { run } = await fixture(t, {
    'microtasks.test.ts': `
      import { createRequire } from 'node:module'
      import { setImmediate as nodeImmediate } from 'node:timers'
      import { expect, test, vi } from 'custom-test-runner'
      const require = createRequire(import.meta.url)
      test('awaits native scheduling without advancing the clock', async () => {
        vi.useFakeTimers()
        try {
          let fired = false
          setTimeout(() => { fired = true }, 10)
          await new Promise(resolve => process.nextTick(resolve))
          await new Promise(resolve => queueMicrotask(() => resolve(undefined)))
          await new Promise(resolve => require('node:timers').setImmediate(resolve))
          expect(fired).toBe(false)
          vi.advanceTimersByTime(10)
          expect(fired).toBe(true)
        } finally {
          vi.useRealTimers()
        }
      }, 250)
      test('can opt in to faking queueMicrotask', () => {
        vi.useFakeTimers({ toFake: ['queueMicrotask'] })
        try {
          const task = vi.fn()
          queueMicrotask(task)
          expect(task).not.toHaveBeenCalled()
          vi.runAllTicks()
          expect(task).toHaveBeenCalledTimes(1)
        } finally {
          vi.useRealTimers()
        }
      })
      test('can opt in to patching ES module imports of Node timers', () => {
        const original = nodeImmediate
        vi.useFakeTimers({ toFake: ['setImmediate'], fakeNodeBuiltins: true })
        try {
          expect(nodeImmediate).not.toBe(original)
          const task = vi.fn()
          nodeImmediate(task)
          expect(task).not.toHaveBeenCalled()
          vi.runAllTimers()
          expect(task).toHaveBeenCalledOnce()
        } finally {
          vi.useRealTimers()
        }
        expect(nodeImmediate).toBe(original)
      })
    `,
  });
  const { stdout, stderr } = await run();
  assert.equal(stderr, '');
  assert.match(stdout, /3 passed, 0 failed/);
});

test('honors conditional suites and tests alongside compatibility spy matchers', async (t) => {
  const { run } = await fixture(t, {
    'conditional.test.ts': `
      import { describe, expect, test, vi } from 'custom-test-runner'
      describe.skipIf(true)('skipped suite', () => {
        test('does not execute', () => { throw new Error('skipped test ran') })
      })
      test.runIf(false)('does not execute', () => { throw new Error('disabled test ran') })
      test.runIf(true)('asserts calls', () => {
        const call = vi.fn()
        expect(call).not.toHaveBeenCalledOnce()
        call()
        expect(call).toHaveBeenCalledOnce()
        expect(call).toBeCalledTimes(1)
        call()
        expect(call).not.toHaveBeenCalledOnce()
      })
    `,
  });
  const { stdout, stderr } = await run();
  assert.equal(stderr, '');
  assert.match(stdout, /1 passed, 0 failed, 2 skipped/);
});

test('sequence.shuffle replays the same order for the same seed and changes it for another', async (t) => {
  const tests = Array.from({ length: 12 }, (_, i) => `  test('case ${i}', () => {})`).join('\n');
  const { run } = await fixture(t, {
    'a.test.ts': `import { test } from 'custom-test-runner'\n${tests}\n`,
    'b.test.ts': `import { test } from 'custom-test-runner'\n${tests}\n`,
  });
  const order = async (...args: string[]) => {
    const { stdout } = await run('--sequence.shuffle', ...args);
    return stdout.split('\n').filter((line) => line.startsWith('passed '));
  };
  const first = await order('--sequence.seed', '42');
  assert.equal(first.length, 24);
  assert.deepEqual(await order('--sequence.seed', '42'), first);
  assert.notDeepEqual(await order('--sequence.seed', '7'), first);
});
