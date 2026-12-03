# MelodyBlend: application code

React 19 + TypeScript + Vite + Tailwind CSS 4, with a Supabase client and a PostgreSQL schema.

## Run locally

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
npm run lint
```

On Windows you can also double-click `START_APP.bat`.

## Mock mode vs live Supabase

`src/lib/supabaseClient.ts` has `FORCE_MOCK_MODE = true`, so the app uses `src/lib/mockStore.ts` (browser localStorage) and works offline with no setup.

To use a real Supabase project instead:

1. Create a Supabase project. In the SQL Editor run `schema.sql`, then `seed_data.sql`.
2. Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (Project Settings, API).
3. Set `FORCE_MOCK_MODE = false` in `src/lib/supabaseClient.ts` and test each flow. The mock layer was written to mimic the Supabase query builder, so expect to fix small differences.

Never commit `.env`.

## Source map

```text
src/
  components/   Navbar, SongCard, PlaylistModal, AudioPlayer, Toast
  lib/          supabaseClient (+ mock query builder), mockStore, catalogData, blendCommunityData
  pages/        LandingPage, Auth, Dashboard, Discover, Artists, ArtistProfile,
                Playlists, Blend, UserProfile, TestRunner (/tests)
  types/        TypeScript types matching the DB tables
  utils/        recommender.ts, blender.ts, streaks.ts, itunesSync.ts
schema.sql      tables, indexes and RLS policies
seed_data.sql   30 artists and 100 songs (Bollywood, Punjabi, Indie, ...)
scripts/, *.mjs catalogue-building and seeding helpers (read credentials from env vars)
```

## Algorithms (as implemented)

- **Recommendation score**: genre 0.30, mood 0.20, artist 0.20, era 0.10, listening history 0.20
- **Compatibility**: weighted Jaccard over songs 0.30, artists 0.20, genres 0.20, moods 0.10, eras 0.10, history 0.10, scaled to 0-100%
- **Blend**: shared favourites first, then each user's favourites, then songs both are likely to like, up to 30 tracks

## Tests

Open `/tests` in the running app to execute the in-browser checks of the recommender weights, Jaccard similarity and streak logic.
