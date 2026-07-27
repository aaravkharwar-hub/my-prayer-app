# Shruti — offline search engine for Hindu prayers

A fully client-side **Next.js** web app that lets people search for authentic
Hindu prayers by *situation* ("exam", "fear", "new house") rather than by name.
No AI, no backend, no per-query cost, no accounts. Everything ships with the app
and runs in the browser.

> **Smart Search, not "AI Search."** Under the hood it's a fast in-browser search
> engine (inverted index + fuzzy matching + synonym expansion + tag weighting).
> For finding the right prayer it feels instant and relevant — with zero
> recurring cost.

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** for styling, with a CSS-variable "paper & ink" theme that
  supports light/dark via a single `.dark` class on `<html>`
- **MiniSearch** for the offline search index
- **lucide-react** icons, Google fonts via `next/font` (Inter + Lora + Noto
  Serif Devanagari)

All prayer content is prerendered as static HTML (SSG). The whole site can be
hosted on any static/edge host — there is no server runtime or database.

## Requirements

- Node.js 18+

## Setup

```bash
cd shruti
npm install
npm run dev          # http://localhost:3000
```

Production build / preview:

```bash
npm run build        # prerenders every prayer + browse page as static HTML
npm start
```

Type-check only:

```bash
npm run typecheck
```

## How search works

1. **Query expansion** (`lib/synonyms.ts`) — the typed query is expanded with a
   concept map so "scared" also searches "fear", "exam" also searches
   "study/knowledge", etc. Pure data; edit freely.
2. **Ranking** (`lib/search.ts`) — [MiniSearch](https://github.com/lucaong/minisearch)
   provides an inverted index with per-field boosting (title/tags weigh more
   than meaning), fuzzy matching for typos, and prefix matching for as-you-type
   results. Raw-query hits outrank synonym-expanded hits.
3. **Filters** — deity / category / language / difficulty are applied after
   ranking, and also power the Browse pages.
4. **Related prayers** — computed by shared-tag overlap.

The index is built once at module load and runs identically on the server (for
SSG) and in the browser.

## Adding prayers (no code changes to app logic)

1. Add entries to an existing file in `data/*.json`, **or** create a new file
   like `data/murugan.json` (an array of `Prayer` objects — see the `Prayer`
   type in `lib/types.ts`).
2. If you created a *new* file, register it in `lib/data.ts` — one `import` line
   and one array entry. That's the only code you touch.

The search index, Browse pages, filters, "related" logic, and the static routes
(`generateStaticParams`) all pick up new data automatically.

### Prayer schema

See `lib/types.ts`. Required fields: `id`, `title`, `deity`, `category`,
`tags[]`, `original_language`, `script`, `original_text`, `transliteration`,
`english_translation`, `meaning`, `when_to_recite`, `benefits`, `source`,
`source_book`, `difficulty`, `duration`. Optional: `chapter`, `verse`, `audio`.

**Authenticity rule:** every entry must come from a genuine source and carry a
citation (`source_book`, and `chapter`/`verse` where applicable). The app never
generates prayers.

## Project structure

```
shruti/
  app/                      Next.js App Router
    layout.tsx              Root layout: fonts, theme script, header/footer, provider
    globals.css             Tailwind + CSS-variable theme tokens (light/dark)
    page.tsx                Home (hero, search entry, quick chips, daily, recents)
    search/page.tsx         Search (Suspense-wrapped client)
    browse/page.tsx         Browse index (situation/deity/language/length)
    browse/[type]/[value]/  SSG filter results
    favorites/page.tsx      Saved prayers
    settings/page.tsx       Theme + text size + about
    prayer/[id]/page.tsx    SSG prayer detail + metadata
    not-found.tsx           404
  components/               Header, ThemeToggle, Chip, SearchInput, PrayerCard,
                            FavoriteButton, PrayerActions, and page islands
  lib/
    data.ts                 Prayer registry — the ONE place to add a new JSON file
    types.ts                Prayer + SearchHit + FilterType
    taxonomy.ts             Categories / deities / languages / quick chips
    synonyms.ts             Concept map for query expansion
    search.ts               MiniSearch index, ranking, filters, related
    dailyPrayer.ts          Prayer-of-the-day + small formatters
    store.tsx               Client context: favorites, recents, settings, theme
  data/*.json               Prayer collections (the database)
```

## Theming

The palette is defined as CSS variables in `app/globals.css` (`--paper`,
`--ink`, `--accent`, …) and exposed to Tailwind as semantic colors (`bg-paper`,
`text-ink`, `text-accent`, `border-line`). Dark mode swaps every token via a
`.dark` class on `<html>`; an inline script in the root layout applies the
persisted choice before first paint to avoid a flash. Users control it from the
header toggle or Settings (System / Light / Dark), plus an adjustable text size.

## Features

- Instant offline Smart Search (fuzzy + synonyms + prefix + tag weighting)
- Quick-topic chips, Prayer of the Day (deterministic per date), Recently Viewed
- Full prayer view: original script, transliteration, translation, meaning,
  benefits, when to recite, cited source, estimated time
- Favorites, recent searches, recently viewed — all persisted in `localStorage`
- Related prayers (shared-tag overlap)
- Share (Web Share API with clipboard fallback) / Copy, light/dark mode,
  adjustable font size
- Browse by situation / deity / language / length

## Notes

- The previous **Expo / React Native** implementation was retired during the
  migration to Next.js. Its source is preserved under `src/` and the
  `*.expo-bak` files for reference, and is excluded from the build via
  `tsconfig.json` / `next.config.mjs`. It can be deleted once no longer needed.
- **Audio & "share as image":** the schema keeps an `audio` field and share is
  wired for text; bundled-audio playback and image export are left as drop-in
  extensions.
