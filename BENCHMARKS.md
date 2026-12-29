# Upstream test-runner benchmarks

Measured 2026-12-29T15:06:15.305Z with Node v26.15.0 on linux/x64 (12th Gen Intel(R) Core(TM) i5-12500H, 16 available logical CPUs).
3 sample(s) per runner, max 4 workers; runners and workloads never overlap.
Vitest runs each checkout with its original config and default pool. The custom runner runs with its default isolation (`test.isolate: true`, a fresh worker per file).
DOM: each suite’s environment comes from its upstream config. `jsdom` rows report the jsdom version installed in that checkout; `none` rows run in Node without a DOM.
Baseline uses each checkout’s installed Vitest. Runner order rotates across samples. Each runner and workload uses a persistent Node compile-cache directory, warmed before its samples and retained between benchmark invocations. OS caches are not cleared.

Wall time includes startup, collection, tests, and reporting. CPU is user + system time (see individual samples below).
RSS is the peak sampled sum of resident memory across the process tree (100 ms interval); shared pages may be counted in multiple processes and brief peaks may be missed. Worker threads share their process RSS.
No JavaScript heap sampler or NODE_OPTIONS preload is used because preloading changes a V8-sensitive upstream test under the custom runner. Vitest writes JSON and the custom runner writes its usual text results to files.
Parity compares passed/failed/skipped/todo counts against Vitest. Speedup is reported only when every run passes with counts identical to Vitest.

| Suite          | Revision  | DOM          | Vitest counts | Workers counts | Vitest wall (s) | Workers wall (s) | Vitest / workers | Vitest RSS (MiB) | Workers RSS (MiB) |
| -------------- | --------- | ------------ | ------------- | -------------- | --------------: | ---------------: | ---------------: | ---------------: | ----------------: |
| react-query    | `40991b1` | jsdom 27.4.0 | 449/0/0/0     | 449/0/0/0      |            6.50 |             5.76 |            1.13x |           1158.5 |            1174.3 |
| vue-reactivity | `c4718f1` | none (Node)  | 487/0/4/0     | 487/0/4/0      |            1.55 |             1.00 |            1.55x |            488.5 |             499.4 |
| zustand        | `e76346b` | jsdom 31.0.0 | 289/0/0/0     | 289/0/0/0      |            2.33 |             1.82 |            1.28x |            772.6 |             712.2 |
| zod            | `e330964` | none (Node)  | 2898/0/0/0    | 2898/0/0/0     |           16.10 |            10.23 |            1.57x |           1220.0 |            1158.8 |
| vite           | `e89f649` | none (Node)  | 161/0/0/0     | 161/0/0/0      |            1.39 |             1.65 |            0.84x |            627.8 |             665.5 |
| vueuse-server  | `51bd204` | none (Node)  | 2/0/0/0       | 2/0/0/0        |            0.43 |             0.47 |            0.91x |            258.9 |             270.5 |
| vueuse-unit    | `51bd204` | jsdom 30.1.3 | 964/0/1/1     | 964/0/1/1      |           28.07 |            17.06 |            1.65x |           1119.0 |             995.5 |

Table values are medians. Ratios are Vitest wall time divided by the custom runner’s wall time, so a value above 1x means the custom runner was faster.

## Findings

- workers: lower wall time than Vitest for react-query, vue-reactivity, zustand, zod, vueuse-unit.
- workers: higher wall time than Vitest for vite, vueuse-server.

## Individual samples

### react-query (Vitest 5.0.5, DOM jsdom 27.4.0)

| Runner  | Wall (s) | User (s) | System (s) | RSS (MiB) |    Counts | Exit |
| ------- | -------: | -------: | ---------: | --------: | --------: | ---: |
| vitest  |     6.48 |    31.14 |       5.21 |    1158.5 | 449/0/0/0 |    0 |
| workers |     5.58 |    27.24 |       2.45 |    1175.1 | 449/0/0/0 |    0 |
| workers |     5.78 |    28.91 |       2.44 |    1163.8 | 449/0/0/0 |    0 |
| vitest  |     9.48 |    31.27 |       4.99 |    1163.8 | 449/0/0/0 |    0 |
| vitest  |     6.50 |    31.47 |       5.25 |    1158.0 | 449/0/0/0 |    0 |
| workers |     5.76 |    27.92 |       2.75 |    1174.3 | 449/0/0/0 |    0 |

### vue-reactivity (Vitest 4.1.12, DOM none (Node))

| Runner  | Wall (s) | User (s) | System (s) | RSS (MiB) |    Counts | Exit |
| ------- | -------: | -------: | ---------: | --------: | --------: | ---: |
| vitest  |     1.45 |     4.77 |       0.69 |     488.5 | 487/0/4/0 |    0 |
| workers |     1.00 |     2.75 |       0.51 |     499.4 | 487/0/4/0 |    0 |
| workers |     1.01 |     2.85 |       0.41 |     494.5 | 487/0/4/0 |    0 |
| vitest  |     1.66 |     5.37 |       0.88 |     487.0 | 487/0/4/0 |    0 |
| vitest  |     1.55 |     4.95 |       0.81 |     498.6 | 487/0/4/0 |    0 |
| workers |     1.00 |     2.77 |       0.56 |     510.9 | 487/0/4/0 |    0 |

### zustand (Vitest 5.1.0, DOM jsdom 31.0.0)

| Runner  | Wall (s) | User (s) | System (s) | RSS (MiB) |    Counts | Exit |
| ------- | -------: | -------: | ---------: | --------: | --------: | ---: |
| vitest  |     2.33 |     9.89 |       1.71 |     772.6 | 289/0/0/0 |    0 |
| workers |     1.97 |     8.55 |       1.08 |     701.1 | 289/0/0/0 |    0 |
| workers |     1.75 |     7.37 |       1.14 |     719.2 | 289/0/0/0 |    0 |
| vitest  |     2.54 |    10.89 |       1.76 |     784.3 | 289/0/0/0 |    0 |
| vitest  |     2.32 |     9.90 |       1.70 |     771.6 | 289/0/0/0 |    0 |
| workers |     1.82 |     7.93 |       0.96 |     712.2 | 289/0/0/0 |    0 |

### zod (Vitest 4.1.5, DOM none (Node))

| Runner  | Wall (s) | User (s) | System (s) | RSS (MiB) |     Counts | Exit |
| ------- | -------: | -------: | ---------: | --------: | ---------: | ---: |
| vitest  |    16.10 |    61.58 |      11.62 |    1220.0 | 2898/0/0/0 |    0 |
| workers |    13.12 |    31.60 |       4.25 |    1240.7 | 2898/0/0/0 |    0 |
| workers |    10.23 |    32.11 |       3.85 |    1140.6 | 2898/0/0/0 |    0 |
| vitest  |    15.76 |    60.78 |      11.22 |    1136.8 | 2898/0/0/0 |    0 |
| vitest  |    18.49 |    59.49 |      11.21 |    1250.9 | 2898/0/0/0 |    0 |
| workers |    10.00 |    31.84 |       3.74 |    1158.8 | 2898/0/0/0 |    0 |

### vite (Vitest 5.1.2, DOM none (Node))

| Runner  | Wall (s) | User (s) | System (s) | RSS (MiB) |    Counts | Exit |
| ------- | -------: | -------: | ---------: | --------: | --------: | ---: |
| vitest  |     1.36 |     2.88 |       0.95 |     636.5 | 161/0/0/0 |    0 |
| workers |     1.65 |     3.05 |       0.98 |     684.2 | 161/0/0/0 |    0 |
| workers |     4.65 |     3.28 |       0.92 |     665.5 | 161/0/0/0 |    0 |
| vitest  |     1.44 |     2.97 |       1.05 |     621.8 | 161/0/0/0 |    0 |
| vitest  |     1.39 |     2.76 |       1.06 |     627.8 | 161/0/0/0 |    0 |
| workers |     1.65 |     3.19 |       0.88 |     663.6 | 161/0/0/0 |    0 |

### vueuse-server (Vitest 5.1.0, DOM none (Node))

| Runner  | Wall (s) | User (s) | System (s) | RSS (MiB) |  Counts | Exit |
| ------- | -------: | -------: | ---------: | --------: | ------: | ---: |
| vitest  |     0.43 |     0.52 |       0.23 |     258.9 | 2/0/0/0 |    0 |
| workers |     0.47 |     0.59 |       0.16 |     271.5 | 2/0/0/0 |    0 |
| workers |     0.45 |     0.61 |       0.10 |     270.5 | 2/0/0/0 |    0 |
| vitest  |     0.43 |     0.60 |       0.16 |     257.6 | 2/0/0/0 |    0 |
| vitest  |     0.41 |     0.55 |       0.22 |     280.9 | 2/0/0/0 |    0 |
| workers |     0.48 |     0.67 |       0.12 |     264.6 | 2/0/0/0 |    0 |

### vueuse-unit (Vitest 5.1.0, DOM jsdom 30.1.3)

| Runner  | Wall (s) | User (s) | System (s) | RSS (MiB) |    Counts | Exit |
| ------- | -------: | -------: | ---------: | --------: | --------: | ---: |
| vitest  |    28.44 |   114.52 |      23.61 |    1119.0 | 964/0/1/1 |    0 |
| workers |    20.20 |    79.30 |       7.09 |     995.5 | 964/0/1/1 |    0 |
| workers |    16.91 |    78.18 |       6.47 |    1008.1 | 964/0/1/1 |    0 |
| vitest  |    28.07 |   113.89 |      21.93 |    1161.3 | 964/0/1/1 |    0 |
| vitest  |    27.86 |   113.20 |      21.28 |    1109.0 | 964/0/1/1 |    0 |
| workers |    17.06 |    77.81 |       7.28 |     994.7 | 964/0/1/1 |    0 |
