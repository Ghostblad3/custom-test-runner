import type { Mock } from 'jest-mock'

type MockFactory = (implementation?: (...args: unknown[]) => unknown) => Mock

/** Clones module exports, preserving cycles and replacing callable exports with mocks. */
export function automock(module: unknown, spy: boolean, createMock: MockFactory): unknown {
  const seen = new WeakMap<object, unknown>()

  function copyProperties(from: object, to: object, skip: (key: PropertyKey) => boolean): void {
    for (const key of Reflect.ownKeys(from)) {
      if (skip(key)) continue

      const descriptor = Object.getOwnPropertyDescriptor(from, key)

      if (!descriptor) continue
      if ('value' in descriptor) descriptor.value = copy(descriptor.value)
      else {
        if (descriptor.get) descriptor.get = copy(descriptor.get) as () => unknown
        if (descriptor.set) descriptor.set = copy(descriptor.set) as (value: unknown) => void
      }

      Object.defineProperty(to, key, descriptor)
    }
  }

  function copy(value: unknown): unknown {
    if ((typeof value !== 'object' || value === null) && typeof value !== 'function') return value
    if (seen.has(value)) return seen.get(value)
    if (typeof value === 'function') return copyFunction(value)
    if (Array.isArray(value)) return spy ? value : []

    const tag = Object.prototype.toString.call(value)

    if (tag !== '[object Object]' && tag !== '[object Module]') return value

    const result = Object.create(Object.getPrototypeOf(value))

    seen.set(value, result)

    if (tag === '[object Module]') {
      for (const [key, exported] of Object.entries(value)) Reflect.set(result, key, copy(exported))
    } else {
      copyProperties(value, result, () => false)
    }

    return result
  }

  /** Preserves callable prototypes while creating a mock for each original function. */
  function copyFunction(value: Function): Mock {
    const mock: Mock = createMock(
      spy
        ? function (this: unknown, ...args: unknown[]): unknown {
            return this instanceof mock
              ? Reflect.construct(value, args, mock)
              : Reflect.apply(value, this, args)
          }
        : undefined,
    ).mockName(value.name)

    seen.set(value, mock)

    if (value.prototype && typeof value.prototype === 'object') {
      const prototype = Object.create(value.prototype)

      seen.set(value.prototype, prototype)
      const keys = new Set<PropertyKey>(['constructor'])

      for (
        let ancestor = value.prototype;
        ancestor && ancestor !== Object.prototype;
        ancestor = Object.getPrototypeOf(ancestor)
      ) {
        copyProperties(ancestor, prototype, (key) => keys.has(key))

        for (const key of Reflect.ownKeys(ancestor)) keys.add(key)
      }

      Object.defineProperty(prototype, 'constructor', {
        value: mock,
        configurable: true,
        writable: true,
      })
      mock.prototype = prototype
    }

    for (
      let ancestor = value;
      ancestor && ancestor !== Function.prototype;
      ancestor = Object.getPrototypeOf(ancestor)
    ) {
      copyProperties(ancestor, mock, (key) => Object.hasOwn(mock, key))
    }

    return mock
  }

  return copy(module)
}
