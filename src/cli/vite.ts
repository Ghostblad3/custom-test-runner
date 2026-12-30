import type { InlineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

const runtimePath = fileURLToPath(new URL('../index.js', import.meta.url)).replaceAll('\\', '/');

/**
 * Builds Vite's runner-specific SSR, middleware, and optional alias settings.
 * @param root Project root directory used for resolving files.
 * @param vitestAlias Whether to enable the `vitest` compatibility alias.
 * @param noExternal Dependencies Vite should bundle instead of externalizing.
 * @returns The InlineConfig produced by createViteOverrides.
 */
export function createViteOverrides(root: string, vitestAlias: boolean, noExternal?: string[]): InlineConfig {
  return {
    root,
    mode: 'test',
    configFile: false,
    appType: 'custom',
    // Vitest serves tests from '/' whatever the app's base, so import.meta.env.BASE_URL is '/' in tests.
    base: '/',
    server: { middlewareMode: true, hmr: false, watch: null, ws: false },
    optimizeDeps: { noDiscovery: true, include: [] },
    ssr: { noExternal },
    resolve: vitestAlias ? { alias: [{ find: /^vitest$/, replacement: runtimePath }] } : undefined,
    plugins: vitestAlias
      ? [
          {
            name: 'custom-test-runner:node-conditions',
            /**
             * config environment.
             * @param name Name used to identify the test, option, or operation.
             * @param resolve Existing SSR resolve options to extend with the Node condition.
             * @returns The value returned by this function ({ resolve: { conditions: string[] | undefined; externalConditions: string[] | undefined; }; } | undefined).
             */
            configEnvironment(name, { resolve }) {
              if (name !== 'ssr') {
                return;
              }

              const conditions = resolve?.conditions;
              const externalConditions = resolve?.externalConditions;

              return {
                resolve: {
                  conditions: conditions && !conditions.includes('node') ? ['node'] : undefined,
                  externalConditions: externalConditions && !externalConditions.includes('node') ? ['node'] : undefined,
                },
              };
            },
          },
        ]
      : [],
  };
}
