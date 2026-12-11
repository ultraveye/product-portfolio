import { defineConfig } from 'astro/config';

export default defineConfig({
  vite: {
    // Local dev only: the Spotify Worker doesn't run under `astro dev`,
    // so borrow the live site's answer to show the real "Now listening" row.
    server: { proxy: { '/api': { target: 'https://mahnoor.info', changeOrigin: true } } },
  },
});
