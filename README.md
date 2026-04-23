# Indonesia Digital Maturity

Public, read-only dashboard scoring Indonesia's digital maturity sector by
sector. Pulls data from the World Bank, ITU, BPS Indonesia, UN EGDI, NRI,
GSMA Mobile Connectivity Index and UNESCO; computes 0–100 scores with
transparent normalization, then surfaces source attribution and freshness on
every indicator.

## Quick start

```bash
pnpm install
pnpm refresh        # build data/snapshot.json from sources (uses bundled seed when API keys absent)
pnpm dev            # http://localhost:3000
```

A snapshot is committed to `data/snapshot.json` so the dashboard builds
and runs without ever touching the network.

## Data sources

| Source                                | Auth          | Mode in v1                |
| ------------------------------------- | ------------- | ------------------------- |
| World Bank Open Data                  | None          | Live (with seed fallback) |
| ITU DataHub                           | API key       | Seed (live deferred)      |
| BPS Indonesia (webapi.bps.go.id)      | API key       | Seed (live deferred)      |
| UN E-Government Survey (EGDI)         | Manual ingest | Seed                      |
| Network Readiness Index (Portulans)   | Manual ingest | Seed                      |
| GSMA Mobile Connectivity Index        | Manual ingest | Seed                      |
| UNESCO Institute for Statistics       | None / manual | Seed                      |

Set `BPS_API_KEY` / `ITU_API_KEY` in `.env` to enable live fetches when those
fetchers are wired (see `scripts/fetchers/{itu,bps}.ts`).

## Scoring

Methodology is documented in detail at `/methodology` and codified in
`lib/scoring/`:

- normalization → 0–100 against ASEAN-6 leader anchors (`lib/scoring/anchors.ts`)
- sector score → equal-weighted mean of available indicators
- national overall → equal-weighted mean of sector scores
- confidence → derived from indicator coverage and median data age

## Sectors (v1)

Telecom & Connectivity · Government · Financial Services · E-commerce & Retail
· Education · Innovation & Talent. Manufacturing and Healthcare are
deliberately excluded — current sources can't defensibly score them.

## Scripts

| Command                  | What it does                                         |
| ------------------------ | ---------------------------------------------------- |
| `pnpm dev`               | Next.js dev server                                   |
| `pnpm build` / `start`   | Production build (uses committed snapshot)           |
| `pnpm test`              | Vitest scoring unit tests                            |
| `pnpm typecheck`         | `tsc --noEmit`                                       |
| `pnpm refresh`           | Re-fetch + recompute `data/snapshot.json`            |
| `pnpm refresh:dry`       | Show counts without writing                          |
| `pnpm refresh:verify`    | Validate snapshot against Zod schema + sanity checks |

## Updating composite-index seed data

See `scripts/composites/README.md`. EGDI/NRI/GSMA MCI need manual
transcription whenever a new edition is published.
