import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://abrajantreeandcompletelandscape.com',
  integrations: [sitemap()],
  output: 'static',
  devToolbar: { enabled: false },
  vite: {
    server: {
      proxy: {
        '/api/google-reviews': { target: 'http://127.0.0.1:8787' },
      },
    },
  },
});
