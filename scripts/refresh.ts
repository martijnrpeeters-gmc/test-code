import path from "node:path";
import { promises as fs } from "node:fs";
import { fetchWorldBank } from "./fetchers/worldbank";
import { fetchITU } from "./fetchers/itu";
import { fetchBPS } from "./fetchers/bps";
import { fetchComposites } from "./fetchers/composites";
import { fetchUNESCO } from "./fetchers/unesco";
import type { FetcherCtx, FetcherResult } from "./fetchers/types";
import { buildSnapshot } from "@/lib/scoring/compute";
import { SnapshotSchema, type IndicatorObservation } from "@/lib/snapshot/types";
import { DATA_DIR, HISTORY_DIR, ensureDir, readJsonOrNull, writeJson } from "./lib/io";
import { log } from "./lib/log";

const SNAPSHOT_PATH = path.join(DATA_DIR, "snapshot.json");

async function loadPreviousObservations(): Promise<Record<string, IndicatorObservation>> {
  const prev = await readJsonOrNull<{
    sectors: { indicators: IndicatorObservation[] }[];
  }>(SNAPSHOT_PATH);
  if (!prev) return {};
  const map: Record<string, IndicatorObservation> = {};
  for (const sec of prev.sectors) {
    for (const ind of sec.indicators) {
      map[ind.indicatorId] = ind;
    }
  }
  return map;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const fetchedAt = new Date().toISOString();
  const previousObservations = await loadPreviousObservations();

  const ctx: FetcherCtx = { dryRun, fetchedAt, previousObservations };

  log.info(`Refresh starting (dry-run=${dryRun})`);
  log.dim(`fetchedAt=${fetchedAt}`);

  const results: FetcherResult[] = [];
  log.info("World Bank…");
  results.push(await fetchWorldBank(ctx));
  log.info("UNESCO…");
  results.push(await fetchUNESCO(ctx));
  log.info("ITU…");
  results.push(await fetchITU(ctx));
  log.info("BPS…");
  results.push(await fetchBPS(ctx));
  log.info("Composite indices…");
  results.push(...(await fetchComposites(ctx)));

  const obsMap: Record<string, IndicatorObservation> = {};
  const sourceModes: Record<string, "LIVE" | "SEED" | "MIXED"> = {};
  const sourceLastRefresh: Record<string, string> = {};

  for (const r of results) {
    sourceModes[r.source] = r.mode;
    sourceLastRefresh[r.source] = fetchedAt;
    for (const o of r.observations) {
      obsMap[o.indicatorId] = o;
    }
    for (const n of r.notes) log.dim(`    note: ${n}`);
  }

  const snapshot = buildSnapshot(obsMap, {
    builtAt: fetchedAt,
    sourceModes,
    sourceLastRefresh,
  });

  // Validate before writing.
  SnapshotSchema.parse(snapshot);

  for (const sec of snapshot.sectors) {
    log.ok(
      `${sec.name.padEnd(38)} score=${sec.score?.toFixed(1) ?? " — "}  coverage=${(sec.coverage * 100).toFixed(0)}%  conf=${sec.confidence}`,
    );
  }
  log.ok(
    `Indonesia overall: ${snapshot.overall.score?.toFixed(1) ?? " — "} (${snapshot.overall.confidence})`,
  );

  if (dryRun) {
    log.warn("dry-run complete — no files written");
    return;
  }

  await writeJson(SNAPSHOT_PATH, snapshot);
  await ensureDir(HISTORY_DIR);
  const dated = path.join(
    HISTORY_DIR,
    `snapshot-${fetchedAt.slice(0, 10)}.json`,
  );
  await fs.copyFile(SNAPSHOT_PATH, dated);

  log.ok(`Wrote ${path.relative(process.cwd(), SNAPSHOT_PATH)}`);
  log.dim(`Wrote ${path.relative(process.cwd(), dated)}`);
}

main().catch((err) => {
  log.err(err.stack ?? String(err));
  process.exit(1);
});
