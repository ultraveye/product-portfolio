// Serves the static site, plus one tiny API: /api/now-playing (what you're listening to on Spotify).
// Secrets live in Cloudflare (Settings > Variables and Secrets): SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN.
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=0, s-maxage=30' },
  });

async function accessToken(env) {
  const res = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      authorization: 'Basic ' + btoa(`${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`),
      'content-type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: env.SPOTIFY_REFRESH_TOKEN }),
  });
  if (!res.ok) throw new Error('token');
  return (await res.json()).access_token;
}

// Only the few fields the page needs are passed on.
function shape(item, playing, progress) {
  if (!item) return null;
  const isEpisode = item.type === 'episode';
  const images = (isEpisode ? item.images : item.album && item.album.images) || [];
  const small = images.length ? images[images.length - 1].url : '';
  const mid = images.length > 1 ? images[images.length - 2].url : small;
  return {
    playing,
    title: item.name,
    by: isEpisode ? (item.show && item.show.name) || '' : (item.artists || []).map((a) => a.name).join(', '),
    cover: mid,
    link: (item.external_urls && item.external_urls.spotify) || '',
    progress: playing ? progress || 0 : 0,
    duration: playing ? item.duration_ms || 0 : 0,
  };
}

async function nowPlaying(env) {
  if (!env.SPOTIFY_CLIENT_ID || !env.SPOTIFY_CLIENT_SECRET || !env.SPOTIFY_REFRESH_TOKEN) return json({}, 503);
  try {
    const token = await accessToken(env);
    const headers = { authorization: `Bearer ${token}` };
    const cur = await fetch('https://api.spotify.com/v1/me/player/currently-playing?additional_types=track,episode', { headers });
    if (cur.status === 200) {
      const data = await cur.json();
      if (data && data.is_playing && data.item) return json(shape(data.item, true, data.progress_ms));
    }
    const rec = await fetch('https://api.spotify.com/v1/me/player/recently-played?limit=1', { headers });
    if (rec.ok) {
      const data = await rec.json();
      const t = data.items && data.items[0] && data.items[0].track;
      if (t) return json(shape(t, false));
    }
    return json({});
  } catch (e) {
    return json({}, 502);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/now-playing' && request.method === 'GET') return nowPlaying(env);
    return env.ASSETS.fetch(request);
  },
};
