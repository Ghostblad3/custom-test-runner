# Vitest vs custom-test-runner: react-experimental-benchmarks

Generated 2026-12-28. Three React apps with the same 1000 test files and the same 1835 test cases, differing in how much source sits behind the components.

## 1. The three repos

| | react-app | react-app-global-mui-mocks | react-app-heavy-barrelled |
|---|---|---|---|
| Source files (`src`) | 2004 | 2005 | 3005 |
| Test files | 1000 | 1000 | 1000 |
| Test cases | 1835 | 1835 | 1835 |
| Extra vs baseline | none | `src/tests/muiMocks.tsx` (global `@mui/material` mock) | 1000 `Heavy000N.tsx` components plus `barrel-components/index.ts` (2000 lines of re-exports) |
| `src/tests/setup.ts` | `afterEach(cleanup)` | `vi.mock('@mui/material', muiMocks)` plus `afterEach(cleanup)` | identical to react-app |
| Dependencies (`package.json`) | identical to heavy-barrelled | identical devDependencies to react-app | identical to react-app |

Shared installed versions in all three: vitest 5.1.2, vite 8.4.6, happy-dom 21.0.4, React 19.3, MUI 9.6.

The `vite.config.ts` test block is identical in all three repos:

```ts
test: {
  environment: 'happy-dom',
  setupFiles: ['./src/tests/setup.ts'],
  isolate: false,
  fsModuleCache: false,
  pool: 'threads', experimental: { diagnostics: false },
},
```

## 2. Vitest config (as used by `npm test`)

`npm test` runs `NODE_OPTIONS="--import ./scripts/compile-cache.mjs" vitest run`, so Vitest reads `vite.config.ts` (the `test` block above) and the compile-cache preload is active. The timings below run Vitest directly with the same preload.

Notes:
- `isolate: false` is set in the config, so test files share worker contexts. Each test file's `afterEach(cleanup)` is needed for that reason (the comment in the setup file says so).
- `pool: 'threads'` and `experimental` are written inline on one line in each file, which looks like a formatting artifact. Vitest 5.1.2 accepted the config and all tests passed. I did not confirm which pool Vitest actually used.
- `fsModuleCache: false` is set in the config. I did not check whether Vitest uses it in this version.

## 3. custom-test-runner config (as used by `run --root . --vitest-alias`)

The runner loads the app's `vite.config.ts` automatically (`configNames` in `src/cli/config.ts` includes `vite.config`). It reads these `test` options (from `src/cli/main.ts`):

| Option | Value in these repos | Runner behavior |
|---|---|---|
| `isolate` | `false` (from config) | worker threads reused across files; `historySchedule` defaults on. Overridable on the CLI with `--isolate` or `--no-isolate` (CLI wins over config) |
| `environment` | `happy-dom` | supported (`node`, `jsdom`, `happy-dom`) |
| `setupFiles` | `./src/tests/setup.ts` | read and run per file |
| `pool` | `threads` | not read: the runner has no configurable pool (its README says so); its workers are always `worker_threads` |
| `fsModuleCache`, `experimental` | set | not read by `main.ts` |
| `maxWorkers` | not set | default `min(availableParallelism, 8)` |
| `testTimeout` / `hookTimeout` | not set | defaults 5000 ms / 10000 ms |
| `historySchedule`, `vm` | not set | `historySchedule` on by default with `isolate: false`; `vm` off |
| CLI flags | `--vitest-alias`, optionally `--isolate` / `--no-isolate` | `--vitest-alias` makes `vitest` imports resolve to the runner |

The NODE_OPTIONS compile-cache preload is the same in both paths.

## 4. Timings

All runs in this section were done in one session, back to back, as direct `node` invocations with the same compile-cache preload (`NODE_OPTIONS="--import ./scripts/compile-cache.mjs"`):
- Vitest: `node node_modules/vitest/vitest.mjs run`
- runner: `node /home/igris/custom-test-runner/dist/cli.js run --root . --vitest-alias --no-isolate` (isolate: false) or `... --isolate` (isolate: true)

Every run passed all 1835 tests. Wall time is from GNU `time`. Three runs per cell.

### 4a. Wall time, isolate: false (runner) vs Vitest

| Repo | Vitest wall (3 runs) | Vitest median | Runner wall (3 runs) | Runner median | Vitest / runner |
|---|---|---|---|---|---|
| react-app | 11.98, 14.15, 13.82 s | **13.82 s** | 9.45, 8.88, 8.79 s | **8.88 s** | 1.56x |
| react-app-global-mui-mocks | 9.42, 9.18, 9.49 s | **9.42 s** | 6.31, 6.36, 6.16 s | **6.31 s** | 1.49x |
| react-app-heavy-barrelled | 21.79, 19.82, 19.08 s | **19.82 s** | 13.40, 12.48, 13.04 s | **13.04 s** | 1.52x |

### 4b. Wall time, isolate: true (runner)

The individual samples for this measurement were not retained in this report. The recorded react-app median was about 236 s, roughly 27 times the 8.9 s non-isolated median; all runs passed.

### 4c. Peak RSS (largest process, median of 3, same session)

| Repo | Vitest | Runner, isolate: false |
|---|---|---|
| react-app | 4.17 GiB | 2.34 GiB |
| react-app-global-mui-mocks | 1.49 GiB | 0.98 GiB |
| react-app-heavy-barrelled | 3.97 GiB | 2.52 GiB |

Caveats:
- The runner's workers are threads in one process. Vitest's `%M` is for its largest process, so memory figures are not directly comparable.
- Three runs per cell is a small sample. Host load moved between sessions: the same Vitest and runner commands ran about 20% slower in this session than in the previous one (react-app Vitest median 11.63 s then, 13.82 s now). Compare ratios within one session, not absolute times across sessions.

## 5. What the numbers show

- All runs pass the same 1835 tests, so the comparison is on equal workloads.
- With isolate: false, the runner is faster than Vitest on all three repos: Vitest takes 1.49–1.56x the runner's time in this session. The earlier session gave 1.33–1.44x; the ratio moves with host load.
- The reported largest-process RSS is lower for the runner in these samples, but the different process layouts prevent a direct total-memory comparison.
- isolate: true is much slower than isolate: false in the runner. The one repo measured (react-app) went from about 9 s to about 236 s. Isolate: true has not been measured for Vitest in this report.
- The heavy-barrelled repo is about 1.4–1.5x slower than react-app for both tools, with 1000 extra components. The likely cause is the larger module graph, but I have not profiled this.
- The mui-mocks repo is the fastest for both tools. The likely reason is the global MUI mock, which avoids loading real MUI in every test file; this is also not profiled.

## 6. Reproduce

```sh
# Vitest (from each app directory)
NODE_OPTIONS="--import ./scripts/compile-cache.mjs" node node_modules/vitest/vitest.mjs run

# custom-test-runner (from each app directory)
NODE_OPTIONS="--import ./scripts/compile-cache.mjs" node /home/igris/custom-test-runner/dist/cli.js run --root . --vitest-alias --no-isolate
NODE_OPTIONS="--import ./scripts/compile-cache.mjs" node /home/igris/custom-test-runner/dist/cli.js run --root . --vitest-alias --isolate
```

## 7. Randomized comparison with 20-second cooldowns (2026-12-30)

The `pnpm bench:react-experimental` script ran three samples for each app and runner after the async filesystem and Rolldown parsing changes. It shuffled all six app/runner combinations within each round and waited 20 seconds between runs. Both tools used each app's `vite.config.ts` and compile-cache preload. All 18 runs passed the same 1835 tests. Times are wall times printed by the script; the average is the sum of the three displayed samples divided by three.

| App | Runner | Round 1 | Round 2 | Round 3 | Average |
|---|---|---:|---:|---:|---:|
| react-app | Vitest | 16.2s | 15.2s | 15.2s | **15.5s** |
| react-app | custom-test-runner | 7.4s | 7.4s | 9.2s | **8.0s** |
| react-app-global-mui-mocks | Vitest | 6.5s | 6.4s | 6.8s | **6.6s** |
| react-app-global-mui-mocks | custom-test-runner | 4.3s | 3.8s | 4.7s | **4.3s** |
| react-app-heavy-barrelled | Vitest | 17.6s | 16.5s | 17.3s | **17.1s** |
| react-app-heavy-barrelled | custom-test-runner | 9.5s | 10.1s | 10.5s | **10.0s** |

| App | Vitest average | custom-test-runner average | Vitest / runner | Runner less wall time |
|---|---:|---:|---:|---:|
| react-app | 15.5s | 8.0s | 1.94x | **48.5%** |
| react-app-global-mui-mocks | 6.6s | 4.3s | 1.54x | **35.0%** |
| react-app-heavy-barrelled | 17.1s | 10.0s | 1.71x | **41.4%** |

The percentage is the runner's reduction in average wall time relative to Vitest, calculated from the unrounded averages of the displayed samples. Results are specific to this machine and run session; the cooldown reduces thermal drift but does not measure CPU temperature or frequency. This comparison does not isolate the effect of the async changes.
