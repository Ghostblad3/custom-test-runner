import type { TestResult } from '../runner.js'
import { relative } from 'node:path'

/** Writes per-test outcomes and sets the process exit code for failed tests. */
export function reportResults(root: string, files: string[], results: TestResult[][]): void {
  const counts = { passed: 0, failed: 0, skipped: 0, todo: 0 }
  // Output is buffered into runs of the same stream and flushed once per run, so a large suite does not
  // issue one write per test while stdout and stderr keep their original relative order.
  let run = ''
  let runIsErr = false
  const emit = (text: string, isErr: boolean) => {
    if (isErr !== runIsErr && run) {
      ;(runIsErr ? process.stderr : process.stdout).write(run)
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
