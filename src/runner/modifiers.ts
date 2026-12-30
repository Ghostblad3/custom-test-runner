import type { Callback, Mode } from './types.js';
import { each } from './each.js';

/**
 * Builds suite modes with the same conditional and table helpers as tests.
 * @param register Creates the base registration function for a requested mode.
 * @returns A run-mode registration function with skip, only, todo, and conditional variants.
 */
export function modifiers<R extends (name: string, body?: Callback, timeout?: number) => void>(
  register: (mode: Mode) => R,
) {
  /**
   * Creates a registration function bound to one suite or test mode.
   * @param mode Execution mode assigned to registrations.
   * @returns The mode-specific registration function with `.each` support.
   */
  /**
   * create.
   * @param mode Execution mode or behavior to apply.
   * @returns The value produced by this function.
   */
  const create = (mode: Mode) => {
    const registration = register(mode);

    return Object.assign(registration, { each: each(registration) });
  };

  /** Registers entries with the default run mode and attaches mode modifiers. */
  return Object.assign(create('run'), {
    /** Marks entries to be skipped. */
    skip: create('skip'),
    /** Selects skip or run mode based on a condition. */
    /**
     * skip if.
     * @param condition Boolean that selects run or skip mode.
     * @returns Returns a value of type R & { each: { (rows: TemplateStringsArray, ...values: unknown[]): (name: string, body: (row: Record<string, unknown>) => unknown, timeout?: number) => void; <T>(rows: readonly T[]): (name: string, body: (...args: T extends import("./types.js").Arguments ? T : [T]) => unknown, timeout?: number) => void; }; }.
     */
    skipIf: (condition: boolean) => create(condition ? 'skip' : 'run'),
    /** Selects run or skip mode based on a condition. */
    /**
     * run if.
     * @param condition Boolean that selects run or skip mode.
     * @returns Returns a value of type R & { each: { (rows: TemplateStringsArray, ...values: unknown[]): (name: string, body: (row: Record<string, unknown>) => unknown, timeout?: number) => void; <T>(rows: readonly T[]): (name: string, body: (...args: T extends import("./types.js").Arguments ? T : [T]) => unknown, timeout?: number) => void; }; }.
     */
    runIf: (condition: boolean) => create(condition ? 'run' : 'skip'),
    /** Marks entries as the only entries to run. */
    only: create('only'),
    /** Registers an entry as a todo without executing its callback. */
    todo: create('todo'),
  });
}
