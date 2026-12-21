# Upstream test-runner benchmarks

Measured 2026-12-21T11:31:43.671Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
3 sample(s) per runner, max 4 workers; runners and workloads never overlap.
Vitest runs each checkout with its original config and default pool. The custom runner runs in two modes: `workers` uses its default isolation (`test.isolate: true`, a fresh worker per file), and `vm` uses `test.isolate: 'vm'` and `vmNative: true` through a generated config wrapper around each suite’s config.
DOM: each suite’s environment comes from its upstream config. `jsdom` rows report the jsdom version installed in that checkout; `none` rows run in Node without a DOM.
Baseline uses each checkout’s installed Vitest. Runner order rotates across samples; each invocation gets a fresh Node compile-cache directory. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is GNU time’s peak resident set size for the largest process, not the sum of simultaneous child processes. Worker threads share their process RSS.
No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.
Parity compares passed/failed/skipped/todo counts against Vitest. Speedup is reported only when every run passes with counts identical to Vitest. `not run` means that mode was not selected with `--pool`.
See the [bulk inline snapshot benchmarks](./perfvormance.md#bulk-inline-snapshot-updates) for update speed and JavaScript heap measurements.

| Suite | Revision | DOM | Vitest counts | Workers counts | VM counts | Vitest wall (s) | Workers wall (s) | VM wall (s) | Vitest / workers | Vitest / VM | Vitest RSS (MiB) | Workers RSS (MiB) | VM RSS (MiB) |
| --- | --- | --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| react-query | `40991b1` | jsdom 27.4.0 | 449/0/0/0 | 449/0/0/0 | 449/0/0/0 | 6.88 | 6.55 | 4.66 | 1.05x | 1.48x | 250.9 | 1143.1 | 1665.4 |
| vue-reactivity | `c4718f1` | none (Node) | 487/0/4/0 | 487/0/4/0 | 487/0/4/0 | 1.64 | 1.36 | 1.40 | 1.21x | 1.17x | 496.3 | 490.4 | 597.9 |
| zustand | `e76346b` | jsdom 31.0.0 | 289/0/0/0 | 289/0/0/0 | 289/0/0/0 | 2.56 | 1.92 | 1.42 | 1.33x | 1.80x | 176.7 | 700.1 | 866.6 |
| zod | `e330964` | none (Node) | 2898/0/0/0 | 2898/0/0/0 | 2898/0/0/0 | 16.82 | 11.31 | 10.29 | 1.49x | 1.63x | 518.6 | 1092.9 | 2412.7 |
| vite | `e89f649` | none (Node) | 161/0/0/0 | 161/0/0/0 | 161/0/0/0 | 1.61 | 2.17 | 2.29 | 0.74x | 0.70x | 263.3 | 625.3 | 658.2 |
| vueuse-server | `51bd204` | none (Node) | 2/0/0/0 | 2/0/0/0 | 2/0/0/0 | 0.59 | 0.69 | 0.73 | 0.86x | 0.81x | 176.1 | 246.1 | 266.8 |
| vueuse-unit | `51bd204` | jsdom 30.1.3 | 964/0/1/1 | 964/0/1/1 | 964/0/1/1 | 25.87 | 19.13 | 12.09 | 1.35x | 2.14x | 260.5 | 993.5 | 2147.4 |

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
| vitest | 6.88 | 30.53 | 6.38 | 250.5 | 449/0/0/0 | 0 |
| workers | 8.89 | 27.16 | 2.92 | 1127.0 | 449/0/0/0 | 0 |
| vm | 4.66 | 18.29 | 2.41 | 1665.4 | 449/0/0/0 | 0 |
| workers | 6.55 | 29.00 | 3.45 | 1172.4 | 449/0/0/0 | 0 |
| vm | 4.61 | 18.22 | 2.69 | 1621.4 | 449/0/0/0 | 0 |
| vitest | 6.95 | 32.91 | 5.82 | 250.9 | 449/0/0/0 | 0 |
| vm | 7.61 | 18.08 | 2.82 | 1667.8 | 449/0/0/0 | 0 |
| vitest | 6.75 | 32.18 | 5.90 | 251.6 | 449/0/0/0 | 0 |
| workers | 6.26 | 28.62 | 2.99 | 1143.1 | 449/0/0/0 | 0 |

### vue-reactivity (Vitest 4.1.12, DOM none (Node))

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.70 | 4.72 | 0.97 | 496.3 | 487/0/4/0 | 0 |
| workers | 1.35 | 3.05 | 0.48 | 490.4 | 487/0/4/0 | 0 |
| vm | 1.40 | 3.26 | 0.66 | 593.1 | 487/0/4/0 | 0 |
| workers | 1.36 | 3.11 | 0.55 | 491.0 | 487/0/4/0 | 0 |
| vm | 1.41 | 3.20 | 0.70 | 613.1 | 487/0/4/0 | 0 |
| vitest | 1.64 | 4.98 | 0.76 | 505.4 | 487/0/4/0 | 0 |
| vm | 1.40 | 3.44 | 0.50 | 597.9 | 487/0/4/0 | 0 |
| vitest | 1.64 | 5.15 | 0.73 | 483.8 | 487/0/4/0 | 0 |
| workers | 1.40 | 3.12 | 0.54 | 481.4 | 487/0/4/0 | 0 |

### zustand (Vitest 5.1.0, DOM jsdom 31.0.0)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 2.61 | 10.71 | 2.99 | 175.2 | 289/0/0/0 | 0 |
| workers | 1.87 | 7.80 | 0.92 | 697.0 | 289/0/0/0 | 0 |
| vm | 4.30 | 5.20 | 0.70 | 865.0 | 289/0/0/0 | 0 |
| workers | 1.92 | 8.36 | 0.81 | 700.1 | 289/0/0/0 | 0 |
| vm | 1.42 | 5.31 | 0.84 | 866.6 | 289/0/0/0 | 0 |
| vitest | 2.56 | 10.65 | 2.98 | 178.7 | 289/0/0/0 | 0 |
| vm | 1.41 | 5.08 | 0.83 | 873.2 | 289/0/0/0 | 0 |
| vitest | 2.49 | 10.55 | 2.49 | 176.7 | 289/0/0/0 | 0 |
| workers | 2.00 | 8.47 | 0.93 | 700.8 | 289/0/0/0 | 0 |

### zod (Vitest 4.1.5, DOM none (Node))

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 15.91 | 61.08 | 11.32 | 469.8 | 2898/0/0/0 | 0 |
| workers | 13.46 | 30.03 | 4.76 | 1081.9 | 2898/0/0/0 | 0 |
| vm | 9.67 | 23.42 | 5.18 | 2473.3 | 2898/0/0/0 | 0 |
| workers | 11.31 | 32.43 | 5.10 | 1100.5 | 2898/0/0/0 | 0 |
| vm | 12.72 | 24.00 | 5.23 | 2412.7 | 2898/0/0/0 | 0 |
| vitest | 16.82 | 64.46 | 11.38 | 518.6 | 2898/0/0/0 | 0 |
| vm | 10.29 | 25.10 | 5.30 | 2372.5 | 2898/0/0/0 | 0 |
| vitest | 18.73 | 59.64 | 11.75 | 521.0 | 2898/0/0/0 | 0 |
| workers | 11.11 | 31.57 | 5.09 | 1092.9 | 2898/0/0/0 | 0 |

### vite (Vitest 5.1.2, DOM none (Node))

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 1.65 | 3.34 | 1.10 | 250.1 | 161/0/0/0 | 0 |
| workers | 2.17 | 3.82 | 1.12 | 643.8 | 161/0/0/0 | 0 |
| vm | 5.30 | 4.71 | 1.14 | 681.9 | 161/0/0/0 | 0 |
| workers | 2.13 | 3.95 | 0.84 | 599.5 | 161/0/0/0 | 0 |
| vm | 2.29 | 4.35 | 1.11 | 628.0 | 161/0/0/0 | 0 |
| vitest | 1.61 | 3.44 | 0.95 | 263.3 | 161/0/0/0 | 0 |
| vm | 2.21 | 4.32 | 1.03 | 658.2 | 161/0/0/0 | 0 |
| vitest | 1.57 | 3.42 | 0.84 | 264.0 | 161/0/0/0 | 0 |
| workers | 2.19 | 3.92 | 1.13 | 625.3 | 161/0/0/0 | 0 |

### vueuse-server (Vitest 5.1.0, DOM none (Node))

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 0.62 | 0.74 | 0.28 | 179.6 | 2/0/0/0 | 0 |
| workers | 0.67 | 0.82 | 0.14 | 246.1 | 2/0/0/0 | 0 |
| vm | 0.75 | 0.93 | 0.18 | 256.7 | 2/0/0/0 | 0 |
| workers | 0.69 | 0.78 | 0.18 | 248.8 | 2/0/0/0 | 0 |
| vm | 0.73 | 0.87 | 0.20 | 266.8 | 2/0/0/0 | 0 |
| vitest | 0.59 | 0.76 | 0.19 | 176.1 | 2/0/0/0 | 0 |
| vm | 0.70 | 0.88 | 0.19 | 268.6 | 2/0/0/0 | 0 |
| vitest | 0.59 | 0.81 | 0.11 | 172.1 | 2/0/0/0 | 0 |
| workers | 0.69 | 0.88 | 0.11 | 244.2 | 2/0/0/0 | 0 |

### vueuse-unit (Vitest 5.1.0, DOM jsdom 30.1.3)

| Runner | Wall (s) | User (s) | System (s) | RSS (MiB) | Counts | Exit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| vitest | 27.72 | 109.81 | 22.89 | 260.5 | 964/0/1/1 | 0 |
| workers | 19.03 | 80.16 | 8.57 | 1005.5 | 964/0/1/1 | 0 |
| vm | 12.26 | 27.88 | 5.39 | 2170.8 | 964/0/1/1 | 0 |
| workers | 19.13 | 82.02 | 7.93 | 989.0 | 964/0/1/1 | 0 |
| vm | 12.00 | 26.48 | 5.27 | 2147.4 | 964/0/1/1 | 0 |
| vitest | 25.87 | 116.72 | 23.44 | 259.0 | 964/0/1/1 | 0 |
| vm | 12.09 | 26.72 | 5.42 | 2141.7 | 964/0/1/1 | 0 |
| vitest | 25.75 | 115.75 | 23.62 | 263.0 | 964/0/1/1 | 0 |
| workers | 21.64 | 79.95 | 7.61 | 993.5 | 964/0/1/1 | 0 |
