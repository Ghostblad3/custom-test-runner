import upstream from '../../vueuse/vitest.config.ts';

const name = process.env.VUEUSE_PROJECT ?? 'unit';
if (name !== 'unit' && name !== 'server') {
  throw new Error(`Unsupported VueUse project: ${name}`);
}
const project = upstream.test.projects.find((project) => typeof project === 'object' && project.test.name === name);
if (!project || typeof project !== 'object') {
  throw new Error(`VueUse project not found: ${name}`);
}

const { test, ...viteConfig } = upstream;
const inline = project.test.server?.deps?.inline?.filter((dependency) => dependency !== 'vue');
export default {
  ...viteConfig,
  test: {
    ...project.test,
    clearMocks: test.clearMocks,
    exclude: [...test.exclude, ...(project.test.exclude ?? [])],
    server: { deps: { inline } },
    vitestAlias: true,
  },
};
