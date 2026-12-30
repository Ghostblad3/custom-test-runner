/** Runtime settings used when executing a collected suite tree. */
export interface RunOptions {
  /** Optional test name filter. */
  name?: string;
  /** Default timeout for test bodies, in milliseconds. */
  testTimeout: number;
  /** Default timeout for lifecycle hooks, in milliseconds. */
  hookTimeout: number;
  /** Restore spies after each test. */
  restoreMocks: boolean;
  /** Clear mock call history after each test. */
  clearMocks: boolean;
  /** Seed used to shuffle tests; absent when ordering is deterministic. */
  shuffle?: number;
}
