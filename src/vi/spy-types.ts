export type FunctionLike = (...args: never[]) => unknown;
export type Callable = (...args: unknown[]) => unknown;
type Constructor = abstract new (...args: never[]) => object;
type Result<T> =
  | { type: 'return'; value: T }
  | { type: 'throw'; value: unknown }
  | { type: 'incomplete'; value: undefined };

export interface History<T extends FunctionLike> {
  calls: Parameters<T>[];
  lastCall?: Parameters<T>;
  contexts: ThisParameterType<T>[];
  instances: ReturnType<T>[];
  invocationCallOrder: number[];
  results: Result<ReturnType<T>>[];
}

export interface MockInstance<T extends FunctionLike = Callable> {
  readonly _isMockFunction: true;
  readonly mock: History<T>;
  getMockName(): string;
  getMockImplementation(): T | undefined;
  mockName(name: string): this;
  mockClear(): this;
  mockReset(): this;
  mockRestore(): void;
  mockImplementation(implementation: T): this;
  mockImplementationOnce(implementation: T): this;
  mockReturnThis(): this;
  mockReturnValue(value: ReturnType<T>): this;
  mockReturnValueOnce(value: ReturnType<T>): this;
  mockResolvedValue(value: Awaited<ReturnType<T>>): this;
  mockResolvedValueOnce(value: Awaited<ReturnType<T>>): this;
  mockRejectedValue(reason: unknown): this;
  mockRejectedValueOnce(reason: unknown): this;
  withImplementation(implementation: T, callback: () => Promise<unknown>): Promise<void>;
  withImplementation(implementation: T, callback: () => void): void;
}

export interface Mock<T extends FunctionLike = Callable> extends MockInstance<T> {
  (...args: Parameters<T>): ReturnType<T>;
  new (...args: Parameters<T>): ReturnType<T>;
}

export type MockedFunction<T extends FunctionLike> = T & MockInstance<T>;
export type MockedClass<T extends Constructor> = T &
  MockInstance<(...args: ConstructorParameters<T>) => InstanceType<T>>;
export type MockedObject<T extends object> = { [K in keyof T]: Mocked<T[K]> } & T;
export type Mocked<T> = T extends Constructor
  ? MockedClass<T>
  : T extends FunctionLike
    ? MockedFunction<T>
    : T extends object
      ? MockedObject<T>
      : T;
