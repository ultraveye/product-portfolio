import { defineConfig } from 'astro/config';

// Local dev only: the dev server doesn't serve a folder's index.html, so /parwaaz-app/ would 404
// (the live site does serve it). Point the folder at its index.html.
const serveParwaazApp = {
  name: 'serve-parwaaz-app-index',
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url === '/parwaaz-app' || req.url === '/parwaaz-app/') req.url = '/parwaaz-app/index.html';
      next();
    });
  },
};

export default defineConfig({
  vite: {
    plugins: [serveParwaazApp],
    // Local dev only: the Spotify Worker doesn't run under `astro dev`,
    // so borrow the live site's answer to show the real "Now listening" row.
    server: { proxy: { '/api': { target: 'https://mahnoor.info', changeOrigin: true } } },
  },
});
