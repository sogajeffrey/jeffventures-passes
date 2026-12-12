/**
 * passes.jeffventures.org — Cloudflare Worker
 *
 * Serves the Ski Pass Resorts site (static files from ./public via the
 * ASSETS binding). Visitors pick the passes they have (Ikon Full, Epic
 * Local, Indy Base for 2026-27) and the page populates the map, list and
 * summary from public/data/resorts.json. Selection persists in
 * localStorage and the ?passes= URL parameter. No accounts, no API keys,
 * no live data fetches.
 *
 * To update resorts: edit public/data/resorts.json (one entry per
 * resort-per-pass, each with a "pass" id), commit, push to main.
 * Workers Builds auto-deploys from the repo.
 */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/health') {
      return new Response(JSON.stringify({ ok: true, time: new Date().toISOString() }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Everything else: static files from ./public (index.html).
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response('Static assets binding (ASSETS) is not configured.', { status: 500 });
  },
};
