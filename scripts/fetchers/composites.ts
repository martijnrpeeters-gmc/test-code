import { allIndicatorDefs, type IndicatorDef } from "@/lib/scoring/sectors";
import type {
  IndicatorObservation,
  SourceTag,
} from "@/lib/snapshot/types";
import { readJsonOrNull, SEED_DIR } from "../lib/io";
import { log } from "../lib/log";
import path from "node:path";
import type { FetcherCtx, FetcherResult } from "./types";

type SeedFile = {
  citation: string;
  url: string;
  year: number;
  values: Record<string, number>;
};

const FILES: Record<Exclude<SourceTag, "WORLD_BANK" | "ITU" | "BPS" | "UNESCO">, string> = {
  UN_EGDI: "egdi.json",
  NRI: "nri.json",
  GSMA_MCI: "gsma_mci.json",
};

export async function fetchComposites(ctx: FetcherCtx): Promise<FetcherResult[]> {
  const out: FetcherResult[] = [];

  for (const [tag, file] of Object.entries(FILES) as [
    keyof typeof FILES,
    string,
  ][]) {
    const seed = await readJsonOrNull<SeedFile>(path.join(SEED_DIR, file));
    if (!seed) {
      log.warn(`  ${tag} seed missing (${file})`);
      out.push({ source: tag, mode: "SEED", observations: [], notes: [`Missing ${file}`] });
      continue;
    }
    const defs = allIndicatorDefs().filter((d) => d.source === tag);
    const observations = defs.map((def) => toObservation(def, ctx, seed));
    log.dim(`  ${tag} ← ${observations.length} indicators (year ${seed.year})`);
    out.push({ source: tag, mode: "SEED", observations, notes: [] });
  }

  return out;
}

function toObservation(
  def: IndicatorDef,
  ctx: FetcherCtx,
  seed: SeedFile,
): IndicatorObservation {
  const raw = seed.values[def.sourceCode];
  if (raw === undefined || raw === null) {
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
    value: raw,
    year: seed.year,
    fetchedAt: ctx.fetchedAt,
    provenance: "SEED",
    citation: seed.citation,
  };
}
