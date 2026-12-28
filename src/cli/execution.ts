import type { ViteDevServer } from 'vite'
import type { Environment, TestConfig } from '../config.js'
import type { TestResult } from '../runner.js'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { basename, dirname, join, relative } from 'node:path'
import { buildDomBundle, findDomBundle } from '../dom-bundle.js'
import { createHoistTransform } from '../modules/hoists.js'
import { errorText, isEnvironment } from './config.js'
import type { PrewarmedWorker } from './prewarm.js'
import { createFileWorker } from './worker.js'

interface ExecutionOptions {
  root: string
  workers: number
  mode: Environment
  test: TestConfig
  setup: string[]
  vitestAlias: boolean
  isolate: boolean
  historySchedule: boolean
  stealWork: boolean
  update: boolean
  name?: string
  shuffle?: number
  testTimeout: number
  hookTimeout: number
}

/** Runs all test files with a bounded worker pool and closes the Vite server afterward. */
export async function runTestFiles(
  server: ViteDevServer,
  files: string[],
  options: ExecutionOptions,
  prewarmed?: PrewarmedWorker,
): Promise<TestResult[][]> {
  const results: TestResult[][] = []

  try {
    const environment = server.environments.ssr

    if (!environment) throw new Error('Vite SSR environment is required')

    // Explicit native entry points can pass realm-sensitive values to Node addons.
    const external = environment.config.resolve.external
    const nativeEntry = Array.isArray(external) && external.some(id => id.startsWith('file://') || id.endsWith('.node'))
    const rewriteHoists = createHoistTransform()
    const bundles = new Map<Environment, string>()
    let happyDomBuild: Promise<void> | undefined
    let next = 0
    const fileDurations: (number | undefined)[] = []

    async function workerOptions(mode: Environment) {
      const settings = createWorkerOptions(options, mode)

      if (nativeEntry && settings.vm && !settings.vmNative) settings.vm = false
      if (mode === 'node') return settings

      // Retry misses: the first run can finish building the bundle during execution.
      let domBundle = bundles.get(mode) ?? findDomBundle(options.root, mode)

      if (!domBundle && mode === 'happy-dom' && settings.vm) {
        happyDomBuild ??= buildDomBundle(options.root, mode)

        await happyDomBuild
        domBundle = findDomBundle(options.root, mode)

        if (!domBundle) return { ...settings, vm: false, domBundle: null }
      }

      if (domBundle) bundles.set(mode, domBundle)

      return { ...settings, domBundle: domBundle ?? null }
    }

    // The parent is idle while workers boot, so transform the first files before they ask for them.
    for (const file of files.slice(0, options.workers)) environment.warmupRequest(file).catch(() => {})
    // Workers wait on the parent for transforms, and the parent is idle about half the time. Each slot therefore
    // warms the files it will run next. Three rounds of the slot width was the measured best for the stride
    // schedule; deeper lookahead gave no further gain.
    const warmAhead = 3
    const warmed = new Set<number>()
    const warm = (index: number) => {
      if (index >= files.length || warmed.has(index)) return
      warmed.add(index)
      environment.warmupRequest(files[index]).catch(() => {})
    }

    const width = Math.min(options.workers, files.length)
    // Opt-in (historySchedule): balance slots using the per-file durations the previous run saved.
    const historyFile = join(options.root, 'node_modules', '.cache', 'custom-test-runner', 'durations.json')
    const useHistory = options.historySchedule
    const planned = useHistory ? planFromHistory(historyFile, files, width) : undefined
    const plan = planned?.slots
    // Saved timings change which files share a reused worker, so a run that uses them must say so and show the layout.
    if (plan) {
      const lines = plan.map((slot, s) => `  worker ${s + 1}: ${slot.map(i => relative(options.root, files[i])).join(', ') || '(none)'}`)

      process.stdout.write(
        `Scheduling isolate: false files with saved timings from ${relative(options.root, historyFile)}\n${lines.join('\n')}\n`,
      )
    }
    // Per-file cost used for stealing; all 1 without history, which makes it a file count.
    const cost = planned?.cost ?? files.map(() => 1)
    // A reused worker (isolate: false) carries state from one file to the next, so each slot takes a fixed
    // list of files, run in sorted order. Handing files out on completion would make the order depend on timing.
    // stealWork (opt-in) keeps the lists as the starting point, but an idle slot takes the last file of the
    // longest remaining list, which makes the file-to-worker mapping timing-dependent.
    const lists: number[][] | undefined =
      options.isolate === false && (plan || options.stealWork)
        ? plan ?? Array.from({ length: width }, (_, s) => files.flatMap((_, i) => (i % width === s ? [i] : [])))
        : undefined
    // Estimated cost still queued in each slot list. Without history every file costs 1, so this is the file count.
    const remaining = lists ? lists.map((list) => list.reduce((sum, index) => sum + cost[index], 0)) : []
    const takeOrSteal = (slot: number): number | undefined => {
      if (lists![slot].length) {
        const index = lists![slot].shift()!

        remaining[slot] -= cost[index]

        return index
      }

      // Steal from the slot with the most queued cost, not the most files: a list of a few slow files outweighs many fast ones.
      let victim = -1

      for (let k = 0; k < width; k++)
        if (lists![k].length && (victim < 0 || remaining[k] > remaining[victim])) victim = k

      if (victim < 0) return undefined

      // Move the back half of the victim's queue (at least one file) to this slot in one steal, so the thief
      // does not have to come back for every file. The thief then runs its new list from the front.
      const queue = lists![victim]
      const count = Math.ceil(queue.length / 2)
      const stolen = queue.splice(queue.length - count, count)

      for (const index of stolen) {
        remaining[victim] -= cost[index]
        remaining[slot] += cost[index]
      }
      lists![slot].push(...stolen)

      const index = lists![slot].shift()!

      remaining[slot] -= cost[index]

      return index
    }
    const pool = Array.from({ length: width }, async (_, slot) => {
      let cursor = slot
      const takeNext = (): number | undefined => {
        if (options.isolate !== false) return next < files.length ? next++ : undefined
        if (lists) return options.stealWork ? takeOrSteal(slot) : lists[slot].shift()
        if (cursor >= files.length) return undefined

        const index = cursor

        cursor += width

        return index
      }

      // One reusable worker per environment: a slot that alternates between node and happy-dom files keeps both,
      // instead of respawning a worker (and re-loading its DOM bundle and modules) on every switch.
      const workers = new Map<Environment, ReturnType<typeof createFileWorker>>()

      async function closeWorker(mode: Environment): Promise<void> {
        const previous = workers.get(mode)

        workers.delete(mode)
        await previous?.close()
      }

      try {
        for (let index = takeNext(); index !== undefined; index = takeNext()) {
          const file = files[index]
          let fileEnvironment: Environment = options.mode

          // Warm what this slot will actually take next, which depends on the schedule:
          // - dynamic (default): the shared queue, whose head is `next`
          // - history plan: this slot's remaining list
          // - stride (isolate: false): every `width` files after this one
          if (options.isolate !== false) {
            for (let j = next; j < Math.min(files.length, next + width * warmAhead); j++) warm(j)
          } else if (lists) {
            // The file just taken may be stolen from another slot, which never warmed it.
            warm(index)
            for (let k = 0; k < warmAhead && k < lists[slot].length; k++) warm(lists[slot][k])
          } else {
            for (let k = 1; k <= warmAhead; k++) warm(index + width * k)
          }

          try {
            const source = await readFile(file, 'utf8')
            const override = source.match(
              /^\s*(?:\/[/*]+|\*)\s*@(?:custom-test-runner|vitest)-environment[ \t]+([\w-]+)/m,
            )?.[1]

            if (override !== undefined && !isEnvironment(override))
              throw new Error(`Unsupported test environment: ${override}`)

            fileEnvironment = override ?? options.mode

            let worker = workers.get(fileEnvironment)

            if (!worker) {
              worker = createFileWorker(environment, await workerOptions(fileEnvironment), rewriteHoists, prewarmed)
              workers.set(fileEnvironment, worker)
            }

            const runStart = performance.now()
            const { results: fileResults, reusable } = await worker.run(file)
            const runMs = performance.now() - runStart

            fileDurations[index] = runMs

            if (!reusable) await closeWorker(fileEnvironment)

            results[index] = fileResults

            if (!fileResults.length) throw new Error(`No tests collected in ${basename(file)}`)
          } catch (error) {
            results[index] = [{ name: 'file', status: 'failed', errors: [errorText(error)] }]
            await closeWorker(fileEnvironment)
          }
        }
      } finally {
        await Promise.all([...workers.keys()].map(closeWorker))
      }
    })

    await Promise.all(pool)

    if (useHistory) saveHistory(historyFile, files, fileDurations)
    return results
  } finally {
    await server.close()
  }
}

/** Converts CLI settings into the structured data expected by each worker. */
function createWorkerOptions(options: ExecutionOptions, environment: Environment) {
  return {
    root: options.root,
    environment,
    environmentOptions: options.test.environmentOptions,
    setup: options.setup,
    globals: options.test.globals ?? false,
    restoreMocks: options.test.restoreMocks ?? false,
    // Vitest's default: call history is cleared before each test attempt, so a save that lands after one test's teardown is not counted by the next.
    clearMocks: options.test.clearMocks ?? true,
    vitestAlias: options.vitestAlias,
    isolate: options.isolate,
    vmNative: options.test.vmNative,
    vm: options.isolate === false && options.test.vm === true,
    update: options.update,
    name: options.name,
    shuffle: options.shuffle,
    testTimeout: options.testTimeout,
    hookTimeout: options.hookTimeout,
  }
}

/** Writes per-test outcomes and sets the process exit code for failed tests. */
export function reportResults(root: string, files: string[], results: TestResult[][]): void {
  const counts = { passed: 0, failed: 0, skipped: 0, todo: 0 }
  // Output is buffered into runs of the same stream and flushed once per run, so a large suite does not
  // issue one write per test while stdout and stderr keep their original relative order.
  let run = ''
  let runIsErr = false
  const emit = (text: string, isErr: boolean) => {
    if (isErr !== runIsErr && run) {
      (runIsErr ? process.stderr : process.stdout).write(run)
      run = ''
    }
    runIsErr = isErr
    run += text
  }

  for (let index = 0, n = results.length; index < n; index++) {
    const cases = results[index]
    const file = relative(root, files[index]).replaceAll('\\', '/')

    for (let i = 0, m = cases.length; i < m; i++) {
      const result = cases[i]

      counts[result.status]++
      const line = `${result.status} ${file} > ${result.name}\n`

      if (result.errors) emit(`${line}${result.errors.join('\n')}\n`, true)
      else emit(line, false)
    }
  }

  emit(`${counts.passed} passed, ${counts.failed} failed, ${counts.skipped} skipped, ${counts.todo} todo\n`, false)
  if (run) (runIsErr ? process.stderr : process.stdout).write(run)

  if (counts.failed) process.exitCode = 1
}

/** Assigns files to slots by longest-processing-time on the last run's durations; each slot keeps sorted order. */
function planFromHistory(
  historyFile: string,
  files: string[],
  width: number,
): { slots: number[][]; cost: number[] } | undefined {
  let history: Record<string, number> = {}

  try {
    history = JSON.parse(readFileSync(historyFile, 'utf8'))
  } catch {}
  const known = files.map(file => history[file]).filter((ms): ms is number => typeof ms === 'number')
  if (!known.length) return undefined
  const fallback = known.reduce((a, b) => a + b, 0) / known.length
  const cost = files.map(file => history[file] ?? fallback)
  const order = files.map((_, i) => i).sort((a, b) => cost[b] - cost[a] || a - b)
  const load = Array.from({ length: width }, () => 0)
  const slots: number[][] = Array.from({ length: width }, () => [])

  for (const index of order) {
    let target = 0

    for (let k = 1; k < width; k++) if (load[k] < load[target]) target = k
    load[target] += cost[index]
    slots[target].push(index)
  }
  for (const slot of slots) slot.sort((a, b) => a - b)

  return { slots, cost }
}

/** Merges this run's per-file durations, keyed by absolute path, into the history file. */
function saveHistory(historyFile: string, files: string[], durations: (number | undefined)[]): void {
  let history: Record<string, number> = {}

  try {
    history = JSON.parse(readFileSync(historyFile, 'utf8'))
  } catch {}
  files.forEach((file, i) => {
    const ms = durations[i]

    if (ms !== undefined) history[file] = ms
  })
  mkdirSync(dirname(historyFile), { recursive: true })
  writeFileSync(historyFile, JSON.stringify(history))
}
