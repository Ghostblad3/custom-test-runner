import { isDeepStrictEqual } from 'node:util'

const { Map, Set } = globalThis

export interface Asymmetric {
  asymmetricMatch(value: unknown): boolean
}

function asymmetric(value: unknown): value is Asymmetric {
  return (
    !!value && typeof value === 'object' && 'asymmetricMatch' in value && typeof value.asymmetricMatch === 'function'
  )
}

export type Tester = (this: { equals: typeof equals }, a: unknown, b: unknown, testers: Tester[]) => boolean | undefined
export const equalityTesters: Tester[] = []

export function equals(actual: unknown, expected: unknown, testers = equalityTesters, strict = false) {
  return compare(actual, expected, testers, strict, false)
}

export function subset(actual: unknown, expected: unknown) {
  return compare(actual, expected, equalityTesters, false, true)
}

function keys(object: object) {
  return Reflect.ownKeys(object).filter((key) => Object.prototype.propertyIsEnumerable.call(object, key))
}

function compare(
  a: unknown,
  b: unknown,
  testers: Tester[],
  strict: boolean,
  partial: boolean,
  seen?: Map<object, object>,
): boolean {
  if (asymmetric(b)) return b.asymmetricMatch(a)
  if (asymmetric(a)) return a.asymmetricMatch(b)

  for (let i = 0, n = testers.length; i < n; i++) {
    const match = testers[i].call({ equals }, a, b, testers)

    if (match !== undefined) return match
  }

  if (Object.is(a, b)) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false
  if (seen?.has(a)) return seen.get(a) === b
  if (strict && Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false

  const tag = Object.prototype.toString.call(b)

  if ((!partial || tag !== '[object Object]') && Object.prototype.toString.call(a) !== tag) return false
  if (a instanceof Error && b instanceof Error && !partial) return a.message === b.message
  if (Array.isArray(a) && Array.isArray(b) && (strict || partial) && a.length !== b.length) return false

  seen ??= new Map()
  seen.set(a, b)

  try {
    if ((a instanceof Map && b instanceof Map) || (a instanceof Set && b instanceof Set)) {
      if (a.size !== b.size) return false

      const remaining = [...b]

      for (const item of a) {
        const index = remaining.findIndex((other) => compare(item, other, testers, strict, partial, seen))

        if (index < 0) return false

        remaining.splice(index, 1)
      }

      return true
    }

    if (tag !== '[object Object]' && tag !== '[object Array]' && !(partial && b instanceof Error)) {
      return isDeepStrictEqual(a, b)
    }

    const expected = keys(b)

    for (let i = 0, n = expected.length; i < n; i++) {
      const key = expected[i]

      if (partial ? !Reflect.has(a, key) : strict && !Object.hasOwn(a, key)) return false
      if (!compare(Reflect.get(a, key), Reflect.get(b, key), testers, strict, partial, seen)) return false
    }

    if (!partial) {
      const actual = keys(a)

      for (let i = 0, n = actual.length; i < n; i++) {
        const key = actual[i]

        if (!Object.hasOwn(b, key) && (strict || Reflect.get(a, key) !== undefined)) return false
      }
    }

    return true
  } finally {
    seen.delete(a)
  }
}
