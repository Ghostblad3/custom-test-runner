import config from './vite.compat.mts'

export default { ...config, test: { ...config.test, isolate: 'vm', vmNative: true } }
