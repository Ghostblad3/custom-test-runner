# teardown-leak

Regression reproduction for a save that starts when a component unmounts (save-on-leave) and previously landed in the next test's mock history.

Run:

    node ../../dist/cli.js --root . --vitest-alias

Expected: 2 passed. This previously failed because the save from test A's teardown was recorded after `vi.clearAllMocks()` in A's `afterEach`. The runner now clears mock call history before each test by default, so test B passes.
