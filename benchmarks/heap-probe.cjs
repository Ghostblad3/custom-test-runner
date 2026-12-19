const { appendFileSync } = require('node:fs')
const { getHeapStatistics } = require('node:v8')
const { threadId } = require('node:worker_threads')

const file = process.env.CTR_BENCH_HEAP_FILE
let peak = 0

function sample() {
  const used = getHeapStatistics().used_heap_size
  if (used <= peak) return
  peak = used
  appendFileSync(file, `${process.pid}:${threadId} ${used}\n`)
}

sample()
setInterval(sample, 20).unref()
process.once('exit', sample)
