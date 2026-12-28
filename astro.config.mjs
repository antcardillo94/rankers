import { defineConfig, passthroughImageService } from 'astro/config';
import mdx from '@astrojs/mdx';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://rankers.so',
  // Every page is static except /pricing/ and /free-seo-review/, which read the URL on the server.
  output: 'static',
  adapter: vercel(),
  // Images are served as they are, which keeps the image library out of the server function.
  image: { service: passthroughImageService() },
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [mdx()],
  devToolbar: { enabled: false },
  // Keep scripts in files so the CSP can stay at script-src 'self'.
  vite: { build: { assetsInlineLimit: 0 } },
});
