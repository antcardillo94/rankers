import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://rankers.so',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [mdx()],
  devToolbar: { enabled: false },
  // Keep scripts in files so the CSP can stay at script-src 'self'.
  vite: { build: { assetsInlineLimit: 0 } },
});
