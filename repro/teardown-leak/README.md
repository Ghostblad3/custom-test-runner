# teardown-leak

Minimal repro: a save that starts when a component unmounts (save-on-leave) lands in the next test's mock history under the runner.

Run:

    node ../../dist/cli.js --root . --vitest-alias

Expected (Vitest): 2 passed. Runner today: test B fails with 1 call, because the save from test A's teardown is recorded after `vi.clearAllMocks()` in A's `afterEach`.
