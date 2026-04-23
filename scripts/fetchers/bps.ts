import { allIndicatorDefs, type IndicatorDef } from "@/lib/scoring/sectors";
import type { IndicatorObservation } from "@/lib/snapshot/types";
import { readJsonOrNull, writeJson, RAW_DIR, SEED_DIR } from "../lib/io";
import { log } from "../lib/log";
import path from "node:path";
import type { FetcherCtx, FetcherResult } from "./types";

type SeedFile = {
  citation: string;
  url: string;
  values: Record<string, { value: number; year: number; unit: string }>;
};

export async function fetchBPS(ctx: FetcherCtx): Promise<FetcherResult> {
  const defs = allIndicatorDefs().filter((d) => d.source === "BPS");
  const apiKey = process.env.BPS_API_KEY?.trim();
  const notes: string[] = [];

  const seed = await readJsonOrNull<SeedFile>(path.join(SEED_DIR, "bps_seed.json"));
  if (!seed) throw new Error("BPS seed file missing — required for fallback");

  if (!apiKey) {
    notes.push("BPS_API_KEY not set; using seed values for all BPS indicators");
    log.warn("  BPS no key, using seed");
  } else {
    // BPS WebAPI returns dynamic table data with per-table schemas. Live fetch
    // requires per-indicator wiring (table id, key parsing). Until wired,
    // honor the seed.
    notes.push("BPS live fetch not implemented yet; using seed");
    log.warn("  BPS live fetch deferred, using seed");
  }

  const observations: IndicatorObservation[] = defs.map((def) => fromSeed(def, ctx, seed));

  if (!ctx.dryRun) {
    await writeJson(path.join(RAW_DIR, "bps.json"), {
      fetchedAt: ctx.fetchedAt,
      mode: "SEED",
      seed,
    });
  }

  return { source: "BPS", mode: "SEED", observations, notes };
}

function fromSeed(
  def: IndicatorDef,
  ctx: FetcherCtx,
  seed: SeedFile,
): IndicatorObservation {
  const v = seed.values[def.sourceCode];
  if (!v) {
    return {
      indicatorId: def.id,
      label: def.label,
      source: def.source,
      sourceCode: def.sourceCode,
      unit: def.unit,
      value: null,
      year: null,
      fetchedAt: ctx.fetchedAt,
      provenance: "NA",
    };
  }
  return {
    indicatorId: def.id,
    label: def.label,
    source: def.source,
    sourceCode: def.sourceCode,
    unit: def.unit,
    value: v.value,
    year: v.year,
    fetchedAt: ctx.fetchedAt,
    provenance: "SEED",
    citation: seed.citation,
  };
}
