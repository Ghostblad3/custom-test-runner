# Vitest feature compatibility

The custom runner supports a subset of Vitest for Node and DOM-emulated tests. Matching an API name does not guarantee every Vitest overload or edge case works.

## Test execution and configuration

| Feature | Support |
| --- | --- |
| JavaScript, TypeScript, JSX, TSX, and ESM | Vite handles transforms and resolution. CommonJS test entry points are also supported. TypeScript is transpiled, not type-checked. |
| Existing `vitest` imports | `--vitest-alias` or `test.vitestAlias: true` redirects bare `import` and `require('vitest')` at runtime. It does not alias `vitest/config`, other subpaths, or TypeScript types. |
| Tests, suites, and hooks | `test`/`it`, `describe`/`suite`, nested suites, `beforeAll`, `afterAll`, `beforeEach`, `afterEach`, and `onTestFinished`. |
| Selecting and parameterizing tests | `.only`, `.skip`, `.todo`, `.skipIf`, `.runIf`, `.each` with arrays or tagged tables, and `test.for`/`it.for` with arrays. `.for` supplies the whole row and the test context separately. |
| Timeouts and retries | `testTimeout`, `hookTimeout`, and a per-test timeout. A per-test `{ retry: n }` reruns failed attempts with their per-test hooks and cleanup. |
| Node, jsdom, and happy-dom | Node is the default. Install the DOM emulator separately. The runner recognizes per-file `@vitest-environment` and `@custom-test-runner-environment` comments with the values `node`, `jsdom`, or `happy-dom`. `@vitest-environment-options` is not supported. React and Testing Library work with these emulated DOM environments; they do not provide real browser layout. |
| Worker isolation | `test.isolate: true` (default) starts a fresh worker per file. `false` shares globals and cached dependencies. The runner-specific experimental `test.vm: true` (with `isolate: false`) runs a worker's files in one shared VM context, but shares Node built-ins. The worker's own globals are used instead for unavailable happy-dom bundles or when `ssr.external` lists a `file://` URL or `.node` entry, unless `test.vmNative: true` opts into native modules for the latter. `maxWorkers` limits file parallelism; tests within a file run sequentially. |
| Config and setup | `include`, `exclude`, `setupFiles`, `globals`, `environmentOptions`, `clearMocks`, `restoreMocks`, and `server.deps.inline`. Vite plugins and aliases work through the loaded config. Use `custom-test-runner/config` for the runner's `defineConfig` helper. |
| CLI | One-shot `run`, positional file-path filters, `-t` for test-name filtering, `-u` for snapshot updates, and overrides for root, config, environment, and workers. |

## Assertions and snapshots

| Feature | Support |
| --- | --- |
| `expect`, `assert`, and `should` | Jest-style matchers and Chai assertions, including `.not`, `.resolves`, `.rejects`, asymmetric matchers, `expect.extend`, and common Vitest spy matcher aliases. Spy aliases include `toBeCalled`, `toBeCalledTimes`, `toBeCalledWith`, `toBeLastCalledWith`, `toReturn`, `toReturnTimes`, and `toReturnWith`. Not every Vitest matcher is implemented. |
| Assertion helpers | `expect.assertions`, `expect.hasAssertions`, `expect.soft`, `expect.poll`, and standard-schema matching. `expect.poll` does not support throw or snapshot matchers. |
| DOM matchers | `@testing-library/jest-dom/vitest` works with the runtime alias. Without the alias, register `@testing-library/jest-dom/matchers` with `expect.extend`. |
| Snapshots | Inline, external, file, and thrown-error snapshots; custom serializers; `-u` updates. New external snapshots use JSON. Alias mode reads and updates existing Vitest snapshot files containing static entries, without executing them. Inline updates support direct matcher calls. |
| Type assertions | `expectTypeOf` and `assertType` are exported. Run `tsc --noEmit` separately to check them. |

## Mocks and timers

| Feature | Support |
| --- | --- |
| Mock functions and spies | `vi.fn`, `vi.spyOn`, `vi.isMockFunction`, `vi.mocked`, `vi.when`, and `vi.clearAllMocks`/`vi.resetAllMocks`/`vi.restoreAllMocks`. Spying on namespace exports requires Vite-transformed ESM; native ESM namespaces remain immutable. |
| ESM module mocking | Hoisted top-level `vi.mock`, `vi.unmock`, and `vi.hoisted`; `vi.doMock` and `vi.doUnmock` for subsequent imports; `vi.importActual`, `vi.importMock`, asynchronous factories, and typed `import()` targets for mocks. `vi.resetModules` resets Vite module evaluation for subsequent imports while retaining transforms and source maps. Node's native cache is unchanged. |
| CommonJS mocking | Direct and transitive `require()` calls can be intercepted within a worker. Register mocks before loading the module, use synchronous factories, and use `vi.requireActual` for the original. Native CommonJS resolution does not use Vite aliases. |
| Manual and automatic mocks | Supports opt-in `__mocks__` files and automatic mocks for functions and classes. Automatic class mocks do not run the original constructor or instance field initializers. |
| Fake timers and dates | Fake and real timers, mocked system time, timer counts, timer and tick draining, and synchronous/asynchronous timer advancement. `node:timers`, `node:timers/promises`, `nextTick`, and `queueMicrotask` stay native by default. |
| Globals and waiting | `vi.stubGlobal`, `vi.unstubAllGlobals`, and `vi.waitFor`. `vi.waitFor` retries thrown errors and rejections, returns the successful value, and advances fake timers during checks. |

## Not supported

- Browser mode, browser providers, and ARIA snapshots.
- Concurrent tests within a file, shuffling, seeded repeats, and configurable worker pools.
- Watch mode, the Vitest UI, coverage, built-in type-checking, and Vitest reporter plugins.
- Vitest project orchestration. Select individual projects with separate runner configurations, as in the VueUse adapter.
- Other Vitest-specific APIs such as `vi.waitUntil`, `vi.stubEnv`, and `onTestFailed`.

See the [README](./README.md) for migration instructions and [benchmark results](./BENCHMARKS.md) for the tested upstream workloads and their remaining compatibility gaps.
