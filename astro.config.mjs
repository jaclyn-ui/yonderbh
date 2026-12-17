// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';

// The Keystatic editor only runs on your laptop (npm run dev).
// The live site is plain HTML files, so the editor is left out of the build.
const isDev = process.argv.includes('dev');

export default defineConfig({
  site: 'https://www.yonderbh.com',
  // Same URL style as the original WordPress site (trailing slash), so no links break.
  // The Keystatic editor needs 'ignore' to work on your laptop.
  trailingSlash: isDev ? 'ignore' : 'always',
  build: { format: 'directory' },
  integrations: [
    mdx(),
    react(),
    sitemap({ filter: (page) => !page.includes('/keystatic') }),
    ...(isDev ? [keystatic()] : []),
  ],
});
