import upstream from '../../vue-core/vitest.config.ts';

export default {
  define: upstream.define,
  resolve: upstream.resolve,
  test: {
    include: ['packages/reactivity/**/*.spec.ts'],
    globals: upstream.test.globals,
    setupFiles: upstream.test.setupFiles,
    vitestAlias: true,
  },
};
