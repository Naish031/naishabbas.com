// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// The site URL feeds canonical links, the sitemap and Open Graph tags.
export default defineConfig({
  site: 'https://naishabbas.com',
  integrations: [mdx(), sitemap()],
  prefetch: true,
  build: { inlineStylesheets: 'always' },
});
