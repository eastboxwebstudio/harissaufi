import { defineConfig } from 'astro/config';

// Static output — deployable to cPanel, Cloudflare Pages or any static host.
export default defineConfig({
  site: process.env.PUBLIC_SITE_URL ?? 'https://harissaufipartners.com',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  devToolbar: { enabled: false },
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
});
