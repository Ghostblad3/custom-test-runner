# Custom Test Runner

A TypeScript and ESM test runner for Node and React projects. It uses Vite for module resolution and Oxc for source transforms, mock hoisting, and inline snapshot updates, but does not depend on Vitest. By default, test files run in isolated workers; tests inside each file run sequentially.

See the [Vitest compatibility matrix](./VITEST-COMPATIBILITY.md) for supported APIs and known limits.

## Run it

Requires Node 22.18+, 24, or 26+. Build and pack the local project with `pnpm install`, `pnpm build`, and `pnpm pack`, then install the resulting tarball as a dev dependency in your test project.

`pnpm build` runs tsrs to emit JavaScript and declarations, then uses Rolldown to prebundle the runner, assertions, mocks, snapshots, and their dependencies into shared ESM chunks. The worker and test imports share the same runtime state. DOM libraries are still bundled separately at runtime.

```ts
// custom-test-runner.config.ts
import { defineConfig } from 'custom-test-runner/config';

export default defineConfig({
  test: { environment: 'jsdom', setupFiles: './test/setup.ts' },
});
```

```ts
import { expect, test } from 'custom-test-runner';

test('doubles a number', () => {
  expect(2 * 3).toBe(6);
});
```

Run `pnpm exec custom-test-runner`. Pass a path substring to select files, `-t` for a test-name regular expression, or `-u` to update snapshots.

By default (`test.isolate: true`), every test file runs in a fresh worker, even with `--maxWorkers 1`. Set `test.isolate: false` to reuse a worker for successive files with the same environment. Files in a reused worker share globals, the DOM, and cached dependencies. Setup files still run once per test file, and hooks and test registrations are local to the file. With multiple workers, don't rely on any two files sharing state or on a particular scheduling order.

`test: { isolate: false, vm: true }` runs every file of a worker in one shared VM context instead of on the worker's own globals. The context, its runner, module registry and (for DOM environments) window are created once per worker, while dependencies remain cached. Setup files run for each test file, as with plain `isolate: false`. Files still share globals, the DOM and loaded modules, so the cautions for `isolate: false` apply. `vm: true` with `isolate: true` is an error: a fresh worker per file already isolates files. The CLI enables Node's experimental VM modules in these workers; Node may print an experimental warning.

Each VM worker reuses compiled scripts for identical Vite transforms, not evaluated exports. The cache holds up to 512 modules and 8,388,608 UTF-16 code units of source, evicting the least recently used scripts first. This limits retained source, not total V8 memory.

Shared VM mode loads Node built-ins, process internals, and jsdom in the worker realm. If `ssr.external` lists a `file://` URL or `.node` entry, shared VM mode uses the worker's own globals. To keep the shared VM context for compatible native dependencies such as Vite and Rolldown, opt in with `test: { isolate: false, vm: true, vmNative: true }`. Node loads native addons and synchronous `require()` of explicitly marked ESM in the worker realm.

Workers stay within the `--maxWorkers` limit. For a detected DOM environment, one worker may start early to overlap DOM loading with runner startup. Benchmark worker counts on your own suite: more workers can increase startup contention and memory use rather than improve runtime. Keep isolation enabled unless your suite supports shared state.

Install `jsdom` or `happy-dom` separately when using that environment. Node is the default. Override the environment for a file with `// @custom-test-runner-environment happy-dom`; existing `@vitest-environment` annotations also work. The runner reads `custom-test-runner.config.*` first and otherwise uses `vite.config.*`. Keep your Vite plugins, aliases, and other shared settings in the config the runner loads. A separate runner config does not automatically merge with the app config.

The jsdom and happy-dom environments use a single-file CommonJS bundle cached in the OS temp directory. The parent looks for an available bundle and passes its path to workers; it retries if the background build has not yet completed. The first run normally builds the bundle in the background and falls back to a normal import until it's ready.

Shared VM mode waits for the happy-dom bundle and evaluates it once per worker.

`CTR_WORKER_STATS=1` adds module counts and request wait time to stderr. [Past optimization experiments](./ABANDONED_OPTIMIZATIONS.MD)

## Development checks

Run `pnpm lint` to check for lint issues or `pnpm lint:fix` to apply supported fixes. Run `pnpm format:check` to check formatting or `pnpm format` to write formatting changes. The generated React benchmark projects are excluded from both tools.

## Migrate a suite

| Area           | What to change                                                                                                                                                                                                                                       |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Imports        | Replace `vitest` with `custom-test-runner`, or enable the [runtime alias](#keep-existing-vitest-imports). The package ships ESM; supported Node versions can also load its API with `require()`.                                                     |
| Globals        | Use explicit imports or set `test.globals: true`. For TypeScript globals add `custom-test-runner/globals` to `compilerOptions.types`.                                                                                                                |
| Setup          | Put shared setup in `test.setupFiles`. With globals disabled, register React Testing Library cleanup explicitly: import `afterEach` and call `afterEach(cleanup)` in setup.                                                                          |
| DOM assertions | With the alias enabled, `@testing-library/jest-dom/vitest` works unchanged. Otherwise use `@testing-library/jest-dom/matchers` with `expect.extend(matchers)`. Augment the exported `Matchers` interface for custom matcher types.                   |
| Snapshots      | New external snapshots use JSON `.snap` files. Alias mode reads and updates existing Vitest snapshots without executing them. Outside alias mode, use `-u` to regenerate them as JSON. Inline updates support direct matcher calls in the test file. |
| Types          | Import `expectTypeOf` and `assertType` from the runner. Run `pnpm typecheck` (tsrs) separately; running a test does not type-check it.                                                                                                               |

Supported test APIs include suites, hooks, `.each` array and table cases, `.for` array cases, `.only`, `.skip`, `.skipIf`, `.runIf`, `.todo`, Jest-style and Chai assertions, custom and asymmetric matchers, assertion counts, `expect.soft`, `expect.poll`, snapshots, spies, and fake timers. Unlike `.each`, `.for` passes the whole row as its first argument and the test context as its second.

Jest-style matchers are registered as Chai plugins. Assertions and conditional mocks share the runner's equality checks, and spies record calls locally. The snapshot engine uses `@vitest/pretty-format` for serialization. Neither the Jest nor the Vitest runner is required.

Register per-test cleanup with `onTestFinished` from the test context or as an import. Callbacks run in reverse registration order after `afterEach`, even when the test fails. Call history is cleared before each test attempt by default (`test.clearMocks`, default `true`, as in Vitest), without changing mock implementations. Set `test.clearMocks: false` to keep it. Set `test.restoreMocks: true` to restore active spies. `test(name, { retry: 1 }, callback)` reruns a failed test once, including its per-test hooks and cleanup.

Use `vi.stubGlobal()` to replace a global in Node or a DOM environment and `vi.unstubAllGlobals()` to restore it. Fake timers start at the current time unless `now` is set. They leave `process.nextTick()` and `queueMicrotask()` native unless explicitly selected with `toFake`. Imports from `node:timers` and `node:timers/promises` stay native unless `fakeNodeBuiltins: true` is set.

`vi.waitFor(callback, timeoutOrOptions)` retries when the callback throws or rejects and returns its successful result. Defaults are a 50 ms interval and a 1,000 ms timeout. While fake timers are active, it advances the fake clock on each check.

### Keep existing Vitest imports

Pass `--vitest-alias` or set `test.vitestAlias: true` in the runner config. Bare `vitest` imports in test files, setup files, and their runtime dependencies resolve to this runner, even if the test project has Vitest installed. The alias also handles native `require('vitest')` and is off by default.

With the alias enabled in a DOM environment, `window` and `globalThis` refer to the same test global, so spies and fake timers are visible through both. The jsdom environment uses Node's `Headers` and abort constructors to match its `fetch` implementation; DOM event listeners also accept those abort signals.

Alias mode also uses Vitest-style snapshot value formatting, including error objects, unnamed functions, and escaped regular expressions. Explicit `file:` URLs to `.mjs` files use Node's native loader for generated bundles that need Node's CommonJS interop.

For prebuilt modules imported by `file:` URL, list the exact URL in `ssr.external` to use Node's native loader without Vite transforms. For example: `ssr: { external: [new URL('./dist/entry.js', import.meta.url).href] }`. Only opt in for modules that do not need Vite transforms or aliases in their dependency graph.

To try an upstream suite without editing its test or setup files, point the built runner at the checkout and pass a separate compatibility config:

```sh
node /path/to/custom-test-runner/dist/cli.js run \
  --root /path/to/upstream-checkout \
  --config /path/to/compat.config.ts \
  --vitest-alias
```

In the compatibility config, select the files and DOM environment and carry over any needed Vite plugins, aliases, and setup files. If using a config helper, import it from `custom-test-runner/config`. The runtime alias does not redirect `vitest/config`, other `vitest/*` subpaths, or TypeScript's type resolution, and does not add support for Vitest-only config options.

### Test order

`--sequence.shuffle` (or `test.sequence: { shuffle: true }`) runs the files in a random order and shuffles the tests and suites inside each file, like Vitest's `sequence.shuffle`. The run prints its seed. Pass `--sequence.seed N` to reproduce the shuffled file list and order within each file. With multiple workers, scheduling and completion order can vary; saved timing history can also affect assignment when workers are reused. Use it to find tests that depend on running after another test.

### Module mocking

- **Spies:** `vi.spyOn(namespace, 'export')` works for functions on Vite-transformed ESM namespaces. Native ESM namespaces loaded directly by Node remain immutable.
- **ESM:** `vi.mock` hoists top-level calls and supports synchronous and asynchronous factories, including the typed `import()` form. Use `vi.doMock` for subsequent imports and `vi.importActual` or the factory's `importOriginal` callback for the original.
- **CommonJS:** Native `require()` calls, including ones from dependencies, use registered mocks within the current test worker. In a `.cjs` or `.cts` test, call `vi.mock()` or `vi.doMock()` before `require()`; calls in native CommonJS aren't hoisted. Use synchronous factories and `vi.requireActual()` for the original. Neither mock API rewrites references a module already obtained before registration. CommonJS resolves paths using Node's resolver, not Vite aliases.
- **Manual mocks:** `vi.mock()` without a factory searches for a mock under `__mocks__` beside the resolved module, or under the project's `__mocks__/` for a bare package import (for example `__mocks__/@scope/pkg.ts`). Manual mocks are opt-in. An explicit factory takes precedence.
- **Automatic mocks:** With no factory or manual mock, exported functions and classes are mocked, including class constructors, prototype methods, accessors, and static methods. Original constructors and instance field initializers don't run. Use a factory when a mock needs specific instance state.

This is not a drop-in replacement for the full Vitest runner. It does not provide browser mode or ARIA snapshots, seeded repeats (`expect.sometimes`), configurable pools, coverage, a UI, or watch mode. DOM emulators do not perform real browser layout. Check the fit before migrating suites that use runner-specific plugins or advanced mock behavior.

## Verify

- `pnpm test` builds and exercises the CLI with temporary TypeScript and React projects.
- `pnpm typecheck` checks the runner and its public declarations.
- `BASELINE_VITEST=/path/to/separate/vitest/vitest.mjs pnpm benchmark` compares median process runtime on one TypeScript file, 100 Node test files, and 20 React test files under each DOM. It alternates runs, uses the same worker limit and DOM dependencies, and fails if any median exceeds the baseline.
- `pnpm bench:react-experimental` compares Vitest and custom-test-runner across the three React workloads. It runs three samples per app and runner in shuffled order, waits 20 seconds between runs, and reports median wall times. Build first with `pnpm build`.
- After building, `node benchmarks/scaling.mjs --files 1,32 --workers 1,2,4,8 --samples 3` compares fresh workers, shared VM workers and shared workers without a VM. Add `--environment jsdom` or `--environment happy-dom` for a DOM workload and `--output /tmp/scaling.json` to retain individual samples. Requires Linux GNU `time`; validates exact test counts and reports wall time, CPU, and peak process RSS. These intentionally tiny tests expose runner overhead, not application-suite throughput. See the [past worker scaling investigation](./ABANDONED_OPTIMIZATIONS.MD#speculative-spare-workers-and-increased-concurrency).

The CLI enables Node's compile cache to avoid recompiling dependencies in every isolated worker. Workers flush the cache once when they finish, not between files when reusing a worker. Set `NODE_DISABLE_COMPILE_CACHE=1` to disable it.

### Upstream compatibility suites

Run the upstream benchmark from this project after installing the locked dependencies in all six sibling checkouts and building Vite's runtime bundle:

```sh
pnpm benchmark:upstream
pnpm benchmark:upstream --suite vite --suite vueuse-unit --samples 3 --workers 4 --output vite-vueuse.md
```

The script requires Linux with GNU `time` at `/usr/bin/time`. It runs each checkout's installed Vitest with that checkout's config and this runner with isolated workers (`test.isolate: true`), rotating their order across samples without overlapping suite invocations. By default it runs three samples per runner and writes [BENCHMARKS.md](./BENCHMARKS.md). The report has one table per suite with the DOM library (jsdom with its installed version, or none for Node), wall time, sampled peak process-tree RSS, checkout revisions, and test counts for Vitest and this runner. It omits V8 heap sampling because the sampler changes the result of an upstream test. Mismatched counts or failures are reported without a speedup and cause a nonzero exit after the report is written. Use `--help` to list workload names.

Keep the `tanstack-query` and `vue-core` checkouts alongside this project. The benchmark configs reuse upstream transforms and setup without editing the test files. From this project's root, run:

```sh
node dist/cli.js run --root ../tanstack-query/packages/react-query \
  --config "$PWD/benchmarks/tanstack.compat.mts" --maxWorkers 2
node dist/cli.js run --root ../vue-core \
  --config "$PWD/benchmarks/vue.compat.mts" --maxWorkers 2
```

For comparison, run `pnpm exec vitest run --maxWorkers=2 --typecheck.enabled=false --coverage.enabled=false` from TanStack Query's `packages/react-query` directory and `pnpm exec vitest run --project unit --maxWorkers=2 packages/reactivity` from Vue core. Record each checkout's commit and compare test counts before comparing runtimes.

Two more sibling checkouts can reuse their upstream configs directly. Run each pair from the checkout root, after installing its locked dependencies:

```sh
# Zustand (tests/ as selected by the upstream config)
./node_modules/.bin/vitest run --config vitest.config.mts --maxWorkers=2 --coverage.enabled=false
node ../custom-test-runner/dist/cli.js run tests/ --config vitest.config.mts --maxWorkers 2 --vitest-alias

# Zod (core runtime tests only; no typecheck or alternate projects)
./node_modules/.bin/vitest run packages/zod/src/ --config vitest.root.mjs --maxWorkers=2 --typecheck.enabled=false
node ../custom-test-runner/dist/cli.js run packages/zod/src/ --config vitest.root.mjs --maxWorkers 2 --vitest-alias
```

For Vite, build the runtime bundle first. This comparison uses selected module-runner, config, environment, logging, transform, and source-map unit tests. The upstream comparison uses the upstream configuration; the benchmark script runs the custom runner with isolated workers. The custom runner's compatibility configs externalize the prebuilt Vite entry by both package name and file URL; Vite source under test still goes through SSR transforms.

```bash
# From the Vite checkout
pnpm --filter vite run build-bundle
files=(
  packages/vite/src/module-runner/__tests__/
  packages/vite/src/node/__tests__/{config,env,logger,oxc,runnerImport,sourcemap}.spec.ts
)
./node_modules/.bin/vitest run "${files[@]}" --config vitest.config.ts --maxWorkers=2
node ../custom-test-runner/dist/cli.js run "${files[@]}" --config ../custom-test-runner/benchmarks/vite.compat.mts --maxWorkers 2 --vitest-alias
node ../custom-test-runner/dist/cli.js run "${files[@]}" --config ../custom-test-runner/benchmarks/vite.vm.compat.mts --maxWorkers 4 --vitest-alias
```

VueUse's compatibility config selects one upstream project at a time: `server` runs in Node, and `unit` runs in jsdom. Neither run needs a Playwright browser. The adapter lets Node load Vue's CommonJS entry instead of inlining it as ESM.

```sh
# From the VueUse checkout
for project in server unit; do
  ./node_modules/.bin/vitest run --project "$project" --maxWorkers=2 --coverage.enabled=false
  TZ=UTC-1 VUEUSE_PROJECT="$project" node ../custom-test-runner/dist/cli.js run \
    --config ../custom-test-runner/benchmarks/vueuse.compat.mts --maxWorkers 2
done
```
