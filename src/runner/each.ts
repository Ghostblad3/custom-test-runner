import { format } from 'node:util'
import type { Arguments, Callback } from './types.js'

type Row<T> = T extends Arguments ? T : [T]

/** Creates registrations from array rows or an interpolated table template. */
export function each(register: (name: string, body: Callback, timeout?: number) => void) {
  function bind(
    rows: TemplateStringsArray,
    ...values: unknown[]
  ): (name: string, body: (row: Record<string, unknown>) => unknown, timeout?: number) => void
  function bind<T>(
    rows: readonly T[],
  ): (name: string, body: (...args: Row<T>) => unknown, timeout?: number) => void

  function bind<T>(input: readonly T[] | TemplateStringsArray, ...interpolated: unknown[]) {
    let rows: readonly unknown[] = input

    if ('raw' in input) {
      const source = input.reduce(
        (table, part, index) => table + (index ? `\0${index - 1}\0` : '') + part,
        '',
      )
      const [header, ...lines] = source
        .trim()
        .split('\n')
        .filter((line) => line.trim())
      const columns = header?.split('|').map((column) => column.trim()) ?? []

      if (
        !columns.length ||
        columns.some((column) => !column || column.includes('\0')) ||
        new Set(columns).size !== columns.length
      ) {
        throw new TypeError('Expected unique column names in the .each table header')
      }

      // Each data cell must point to a real interpolation; literal table values are ambiguous.
      rows = lines.map((line) => {
        const cells = line.split('|').map((cell) => cell.trim())

        if (cells.length !== columns.length)
          throw new TypeError('Mismatched column count in .each table')

        return Object.fromEntries(
          columns.map((column, index) => {
            const value = cells[index].match(/^\0(\d+)\0$/)

            if (!value)
              throw new TypeError(`Expected an interpolated value for .each column '${column}'`)

            return [column, interpolated[Number(value[1])]]
          }),
        )
      })
    }

    return (name: string, body: (...args: Row<T>) => unknown, timeout?: number) => {
      for (let index = 0, n = rows.length; index < n; index++) {
        const row = rows[index]
        const values = (Array.isArray(row) ? row : [row]) as Row<T>

        register(formatTitle(name, values, index), () => body(...values), timeout)
      }
    }
  }

  return bind
}

/** Formats names using the same placeholders as regular parameterized tests. */
export function formatTitle(template: string, values: Arguments, index: number): string {
  const first = values[0]
  let position = 0

  return template.replace(/%%|%[#$sdifjoOp]|[$][\w.]+/g, (token) => {
    if (token === '%#') return String(index)
    if (token === '%$') return String(index + 1)
    if (token === '%%') return '%'
    if (token.startsWith('$')) {
      let value = first

      for (const part of token.slice(1).split('.')) {
        value = value && typeof value === 'object' ? Reflect.get(value, part) : undefined
      }

      return String(value)
    }
    if (position === values.length) return token

    return format(token === '%p' ? '%o' : token, values[position++])
  })
}
