# Implementation vs SRS

SRS v1.1 describes the target system. This page records what the prototype in `code/` actually does today, so the two can be read together.

| Topic | SRS v1.1 | Prototype |
|---|---|---|
| Front end | Next.js (App Router) | Vite + React 19 + react-router |
| Backend | Supabase Auth, RLS, Realtime | Local mock store (`FORCE_MOCK_MODE = true`); schema with RLS is written in `code/schema.sql` but not exercised by the running app |
| Recommendation weights | genre .30, mood .20, artist .20, era .15, history .15 | genre .30, mood .20, artist .20, era .10, history .20 |
| History signal | plays / max plays | matching listens / total listens, scaled |
| Cold-start renormalisation | divide by 0.85 | not implemented |
| Compatibility score | 4 Jaccard terms (.40/.30/.20/.10) | 6 Jaccard terms (songs, artists, genres, moods, eras, history) |
| Blended playlist | 20 tracks, 8 / 8 / 4 | up to 30 tracks, built from shared favourites, then each user's favourites, then mutual recommendations |
| Schema | 16 tables incl. `albums`, `blend_sessions` | 17 tables; no `albums`; blends split into `blends`, `blend_members`, `blend_songs` |
| TypeScript strict mode | required (NFR-M1) | not enabled |
| Automated tests | Jest, Playwright, k6 planned | in-browser `/tests` page only |
| Administration (FR-42 to FR-44) | catalogue, user and content moderation | not implemented |

Planned follow-up: either align the SRS to this table (revision 1.2) or close the gaps in code, then update this page.
