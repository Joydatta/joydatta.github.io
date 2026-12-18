// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { siteUrl, basePath } from './src/config.ts';

// https://astro.build/config
export default defineConfig({
  // `site` + `base` come from src/config.ts — edit them there.
  site: siteUrl,
  base: basePath || '/',
  trailingSlash: 'ignore',
  build: {
    inlineStylesheets: 'auto',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});