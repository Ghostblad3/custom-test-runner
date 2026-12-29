export interface RunOptions {
  name?: string
  testTimeout: number
  hookTimeout: number
  restoreMocks: boolean
  clearMocks: boolean
  shuffle?: number
}

