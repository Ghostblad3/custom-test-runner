# Upstream test-runner benchmarks

Measured 2026-12-21T11:58:35.740Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
3 sample(s) per runner, max 4 workers; runners and workloads never overlap.
Vitest runs each checkout with its original config and default pool. The custom runner runs in two modes: `workers` uses its default isolation (`test.isolate: true`, a fresh worker per file), and `vm` uses `test.isolate: 'vm'` and `vmNative: true` (a per-file VM mode that has since been removed; the numbers below are historical, and the current `isolate: false` + `vm: true` mode is not covered by them) through a generated config wrapper around each suite’s config.
DOM: each suite’s environment comes from its upstream config. `jsdom` rows report the jsdom version installed in that checkout; `none` rows run in Node without a DOM.
Baseline uses each checkout’s installed Vitest. Runner order rotates across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.
Parity compares passed/failed/skipped/todo counts against Vitest. Speedup is reported only when every run passes with counts identical to Vitest. `not run` means that mode was not selected with `--pool`.
See the [bulk inline snapshot benchmarks](./perfvormance.md#bulk-inline-snapshot-updates) for update speed and JavaScript heap measurements.

| Suite | Revision | DOM | Vitest counts | Workers counts | VM counts | Vitest wall (s) | Workers wall (s) | VM wall (s) | Vitest / workers | Vitest / VM | Vitest RSS (MiB) | Workers RSS (MiB) | VM RSS (MiB) |
| --- | --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | jsdom 27.4.0 | 449/0/0/0 | 449/0/0/0 | 449/0/0/0 | 6.91 | 6.29 | 4.95 | 1.10x | 1.40x | 252.6 | 1146.4 | 1644.2 |
| vue-reactivity | `c4718f1` | none (Node) | 487/0/4/0 | 487/0/4/0 | 487/0/4/0 | 1.65 | 1.45 | 1.43 | 1.14x | 1.15x | 502.4 | 494.2 | 601.8 |
| zustand | `e76346b` | jsdom 31.0.0 | 289/0/0/0 | 289/0/0/0 | 289/0/0/0 | 2.66 | 1.96 | 1.42 | 1.36x | 1.87x | 171.0 | 714.6 | 867.6 |
| zod | `e330964` | none (Node) | 2898/0/0/0 | 2898/0/0/0 | 2898/0/0/0 | 18.66 | 13.86 | 10.05 | 1.35x | 1.86x | 415.5 | 1099.6 | 2313.4 |
| vite | `e89f649` | none (Node) | 161/0/0/0 | 161/0/0/0 | 161/0/0/0 | 1.61 | 2.10 | 2.27 | 0.77x | 0.71x | 263.3 | 611.1 | 629.6 |
| vueuse-server | `51bd204` | none (Node) | 2/0/0/0 | 2/0/0/0 | 2/0/0/0 | 0.60 | 0.68 | 0.70 | 0.88x | 0.86x | 182.8 | 244.6 | 267.5 |
| vueuse-unit | `51bd204` | jsdom 30.1.3 | 964/0/1/1 | 964/0/1/1 | 964/0/1/1 | 28.33 | 21.14 | 9.03 | 1.34x | 3.14x | 257.3 | 986.1 | 2138.8 |

Table values are medians. Ratios are Vitest wall time divided by the custom runner’s wall time, so a value above 1x means the custom runner was faster.

## Findings

- workers: lower wall time than Vitest for react-query, vue-reactivity, zustand, zod, vueuse-unit.
- workers: higher wall time than Vitest for vite, vueuse-server.
- vm: lower wall time than Vitest for react-query, vue-reactivity, zustand, zod, vueuse-unit.
- vm: higher wall time than Vitest for vite, vueuse-server.

## Individual samples

### react-query (Vitest 5.0.5, DOM jsdom 27.4.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 6.39 | 29.42 | 6.23 | 253.4 | 449/0/0/0 | 0 |
| workers | 5.84 | 26.71 | 2.77 | 1141.8 | 449/0/0/0 | 0 |
| vm | 4.95 | 19.23 | 2.82 | 1684.5 | 449/0/0/0 | 0 |
| workers | 6.49 | 28.69 | 3.10 | 1148.1 | 449/0/0/0 | 0 |
| vm | 8.80 | 17.79 | 2.83 | 1620.6 | 449/0/0/0 | 0 |
| vitest | 6.91 | 32.57 | 5.90 | 251.3 | 449/0/0/0 | 0 |
| vm | 4.64 | 18.31 | 2.94 | 1644.2 | 449/0/0/0 | 0 |
| vitest | 6.91 | 32.89 | 5.73 | 252.6 | 449/0/0/0 | 0 |
| workers | 6.29 | 29.14 | 2.66 | 1146.4 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12, DOM none (Node))

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.64 | 5.08 | 0.67 | 502.4 | 487/0/4/0 | 0 |
| workers | 1.40 | 3.18 | 0.52 | 494.2 | 487/0/4/0 | 0 |
| vm | 1.43 | 3.37 | 0.67 | 601.8 | 487/0/4/0 | 0 |
| workers | 4.34 | 3.14 | 0.67 | 487.7 | 487/0/4/0 | 0 |
| vm | 1.40 | 3.26 | 0.67 | 597.1 | 487/0/4/0 | 0 |
| vitest | 1.67 | 5.31 | 0.77 | 505.9 | 487/0/4/0 | 0 |
| vm | 1.47 | 3.58 | 0.56 | 602.6 | 487/0/4/0 | 0 |
| vitest | 1.65 | 5.34 | 0.79 | 490.4 | 487/0/4/0 | 0 |
| workers | 1.45 | 3.18 | 0.62 | 495.2 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0, DOM jsdom 31.0.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 2.71 | 11.03 | 3.21 | 171.0 | 289/0/0/0 | 0 |
| workers | 1.99 | 8.16 | 1.09 | 714.6 | 289/0/0/0 | 0 |
| vm | 1.47 | 5.66 | 0.71 | 867.0 | 289/0/0/0 | 0 |
| workers | 1.96 | 8.17 | 1.15 | 715.2 | 289/0/0/0 | 0 |
| vm | 1.42 | 5.26 | 0.75 | 867.6 | 289/0/0/0 | 0 |
| vitest | 2.55 | 10.75 | 2.89 | 169.5 | 289/0/0/0 | 0 |
| vm | 1.37 | 5.15 | 0.71 | 877.9 | 289/0/0/0 | 0 |
| vitest | 2.66 | 11.35 | 2.94 | 178.4 | 289/0/0/0 | 0 |
| workers | 1.95 | 8.58 | 0.80 | 692.7 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5, DOM none (Node))

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 19.26 | 62.63 | 11.36 | 468.2 | 2898/0/0/0 | 0 |
| workers | 10.55 | 30.08 | 4.94 | 1120.9 | 2898/0/0/0 | 0 |
| vm | 10.05 | 24.63 | 4.85 | 2268.7 | 2898/0/0/0 | 0 |
| workers | 13.86 | 31.74 | 4.46 | 1066.7 | 2898/0/0/0 | 0 |
| vm | 10.05 | 24.81 | 4.90 | 2363.7 | 2898/0/0/0 | 0 |
| vitest | 18.66 | 59.77 | 11.60 | 415.5 | 2898/0/0/0 | 0 |
| vm | 10.23 | 25.70 | 5.06 | 2313.4 | 2898/0/0/0 | 0 |
| vitest | 16.23 | 62.38 | 11.38 | 392.6 | 2898/0/0/0 | 0 |
| workers | 13.97 | 31.75 | 4.89 | 1099.6 | 2898/0/0/0 | 0 |

### vite (Vitest 5.1.2, DOM none (Node))

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.73 | 3.64 | 1.04 | 258.6 | 161/0/0/0 | 0 |
| workers | 2.10 | 3.72 | 1.03 | 604.1 | 161/0/0/0 | 0 |
| vm | 2.15 | 4.10 | 1.08 | 636.1 | 161/0/0/0 | 0 |
| workers | 2.06 | 3.52 | 1.14 | 611.1 | 161/0/0/0 | 0 |
| vm | 2.27 | 4.38 | 1.11 | 629.6 | 161/0/0/0 | 0 |
| vitest | 1.61 | 3.73 | 0.78 | 268.1 | 161/0/0/0 | 0 |
| vm | 2.43 | 4.51 | 1.22 | 628.9 | 161/0/0/0 | 0 |
| vitest | 1.55 | 3.40 | 0.87 | 263.3 | 161/0/0/0 | 0 |
| workers | 2.12 | 3.72 | 1.08 | 612.9 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0, DOM none (Node))

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.60 | 0.77 | 0.17 | 183.5 | 2/0/0/0 | 0 |
| workers | 0.67 | 0.82 | 0.14 | 244.6 | 2/0/0/0 | 0 |
| vm | 0.75 | 1.00 | 0.15 | 267.5 | 2/0/0/0 | 0 |
| workers | 0.68 | 0.68 | 0.24 | 250.0 | 2/0/0/0 | 0 |
| vm | 0.69 | 0.93 | 0.11 | 263.1 | 2/0/0/0 | 0 |
| vitest | 0.60 | 0.70 | 0.25 | 182.8 | 2/0/0/0 | 0 |
| vm | 0.70 | 0.81 | 0.25 | 268.4 | 2/0/0/0 | 0 |
| vitest | 0.57 | 0.74 | 0.17 | 180.8 | 2/0/0/0 | 0 |
| workers | 3.63 | 0.89 | 0.11 | 237.9 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0, DOM jsdom 30.1.3)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 25.35 | 112.58 | 23.22 | 254.9 | 964/0/1/1 | 0 |
| workers | 21.14 | 77.94 | 7.77 | 985.8 | 964/0/1/1 | 0 |
| vm | 9.22 | 27.32 | 5.09 | 2156.7 | 964/0/1/1 | 0 |
| workers | 21.76 | 80.39 | 7.87 | 986.1 | 964/0/1/1 | 0 |
| vm | 9.03 | 27.19 | 4.91 | 2138.8 | 964/0/1/1 | 0 |
| vitest | 28.33 | 114.18 | 24.04 | 264.4 | 964/0/1/1 | 0 |
| vm | 9.01 | 26.71 | 5.02 | 2137.0 | 964/0/1/1 | 0 |
| vitest | 28.58 | 115.68 | 23.47 | 257.3 | 964/0/1/1 | 0 |
| workers | 18.56 | 79.49 | 7.79 | 1009.4 | 964/0/1/1 | 0 |
