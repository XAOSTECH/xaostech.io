import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'xaostech-webfront',
    compatibilityDate: '2025-12-31',
    compatibilityFlags: ['nodejs_compat', 'disable_nodejs_process_v2'],
    domains: ['xaostech.io'],
  },
});
