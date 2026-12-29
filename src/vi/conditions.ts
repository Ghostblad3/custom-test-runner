import { equals } from '../assertion/equality.js'
import type { FunctionLike, MockInstance } from './spy.js'

type Action = (args: unknown[]) => unknown
type Unmatched = 'throw' | 'passthrough' | ((...args: unknown[]) => unknown)
type Limit = { times?: number }

interface Behavior {
  args: unknown[]
  action: Action
  limit: number
  calls: number
}

interface Chain {
  behaviors: Behavior[]
  onUnmatched: Unmatched
  generation: number
}

let conditions = new WeakMap<object, Chain[]>()
let generation = 0
const handles = new WeakMap<object, Chain>()

export function resetConditions(mock?: object) {
  if (mock) {
    for (const chain of conditions.get(mock) ?? []) chain.behaviors.length = 0

    conditions.delete(mock)
  } else {
    conditions = new WeakMap()
    generation++
  }
}

export function resolveBehavior(mock: object, receiver: unknown, args: unknown[]) {
  const chains = conditions.get(mock)

  if (!chains) return

  for (let index = chains.length - 1; index >= 0; index--) {
    const chain = chains[index]

    for (let step = chain.behaviors.length - 1; step >= 0; step--) {
      const behavior = chain.behaviors[step]

      if (behavior.calls < behavior.limit && equals(behavior.args, args)) {
        behavior.calls++

        return () => behavior.action(args)
      }
    }

    if (chain.onUnmatched === 'throw')
      return () => {
        throw new Error('No matching vi.when behavior for this call')
      }
    if (typeof chain.onUnmatched === 'function') {
      const handler = chain.onUnmatched

      return () => Reflect.apply(handler, receiver, args)
    }
  }
}

export function mockExhausted(value: unknown) {
  if (!value || typeof value !== 'object') throw new TypeError('Expected a vi.when chain')

  const chain = handles.get(value)

  if (!chain) throw new TypeError('Expected a vi.when chain')

  return (
    chain.generation === generation &&
    chain.behaviors.length > 0 &&
    chain.behaviors.every((behavior) => behavior.calls >= (behavior.limit === Infinity ? 1 : behavior.limit))
  )
}

export function when<T extends FunctionLike>(mock: MockInstance<T>, options: { onUnmatched?: Unmatched } = {}) {
  const chain: Chain = { behaviors: [], onUnmatched: options.onUnmatched ?? 'passthrough', generation }
  const existing = conditions.get(mock) ?? []

  existing.push(chain)
  conditions.set(mock, existing)

  function calledWith(...args: unknown[]) {
    function add(action: Action, limit?: Limit) {
      const times = limit?.times ?? Infinity

      if (times !== Infinity && (!Number.isSafeInteger(times) || times < 1))
        throw new RangeError('times must be a positive integer')

      chain.behaviors.push({ args, action, limit: times, calls: 0 })

      return handle
    }

    const handle = {
      calledWith,
      thenReturn: (value: ReturnType<T>, limit?: Limit) => add(() => value, limit),
      thenReturnOnce: (value: ReturnType<T>) => add(() => value, { times: 1 }),
      thenThrow: (error: unknown, limit?: Limit) =>
        add(() => {
          throw error
        }, limit),
      thenThrowOnce: (error: unknown) =>
        add(
          () => {
            throw error
          },
          { times: 1 },
        ),
      thenResolve: (value: Awaited<ReturnType<T>>, limit?: Limit) => add(() => Promise.resolve(value), limit),
      thenResolveOnce: (value: Awaited<ReturnType<T>>) => add(() => Promise.resolve(value), { times: 1 }),
      thenReject: (error: unknown, limit?: Limit) => add(() => Promise.reject(error), limit),
      thenRejectOnce: (error: unknown) => add(() => Promise.reject(error), { times: 1 }),
    }

    handles.set(handle, chain)

    return handle
  }

  const handle = { calledWith }

  handles.set(handle, chain)

  return handle
}
