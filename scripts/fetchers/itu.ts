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

export async function fetchITU(ctx: FetcherCtx): Promise<FetcherResult> {
  const defs = allIndicatorDefs().filter((d) => d.source === "ITU");
  const apiKey = process.env.ITU_API_KEY?.trim();
  const notes: string[] = [];

  const seed = await readJsonOrNull<SeedFile>(path.join(SEED_DIR, "itu_seed.json"));
  if (!seed) throw new Error("ITU seed file missing — required for fallback");

  if (!apiKey) {
    notes.push("ITU_API_KEY not set; using seed values for all ITU indicators");
    log.warn("  ITU no key, using seed");
  } else {
    notes.push("ITU live fetch not implemented yet (DataHub schema is gated); using seed");
    log.warn("  ITU live fetch deferred, using seed");
  }

  const observations: IndicatorObservation[] = defs.map((def) =>
    fromSeed(def, ctx, seed),
  );

  if (!ctx.dryRun) {
    await writeJson(path.join(RAW_DIR, "itu.json"), {
      fetchedAt: ctx.fetchedAt,
      mode: "SEED",
      seed,
    });
  }

  return { source: "ITU", mode: "SEED", observations, notes };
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
