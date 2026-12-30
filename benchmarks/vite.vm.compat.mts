import config from './vite.compat.mts';

export default { ...config, test: { ...config.test, isolate: false, vm: true, vmNative: true } };
