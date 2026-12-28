import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import vercel from '@astrojs/vercel';
import { satteri } from '@astrojs/markdown-satteri';
import { articleMarkdown, scrollTables } from './src/lib/markdown.mjs';

// Images are resized during the build, so the server function never needs these. The adapter wants exact paths.
const imageLibrary = ['node_modules/sharp', 'node_modules/@img'].filter(existsSync).flatMap((dir) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((file) => !file.isDirectory())
    .map((file) => join(file.parentPath, file.name)),
);

export default defineConfig({
  site: 'https://rankers.so',
  // Every page is static except /pricing/ and /free-seo-review/, which read the URL on the server.
  output: 'static',
  adapter: vercel({ excludeFiles: imageLibrary }),
  image: { layout: 'constrained', responsiveStyles: true, breakpoints: [480, 720, 1080, 1440, 2160] },
  markdown: { processor: satteri({ mdastPlugins: [articleMarkdown], hastPlugins: [scrollTables] }) },
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [mdx()],
  devToolbar: { enabled: false },
  vite: {
    // Keep scripts in files so the CSP can stay at script-src 'self'.
    build: { assetsInlineLimit: 0 },
    // Static and server pages must agree on which articles are out.
    define: { 'import.meta.env.BUILD_TIME': JSON.stringify(new Date().toISOString()) },
  },
});
