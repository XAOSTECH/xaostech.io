import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import cloudflare from '@astrojs/cloudflare';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const repoShared = fileURLToPath(new URL('./shared', import.meta.url));
const monorepoShared = fileURLToPath(new URL('../shared', import.meta.url));
const sharedDirectory = existsSync(repoShared) ? repoShared : monorepoShared;

export default defineConfig({
  integrations: [react()],
  output: 'static',
  adapter: cloudflare(),
  vite: {
    resolve: {
      alias: {
        '@shared': sharedDirectory,
      },
    },
  },
  site: 'https://xaostech.io',
  // CSP is emitted from src/middleware.ts (static output: middleware runs at
  // the CF edge for SSR pages; pure-static HTML uses CF Pages headers).
});
