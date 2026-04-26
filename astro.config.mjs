import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://ga-digital-garden.pages.dev',
  output: 'static',
  integrations: [
    tailwind(),
    mdx(),
    // sitemap(), // disabled - version compat with astro 4.16
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
  build: {
    format: 'directory',
  },
});
