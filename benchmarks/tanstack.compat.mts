import upstream from '../../tanstack-query/packages/react-query/vite.config.ts';

export default {
  plugins: upstream.plugins,
  resolve: upstream.resolve,
  environments: upstream.environments,
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
    environment: upstream.test.environment,
    setupFiles: upstream.test.setupFiles,
    restoreMocks: upstream.test.restoreMocks,
    vitestAlias: true,
  },
};
