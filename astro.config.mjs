import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import cenas from './src/lib/vite-cenas.mjs';
export default defineConfig({
  site: 'https://www.interfacespsi.com.br',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [sitemap()],
  vite: { plugins: [cenas()], build: { assetsInlineLimit: 0 } },
});
