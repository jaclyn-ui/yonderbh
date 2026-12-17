# Yonder Behavioral Health website (Astro + Keystatic)

Rebuild of yonderbh.com after the original WordPress site and its backups were
accidentally deleted. Content is sourced from the client's Google Drive ("Core
and Archive" page-copy docs) and cross-checked against Wayback Machine
snapshots for the original nav/URL structure.

## Run it on your laptop

```
npm install
npm run dev
```

- Site preview: http://127.0.0.1:4321
- Editor (Keystatic): http://127.0.0.1:4321/keystatic

Edits made in Keystatic save straight into the files in this folder.

## Before publishing

```
npm run check
```

Builds the site and checks every page for missing titles/descriptions, more
than one H1, broken internal links, missing images, and missing alt text. It
stops if something is wrong.

## Where things live

- `src/data/settings.yaml`: phone, address, towns served, social links
- `src/content/programs/*.mdx`: every treatment, therapy, and program sub-page
  (Alcohol, Opioid, CBT, Residential, Aftercare, etc.) — one schema, each
  entry's `url` field says which real path it lives at
- `src/content/staff/*.mdx`: full staff bios for `/about/our-team/`
- `src/pages/*`: the standalone hub/utility pages (home, about, careers,
  programs hub, treatment hub, therapies hub, admissions, insurance, what to
  bring, contact, patient payment portal)
- `src/pages/[...slug].astro`: catch-all that renders every `programs`
  collection entry at its `url`

## Known gaps (flagged, not silently skipped)

- **Blog** — no source docs existed in the client's Drive for blog posts.
  Needs its own content pass once a direction is picked.
- **Privacy Policy** — referenced in an old page-export spreadsheet but no
  source doc was found. Needs fresh copy reviewed by counsel.
- **Staff photos** — the real headshots exist in Drive (`Staff bios & pics`)
  but aren't uploaded here yet; `/about/our-team/` renders labeled
  placeholders until `public/images/team/*` is filled in via Keystatic.
- **Benzo, Cocaine, Opioid Re-opt** — newer content found in Drive but not
  part of the original live site's URL structure. Not built yet.

## Publishing

`npm run build` makes plain HTML files in `dist/`. Any static host works
(Cloudflare Pages, Netlify, S3). URLs match the original WordPress site, so
DNS can cut over without breaking inbound links.
