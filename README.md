# MelodyBlend

A social music discovery and playlist-blending web app. Build a taste profile, get explainable song recommendations, and blend tastes with a friend to get a compatibility score and a shared playlist.

Course project for **UCS503 – Software Engineering**, Thapar Institute of Engineering and Technology, Patiala (submitted to Dr. Anushka, October 2026).

**Team:**  Hazel Latka (1024160105) · Pranav Chauhan (1024160113) · Pridhi Thareja (1024160136)  . Prashant Narayan Verma (1024160140)

![MelodyBlend](assets/hero.png)

## Repository layout

| Path | Contents |
|---|---|
| `code/` | The application (React + TypeScript + Vite + Tailwind), database schema and seed data |
| `docs/` | Software Requirements Specification (PDF) and project documentation (MkDocs) |
| `project-proposal/` | Project proposal |
| `project-report-prototype-stage/` | Prototype-stage report |
| `project-report-final/` | Final report |
| `journals/` | Weekly development journals |
| `assets/` | Images and logo |
| `.github/workflows/` | CI: build/type-check the app, build the docs |

## Quick start

Requires Node.js 18+ (Node 22 recommended).

```bash
make install   # or: cd code && npm ci
make dev       # or: cd code && npm run dev
```

Open [http://localhost:5173.](https://melodyblend.vercel.app/discover) No account or API keys are needed: the app currently runs in **local mock mode**, storing data in the browser (see [`docs/implementation-status.md`](docs/implementation-status.md)).

Other commands: `make build`, `make lint`, `make docs-serve`.

## What is implemented

- Registration / login flow, profile and preference selection (genres, moods, eras, favourite artists)
- Deterministic weighted recommender with a per-song explanation (`code/src/utils/recommender.ts`)
- Music Blend: invite link, Jaccard-based compatibility score, blended playlist (`code/src/utils/blender.ts`)
- Playlists, listening history and daily streaks, friend / Song Snap sharing, 30-second iTunes previews
- In-browser test page at `/tests` that checks the scoring, Jaccard and streak logic
- PostgreSQL schema with Row Level Security policies (`code/schema.sql`) and seed catalogue (`code/seed_data.sql`)

## Known gaps

This repository is a prototype. Backend calls currently go to a local mock store rather than live Supabase, and a few parts of the SRS (admin module, exact blend sizing, strict TypeScript, automated test suites) are not implemented. The full, honest comparison is in [`docs/implementation-status.md`](docs/implementation-status.md).

## Documentation

- SRS v1.1 (IEEE 830): [`docs/srs/MelodyBlend_SRS_v1.1.pdf`](docs/srs/MelodyBlend_SRS_v1.1.pdf)
- Run the docs site locally with `make docs-serve`

## License

MIT, see [LICENSE](LICENSE).
