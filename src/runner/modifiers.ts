import type { Callback, Mode } from './types.js'
import { each } from './each.js'

/** Builds suite modes with the same conditional and table helpers as tests. */
export function modifiers<R extends (name: string, body?: Callback, timeout?: number) => void>(
  register: (mode: Mode) => R,
) {
  const create = (mode: Mode) => {
    const call = register(mode)

    return Object.assign(call, { each: each(call) })
  }

  return Object.assign(create('run'), {
    skip: create('skip'),
    skipIf: (condition: boolean) => create(condition ? 'skip' : 'run'),
    runIf: (condition: boolean) => create(condition ? 'run' : 'skip'),
    only: create('only'),
    todo: create('todo'),
  })
}
