const modules = [
  'index',
  'assertion/expect',
  'snapshots/manager',
  'vi/api',
  'runner/collection',
  'runner/context',
  'runner/error-format',
  'runner/execution',
  'runner/suite-api',
  'runner/test-api',
  'runner/timeout',
];

export default {
  input: Object.fromEntries(modules.map((name) => [name, `src/${name}.ts`])),
  platform: 'node',
  external: ['rolldown/utils'],
  output: { dir: 'dist', format: 'esm', chunkFileNames: 'shared-[name].js' },
};
