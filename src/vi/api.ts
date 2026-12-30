import { types } from 'node:util';
import {
  fn,
  spyOn,
  isMockFunction,
  mocked,
  clearAllMocks,
  resetAllMocks,
  restoreAllMocks,
  settled,
  type FunctionLike,
  type Mock,
} from './spy.js';
import { when } from './conditions.js';
import { automock as createAutomock } from './automock.js';
import { waitForResult as pollResult, type WaitForOptions } from './wait-for.js';
import { advanceFakeTime, createTimerApi, type FakeTimersOptions } from './timers.js';

export type { WaitForOptions } from './wait-for.js';

type Module = Record<string, unknown>;
type ImportOriginal<T> = () => Promise<T>;
type Factory<T = Module> = (importOriginal: ImportOriginal<T>) => unknown;
type ModuleTarget<T> = string | Promise<T>;
export interface MockEntry {
  factory?: Factory;
  spy?: boolean;
  result?: Promise<unknown>;
}

export interface ModuleMocks {
  register(specifier: string, importer: string, entry?: MockEntry): void;
  actual<T>(specifier: string, importer: string): Promise<T>;
  requireActual(specifier: string, importer: string): unknown;
  mocked<T>(specifier: string, importer: string): Promise<T>;
  reset(): void;
}

const stubbedGlobals = new Map<object, Map<PropertyKey, PropertyDescriptor | undefined>>();
let moduleMocks: ModuleMocks | undefined;

/**
 * Returns recorded mock results with promise outcomes resolved when available.
 * @param value Value being processed.
 * @returns The value returned by this function ({ resolved: boolean; value: unknown; }[]).
 */
export function resolvedResults(value: unknown) {
  if (!isMockFunction(value)) {
    throw new TypeError('Expected a spy or mock function');
  }

  return value.mock.results.map((result) => {
    if (result.type !== 'return') {
      return { resolved: false, value: undefined };
    }
    if (!types.isPromise(result.value)) {
      return { resolved: true, value: result.value };
    }

    const outcome = settled.get(result.value);

    return { resolved: outcome?.type === 'fulfilled', value: outcome?.value };
  });
}

/**
 * Attaches the worker's module mock controller to the public vi API.
 * @param controller Module mock controller to attach.
 * @returns The value returned by this function (void).
 */
export function attachModuleMocks(controller: ModuleMocks) {
  moduleMocks = controller;
}

/** Returns the active worker's module mock controller. */
function getModuleMocks() {
  if (!moduleMocks) {
    throw new Error('Module mocking requires running tests with custom-test-runner');
  }

  return moduleMocks;
}

/**
 * Polls assertions and advances the runner's fake clock when requested.
 * @param callback Function to invoke for this operation.
 * @param options Settings that control this operation.
 * @param advanceClock Whether to advance the fake clock during each polling attempt.
 * @returns The Promise<Awaited<T>> produced by waitForResult.
 */
export function waitForResult<T>(callback: () => T, options: WaitForOptions, advanceClock = true): Promise<Awaited<T>> {
  return pollResult(callback, options, advanceClock, advanceFakeTime);
}

/**
 * Extracts a module path from a string or transformable dynamic import.
 * @param input Input module specifier, source, or value.
 * @returns The string produced by moduleSpecifier.
 */
function moduleSpecifier(input: ModuleTarget<unknown>): string {
  if (typeof input === 'string') {
    return input;
  }

  throw new TypeError('Module mocking requires a string or a transformable import() expression');
}

const absoluteFile = /^(?:file:\/\/|\/|[A-Za-z]:[\\/])/;

/** Finds the source file that called a vi module mocking method. */
function getCallerUrl() {
  // Read structured call sites instead of formatting a string. Formatting maps every frame through the source map and
  // runs the module runner's call-site wrapper, which was most of the cost. The caller is almost always within the
  // first few frames, so the stack is kept short.
  const { stackTraceLimit, prepareStackTrace } = Error;

  try {
    Error.prepareStackTrace = (_error, sites) => sites;

    for (const limit of [2, stackTraceLimit]) {
      Error.stackTraceLimit = limit;

      const holder: { stack?: NodeJS.CallSite[] } = {};
      Error.captureStackTrace(holder, getCallerUrl);

      for (const site of holder.stack ?? []) {
        // Transformed modules report their path as the script name; getFileName() is null for them.
        const file = site.getScriptNameOrSourceURL() ?? site.getFileName();

        if (file && absoluteFile.test(file) && file !== import.meta.url && file !== import.meta.filename) {
          return file;
        }
      }
    }
  } finally {
    Error.stackTraceLimit = stackTraceLimit;
    Error.prepareStackTrace = prepareStackTrace;
  }

  throw new Error('Could not determine which module called vi');
}

/**
 * Converts a public factory or spy option into an internal mock entry.
 * @param factory Factory used to create the requested value.
 * @returns The MockEntry produced by createMockEntry.
 */
function createMockEntry<T>(factory?: Factory<T> | { spy?: boolean }): MockEntry {
  return typeof factory === 'function'
    ? /**
       * factory.
       * @param original Function that loads the original module.
       * @returns The value produced by this function.
       */
      { factory: (original) => factory(async () => (await original()) as T) }
    : { spy: factory?.spy };
}

/**
 * Creates a recursive mock using the same tracked mock factory as vi.fn().
 * @param module Module object, exports, or module value being processed.
 * @param spy Whether generated mocks should preserve original implementations.
 * @returns The value returned by this function (unknown).
 */
export function automock(module: unknown, spy: boolean) {
  return createAutomock(module, spy, fn);
}

const timerOperations = createTimerApi();

export const vi = {
  fn,
  spyOn,
  ...timerOperations,
  /**
   * Enables fake timers and returns the chainable vi API.
   * @param options Settings that control this operation.
   * @returns The value returned by this function ({ useFakeTimers(options?: FakeTimersOptions): any; useRealTimers(): any; runAllTimers(): any; runAllTimersAsync(): Promise<any>; advanceTimersByTime(ms: number): any; advanceTimersByTimeAsync(ms: number): Promise<any>; advanceTimersToNextTimer(): any; advanceTimersToNextTimerAsync(): Promise<any>; runOnlyPendingTimers(): any; runOnlyPendingTimersAsync(): Promise<any>; runAllTicks(): any; clearAllTimers(): any; waitFor<T>(callback: () => T, options?: number | WaitForOptions): Promise<Awaited<T>>; isMockFunction: (value: unknown) => value is Mock; clearAllMocks(): any; resetAllMocks(): any; restoreAllMocks(): any; stubGlobal(name: PropertyKey, value: unknown): any; unstubAllGlobals(): any; when<T extends FunctionLike>(mock: Mock<T>, options?: Parameters<typeof when>[1]): { calledWith: (...args: unknown[]) => { calledWith: any; thenReturn: (value: ReturnType<T>, limit?: { times?: number; }) => any; thenReturnOnce: (value: ReturnType<T>) => any; thenThrow: (error: unknown, limit?: { times?: number; }) => any; thenThrowOnce: (error: unknown) => any; thenResolve: (value: Awaited<ReturnType<T>>, limit?: { times?: number; }) => any; thenResolveOnce: (value: Awaited<ReturnType<T>>) => any; thenReject: (error: unknown, limit?: { times?: number; }) => any; thenRejectOnce: (error: unknown) => any; }; }; mocked: { <T>(value: T, options?: { shallow?: false; }): import("./spy-types.js").Mocked<T>; <T>(value: T, options: { shallow: true; }): T extends FunctionLike ? import("./spy-types.js").MockedFunction<T> : { [K in keyof T]: T[K] extends FunctionLike ? import("./spy-types.js").MockedFunction<T[K]> : T[K]; }; }; mock<T = Module>(path: ModuleTarget<T>, factory?: Factory<T> | { spy?: boolean; }): void; doMock<T = Module>(path: ModuleTarget<T>, factory?: Factory<T> | { spy?: boolean; }): void; unmock(path: ModuleTarget<unknown>): void; doUnmock(path: ModuleTarget<unknown>): void; importActual<T = Module>(path: string): Promise<T>; requireActual<T = Module>(path: string): T; importMock<T = Module>(path: string): Promise<T>; resetModules(): any; hoisted<T>(callback: () => T): T; isFakeTimers: () => boolean; getRealSystemTime: () => number; getMockedSystemTime: () => Date | null; setSystemTime: (now?: number | Date) => void; getTimerCount: () => number; fn: <T extends FunctionLike = import("./spy-types.js").Callable>(implementation?: T) => Mock<T>; spyOn: { <T extends object, K extends keyof T>(object: T, key: K, access: "get"): Mock<() => T[K]>; <T extends object, K extends keyof T>(object: T, key: K, access: "set"): Mock<(value: T[K]) => void>; <T extends object, K extends keyof T>(object: T, key: K): Mock<Extract<T[K], FunctionLike>>; }; }).
   */
  useFakeTimers(options?: FakeTimersOptions) {
    timerOperations.useFakeTimers(options);

    return vi;
  },
  /** Restores native timers and returns the chainable vi API. */
  useRealTimers() {
    timerOperations.useRealTimers();

    return vi;
  },
  /** Runs all pending timers and returns the chainable vi API. */
  runAllTimers() {
    timerOperations.runAllTimers();

    return vi;
  },
  /** Runs all pending timers asynchronously and returns the chainable vi API. */
  async runAllTimersAsync() {
    await timerOperations.runAllTimersAsync();

    return vi;
  },
  /**
   * Advances the fake clock and returns the chainable vi API.
   * @param ms Duration in milliseconds.
   * @returns The value returned by this function ({ useFakeTimers(options?: FakeTimersOptions): any; useRealTimers(): any; runAllTimers(): any; runAllTimersAsync(): Promise<any>; advanceTimersByTime(ms: number): any; advanceTimersByTimeAsync(ms: number): Promise<any>; advanceTimersToNextTimer(): any; advanceTimersToNextTimerAsync(): Promise<any>; runOnlyPendingTimers(): any; runOnlyPendingTimersAsync(): Promise<any>; runAllTicks(): any; clearAllTimers(): any; waitFor<T>(callback: () => T, options?: number | WaitForOptions): Promise<Awaited<T>>; isMockFunction: (value: unknown) => value is Mock; clearAllMocks(): any; resetAllMocks(): any; restoreAllMocks(): any; stubGlobal(name: PropertyKey, value: unknown): any; unstubAllGlobals(): any; when<T extends FunctionLike>(mock: Mock<T>, options?: Parameters<typeof when>[1]): { calledWith: (...args: unknown[]) => { calledWith: any; thenReturn: (value: ReturnType<T>, limit?: { times?: number; }) => any; thenReturnOnce: (value: ReturnType<T>) => any; thenThrow: (error: unknown, limit?: { times?: number; }) => any; thenThrowOnce: (error: unknown) => any; thenResolve: (value: Awaited<ReturnType<T>>, limit?: { times?: number; }) => any; thenResolveOnce: (value: Awaited<ReturnType<T>>) => any; thenReject: (error: unknown, limit?: { times?: number; }) => any; thenRejectOnce: (error: unknown) => any; }; }; mocked: { <T>(value: T, options?: { shallow?: false; }): import("./spy-types.js").Mocked<T>; <T>(value: T, options: { shallow: true; }): T extends FunctionLike ? import("./spy-types.js").MockedFunction<T> : { [K in keyof T]: T[K] extends FunctionLike ? import("./spy-types.js").MockedFunction<T[K]> : T[K]; }; }; mock<T = Module>(path: ModuleTarget<T>, factory?: Factory<T> | { spy?: boolean; }): void; doMock<T = Module>(path: ModuleTarget<T>, factory?: Factory<T> | { spy?: boolean; }): void; unmock(path: ModuleTarget<unknown>): void; doUnmock(path: ModuleTarget<unknown>): void; importActual<T = Module>(path: string): Promise<T>; requireActual<T = Module>(path: string): T; importMock<T = Module>(path: string): Promise<T>; resetModules(): any; hoisted<T>(callback: () => T): T; isFakeTimers: () => boolean; getRealSystemTime: () => number; getMockedSystemTime: () => Date | null; setSystemTime: (now?: number | Date) => void; getTimerCount: () => number; fn: <T extends FunctionLike = import("./spy-types.js").Callable>(implementation?: T) => Mock<T>; spyOn: { <T extends object, K extends keyof T>(object: T, key: K, access: "get"): Mock<() => T[K]>; <T extends object, K extends keyof T>(object: T, key: K, access: "set"): Mock<(value: T[K]) => void>; <T extends object, K extends keyof T>(object: T, key: K): Mock<Extract<T[K], FunctionLike>>; }; }).
   */
  advanceTimersByTime(ms: number) {
    timerOperations.advanceTimersByTime(ms);

    return vi;
  },
  /**
   * Advances the fake clock asynchronously and returns the chainable vi API.
   * @param ms Duration in milliseconds.
   * @returns The value returned by this function (Promise<{ useFakeTimers(options?: FakeTimersOptions): any; useRealTimers(): any; runAllTimers(): any; runAllTimersAsync(): Promise<any>; advanceTimersByTime(ms: number): any; advanceTimersByTimeAsync(ms: number): Promise<any>; advanceTimersToNextTimer(): any; advanceTimersToNextTimerAsync(): Promise<any>; runOnlyPendingTimers(): any; runOnlyPendingTimersAsync(): Promise<any>; runAllTicks(): any; clearAllTimers(): any; waitFor<T>(callback: () => T, options?: number | WaitForOptions): Promise<Awaited<T>>; isMockFunction: (value: unknown) => value is Mock; clearAllMocks(): any; resetAllMocks(): any; restoreAllMocks(): any; stubGlobal(name: PropertyKey, value: unknown): any; unstubAllGlobals(): any; when<T extends FunctionLike>(mock: Mock<T>, options?: Parameters<typeof when>[1]): { calledWith: (...args: unknown[]) => { calledWith: any; thenReturn: (value: ReturnType<T>, limit?: { times?: number; }) => any; thenReturnOnce: (value: ReturnType<T>) => any; thenThrow: (error: unknown, limit?: { times?: number; }) => any; thenThrowOnce: (error: unknown) => any; thenResolve: (value: Awaited<ReturnType<T>>, limit?: { times?: number; }) => any; thenResolveOnce: (value: Awaited<ReturnType<T>>) => any; thenReject: (error: unknown, limit?: { times?: number; }) => any; thenRejectOnce: (error: unknown) => any; }; }; mocked: { <T>(value: T, options?: { shallow?: false; }): import("./spy-types.js").Mocked<T>; <T>(value: T, options: { shallow: true; }): T extends FunctionLike ? import("./spy-types.js").MockedFunction<T> : { [K in keyof T]: T[K] extends FunctionLike ? import("./spy-types.js").MockedFunction<T[K]> : T[K]; }; }; mock<T = Module>(path: ModuleTarget<T>, factory?: Factory<T> | { spy?: boolean; }): void; doMock<T = Module>(path: ModuleTarget<T>, factory?: Factory<T> | { spy?: boolean; }): void; unmock(path: ModuleTarget<unknown>): void; doUnmock(path: ModuleTarget<unknown>): void; importActual<T = Module>(path: string): Promise<T>; requireActual<T = Module>(path: string): T; importMock<T = Module>(path: string): Promise<T>; resetModules(): any; hoisted<T>(callback: () => T): T; isFakeTimers: () => boolean; getRealSystemTime: () => number; getMockedSystemTime: () => Date | null; setSystemTime: (now?: number | Date) => void; getTimerCount: () => number; fn: <T extends FunctionLike = import("./spy-types.js").Callable>(implementation?: T) => Mock<T>; spyOn: { <T extends object, K extends keyof T>(object: T, key: K, access: "get"): Mock<() => T[K]>; <T extends object, K extends keyof T>(object: T, key: K, access: "set"): Mock<(value: T[K]) => void>; <T extends object, K extends keyof T>(object: T, key: K): Mock<Extract<T[K], FunctionLike>>; }; }>).
   */
  async advanceTimersByTimeAsync(ms: number) {
    await timerOperations.advanceTimersByTimeAsync(ms);

    return vi;
  },
  /** Runs the next pending timer and returns the chainable vi API. */
  advanceTimersToNextTimer() {
    timerOperations.advanceTimersToNextTimer();

    return vi;
  },
  /** Runs the next pending timer asynchronously and returns the chainable vi API. */
  async advanceTimersToNextTimerAsync() {
    await timerOperations.advanceTimersToNextTimerAsync();

    return vi;
  },
  /** Runs currently pending timers and returns the chainable vi API. */
  runOnlyPendingTimers() {
    timerOperations.runOnlyPendingTimers();

    return vi;
  },
  /** Runs pending timers asynchronously and returns the chainable vi API. */
  async runOnlyPendingTimersAsync() {
    await timerOperations.runOnlyPendingTimersAsync();

    return vi;
  },
  /** Runs pending microtasks and returns the chainable vi API. */
  runAllTicks() {
    timerOperations.runAllTicks();

    return vi;
  },
  /** Clears fake timers and returns the chainable vi API. */
  clearAllTimers() {
    timerOperations.clearAllTimers();

    return vi;
  },
  /**
   * Retries an assertion callback until it succeeds or times out.
   * @param callback Function to invoke for this operation.
   * @param options Settings that control this operation.
   * @returns The value returned by this function (Promise<Awaited<T>>).
   */
  waitFor<T>(callback: () => T, options: number | WaitForOptions = {}) {
    return waitForResult(callback, typeof options === 'number' ? { timeout: options } : options);
  },
  isMockFunction,
  /** Clears call histories for all mocks. */
  clearAllMocks() {
    clearAllMocks();

    return vi;
  },
  /** Resets implementations and call histories for all mocks. */
  resetAllMocks() {
    resetAllMocks();

    return vi;
  },
  /** Restores all properties replaced by spies. */
  restoreAllMocks() {
    restoreAllMocks();

    return vi;
  },
  /**
   * Replaces a global property and records its original descriptor.
   * @param name Name used to identify the test, option, or operation.
   * @param value Value being processed.
   * @returns The value returned by this function ({ useFakeTimers(options?: FakeTimersOptions): any; useRealTimers(): any; runAllTimers(): any; runAllTimersAsync(): Promise<any>; advanceTimersByTime(ms: number): any; advanceTimersByTimeAsync(ms: number): Promise<any>; advanceTimersToNextTimer(): any; advanceTimersToNextTimerAsync(): Promise<any>; runOnlyPendingTimers(): any; runOnlyPendingTimersAsync(): Promise<any>; runAllTicks(): any; clearAllTimers(): any; waitFor<T>(callback: () => T, options?: number | WaitForOptions): Promise<Awaited<T>>; isMockFunction: (value: unknown) => value is Mock; clearAllMocks(): any; resetAllMocks(): any; restoreAllMocks(): any; stubGlobal(name: PropertyKey, value: unknown): any; unstubAllGlobals(): any; when<T extends FunctionLike>(mock: Mock<T>, options?: Parameters<typeof when>[1]): { calledWith: (...args: unknown[]) => { calledWith: any; thenReturn: (value: ReturnType<T>, limit?: { times?: number; }) => any; thenReturnOnce: (value: ReturnType<T>) => any; thenThrow: (error: unknown, limit?: { times?: number; }) => any; thenThrowOnce: (error: unknown) => any; thenResolve: (value: Awaited<ReturnType<T>>, limit?: { times?: number; }) => any; thenResolveOnce: (value: Awaited<ReturnType<T>>) => any; thenReject: (error: unknown, limit?: { times?: number; }) => any; thenRejectOnce: (error: unknown) => any; }; }; mocked: { <T>(value: T, options?: { shallow?: false; }): import("./spy-types.js").Mocked<T>; <T>(value: T, options: { shallow: true; }): T extends FunctionLike ? import("./spy-types.js").MockedFunction<T> : { [K in keyof T]: T[K] extends FunctionLike ? import("./spy-types.js").MockedFunction<T[K]> : T[K]; }; }; mock<T = Module>(path: ModuleTarget<T>, factory?: Factory<T> | { spy?: boolean; }): void; doMock<T = Module>(path: ModuleTarget<T>, factory?: Factory<T> | { spy?: boolean; }): void; unmock(path: ModuleTarget<unknown>): void; doUnmock(path: ModuleTarget<unknown>): void; importActual<T = Module>(path: string): Promise<T>; requireActual<T = Module>(path: string): T; importMock<T = Module>(path: string): Promise<T>; resetModules(): any; hoisted<T>(callback: () => T): T; isFakeTimers: () => boolean; getRealSystemTime: () => number; getMockedSystemTime: () => Date | null; setSystemTime: (now?: number | Date) => void; getTimerCount: () => number; fn: <T extends FunctionLike = import("./spy-types.js").Callable>(implementation?: T) => Mock<T>; spyOn: { <T extends object, K extends keyof T>(object: T, key: K, access: "get"): Mock<() => T[K]>; <T extends object, K extends keyof T>(object: T, key: K, access: "set"): Mock<(value: T[K]) => void>; <T extends object, K extends keyof T>(object: T, key: K): Mock<Extract<T[K], FunctionLike>>; }; }).
   */
  stubGlobal(name: PropertyKey, value: unknown) {
    const window: unknown = Reflect.get(globalThis, 'window');
    const targets =
      typeof window === 'object' && window !== null && window !== globalThis ? [globalThis, window] : [globalThis];

    for (let i = 0, n = targets.length; i < n; i++) {
      const target = targets[i];
      const descriptors = stubbedGlobals.get(target) ?? new Map<PropertyKey, PropertyDescriptor | undefined>();
      const original = Object.getOwnPropertyDescriptor(target, name);

      Object.defineProperty(target, name, {
        configurable: original?.configurable ?? true,
        enumerable: original?.enumerable ?? true,
        writable: true,
        value,
      });

      if (!descriptors.has(name)) {
        descriptors.set(name, original);
      }

      stubbedGlobals.set(target, descriptors);
    }

    return vi;
  },
  /** Restores all globals previously replaced by stubGlobal. */
  unstubAllGlobals() {
    for (const [target, descriptors] of stubbedGlobals) {
      for (const [name, descriptor] of descriptors) {
        if (descriptor) {
          Object.defineProperty(target, name, descriptor);
        } else if (!Reflect.deleteProperty(target, name)) {
          throw new TypeError(`Cannot restore global ${String(name)}`);
        }
      }
    }

    stubbedGlobals.clear();

    return vi;
  },
  /**
   * Registers conditional behaviors for a mock created by vi.
   * @param mock Mock function whose behavior is being configured.
   * @param options Settings that control this operation.
   * @returns The value returned by this function ({ calledWith: (...args: unknown[]) => { calledWith: any; thenReturn: (value: ReturnType<T>, limit?: { times?: number; }) => any; thenReturnOnce: (value: ReturnType<T>) => any; thenThrow: (error: unknown, limit?: { times?: number; }) => any; thenThrowOnce: (error: unknown) => any; thenResolve: (value: Awaited<ReturnType<T>>, limit?: { times?: number; }) => any; thenResolveOnce: (value: Awaited<ReturnType<T>>) => any; thenReject: (error: unknown, limit?: { times?: number; }) => any; thenRejectOnce: (error: unknown) => any; }; }).
   */
  when<T extends FunctionLike>(mock: Mock<T>, options?: Parameters<typeof when>[1]) {
    if (!isMockFunction(mock)) {
      throw new TypeError('Expected a mock created by vi');
    }

    return when(mock, options);
  },
  mocked,
  /**
   * Registers a module mock before the current file imports it.
   * @param path Filesystem path to inspect or load.
   * @param factory Factory used to create the requested value.
   * @returns The value returned by this function (void).
   */
  mock<T = Module>(path: ModuleTarget<T>, factory?: Factory<T> | { spy?: boolean }) {
    getModuleMocks().register(moduleSpecifier(path), getCallerUrl(), createMockEntry(factory));
  },
  /**
   * Registers a module mock for subsequent imports in the current file.
   * @param path Filesystem path to inspect or load.
   * @param factory Factory used to create the requested value.
   * @returns The value returned by this function (void).
   */
  doMock<T = Module>(path: ModuleTarget<T>, factory?: Factory<T> | { spy?: boolean }) {
    getModuleMocks().register(moduleSpecifier(path), getCallerUrl(), createMockEntry(factory));
  },
  /**
   * Removes a module mock registration.
   * @param path Filesystem path to inspect or load.
   * @returns The value returned by this function (void).
   */
  unmock(path: ModuleTarget<unknown>) {
    getModuleMocks().register(moduleSpecifier(path), getCallerUrl());
  },
  /**
   * Removes a module mock registration for subsequent imports.
   * @param path Filesystem path to inspect or load.
   * @returns The value returned by this function (void).
   */
  doUnmock(path: ModuleTarget<unknown>) {
    getModuleMocks().register(moduleSpecifier(path), getCallerUrl());
  },
  /**
   * Imports the real module, bypassing its registered mock.
   * @param path Filesystem path to inspect or load.
   * @returns The value returned by this function (Promise<T>).
   */
  importActual<T = Module>(path: string) {
    return getModuleMocks().actual<T>(path, getCallerUrl());
  },
  /**
   * Requires the real CommonJS module, bypassing its registered mock.
   * @param path Filesystem path to inspect or load.
   * @returns The value returned by this function (T).
   */
  requireActual<T = Module>(path: string) {
    return getModuleMocks().requireActual(path, getCallerUrl()) as T;
  },
  /**
   * Imports the registered mock for a module.
   * @param path Filesystem path to inspect or load.
   * @returns The value returned by this function (Promise<T>).
   */
  importMock<T = Module>(path: string) {
    return getModuleMocks().mocked<T>(path, getCallerUrl());
  },
  /** Clears evaluated module state while retaining transforms. */
  resetModules() {
    getModuleMocks().reset();

    return vi;
  },
  /**
   * Marks a callback for execution during mock registration hoisting.
   * @param callback Function to invoke for this operation.
   * @returns The T produced by hoisted.
   */
  hoisted<T>(callback: () => T): T {
    return callback();
  },
};

export const vitest = vi;
