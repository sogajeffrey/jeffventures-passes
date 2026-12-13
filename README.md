# jeffventures-passes

Source for **passes.jeffventures.org** — Ski Pass Resorts, a configurable
JeffVentures site. Visitors pick the passes they have (11 passes for 2026–27: Ikon Full/Base,
Epic/Epic Local/Tahoe Local, Indy Base/Indy+/Indy+ Add-On,
Mountain Collective, Powder Alliance, Cali Pass) and the page populates a map, a searchable/filterable
resort list and a summary with days allowed and blackout dates. Selection
persists in `localStorage` and the `?passes=` URL parameter (shareable links,
e.g. `/?passes=ikon,indy_base`). No accounts, no tracking beyond the shared
JeffVentures nav.

## Layout

- `public/index.html` — the whole page (pass picker, summary, Leaflet map,
  resort list). Pass registry lives in `PASS_ORDER` + `data/resorts.json`.
- `public/data/resorts.json` — `{season, compiled, passes, resorts}`; one
  entry per resort-per-pass: `name, pass, country, region, lat, lon,
  has_coords, days, blackouts, notes, source_url`. 1,083 entries (414 distinct
  resorts) compiled Dec 2026 from the official pass pages. Five Indy resorts have
  `has_coords: false` and are list-only — never guess coordinates for them.
- `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt` — AI-agent /
  crawler files, same pattern as the other JeffVentures sites.
- `src/worker.js` — serves `./public` via the ASSETS binding, `/api/health`.
- `wrangler.toml` — Worker `jeffventures-passes`.

## Adding a pass later

1. Add the pass to `passes` in `public/data/resorts.json` (id, name, short,
   color, url, blurb) and its id to a `PASS_GROUPS` family in
   `public/index.html` (`PASS_ORDER` is derived from the groups;
   `DEFAULT_PASSES` stays Jeff's three).
2. Add one resort entry per resort with that `pass` id — name, region,
   country, verified lat/lon (or `has_coords: false`), days allowed,
   blackout dates (or `null` only when verified none), notes, source URL.
3. Resorts already in the dataset under another pass merge automatically
   (grouped by name + region) and get a white-ringed multi-pass pin.

Data needed per new pass: the official resort roster for the season, days
allowed per resort (incl. combined-day rules), blackout dates per resort,
and coordinates for any resort not already in the dataset.

## Deploy

Workers Builds auto-deploys from this repo on push to `main`. The custom
domain `passes.jeffventures.org` is attached in the Cloudflare dashboard
(Workers & Pages → jeffventures-passes → Settings → Domains).

## Support

[☕ Buy me a coffee](https://buymeacoffee.com/jeffventures)
