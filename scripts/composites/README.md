# Updating composite-index seed data

Composite indices (UN EGDI, NRI, GSMA Mobile Connectivity Index) publish
their results as PDF/Excel reports — there is no free, stable JSON API. This
project treats them as **manual ingest** sources.

When a new edition is published, transcribe Indonesia's values into the
matching seed file:

| Index    | File                       | Where to find values                                            |
| -------- | -------------------------- | --------------------------------------------------------------- |
| UN EGDI  | `data/seed/egdi.json`      | https://publicadministration.un.org/egovkb/en-us/Data/Country-Information/id/77-Indonesia |
| NRI      | `data/seed/nri.json`       | https://networkreadinessindex.org/country/indonesia/            |
| GSMA MCI | `data/seed/gsma_mci.json`  | https://www.mobileconnectivityindex.com/?id=indonesia           |

For each file:

1. Update the `year` field.
2. Update the `values` map. Keys must match the `sourceCode` values used in
   `lib/scoring/sectors.ts` (e.g. `EGDI`, `OSI`, `NRI.PEOPLE`, `MCI.INFRA`).
3. Update the `url` field if the canonical link has moved.
4. Run `pnpm refresh` then `pnpm refresh:verify`.
5. Commit `data/snapshot.json` along with the seed change so the dashboard
   builds reflect the new values.

The same file format is used for the BPS and ITU fallback seeds
(`bps_seed.json`, `itu_seed.json`); update those whenever you bump the
data without an API key, or want to refresh the carry-forward floor.
