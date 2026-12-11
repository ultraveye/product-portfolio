// One-time helper: signs in to Spotify in your browser and prints a refresh token for the website.
// Run it from the project folder:
//   SPOTIFY_CLIENT_ID=... SPOTIFY_CLIENT_SECRET=... node scripts/spotify-auth.mjs
// The token is printed only in your own terminal. Do not paste it into chat or commit it.
import http from 'node:http';
import { exec } from 'node:child_process';

const id = process.env.SPOTIFY_CLIENT_ID, secret = process.env.SPOTIFY_CLIENT_SECRET;
if (!id || !secret) { console.error('Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET first.'); process.exit(1); }
const redirect = 'http://127.0.0.1:8888/callback';
const scope = 'user-read-currently-playing user-read-recently-played';
const authUrl = 'https://accounts.spotify.com/authorize?' + new URLSearchParams({ client_id: id, response_type: 'code', redirect_uri: redirect, scope });

const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://127.0.0.1:8888');
  if (u.pathname !== '/callback') { res.end('Waiting for Spotify…'); return; }
  const code = u.searchParams.get('code');
  if (!code) { res.end('No code received. You can close this tab.'); server.close(); return; }
  const r = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'), 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: redirect }),
  });
  const data = await r.json();
  res.end(data.refresh_token ? 'Done. Go back to your terminal and close this tab.' : 'Something went wrong. Check your terminal.');
  if (data.refresh_token) console.log('\nSPOTIFY_REFRESH_TOKEN =', data.refresh_token, '\n');
  else console.error('Spotify said:', data);
  server.close();
});
server.listen(8888, '127.0.0.1', () => {
  console.log('Opening Spotify sign-in…\nIf nothing opens, visit:\n' + authUrl + '\n');
  exec(`open "${authUrl}"`);
});
