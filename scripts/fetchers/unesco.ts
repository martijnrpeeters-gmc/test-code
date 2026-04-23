import { allIndicatorDefs, type IndicatorDef } from "@/lib/scoring/sectors";
import type { IndicatorObservation } from "@/lib/snapshot/types";
import { readJsonOrNull, SEED_DIR } from "../lib/io";
import { log } from "../lib/log";
import path from "node:path";
import type { FetcherCtx, FetcherResult } from "./types";

type SeedFile = {
  citation: string;
  url: string;
  values: Record<string, { value: number; year: number; unit: string }>;
};

export async function fetchUNESCO(ctx: FetcherCtx): Promise<FetcherResult> {
  const defs = allIndicatorDefs().filter((d) => d.source === "UNESCO");
  const seed = await readJsonOrNull<SeedFile>(path.join(SEED_DIR, "unesco_seed.json"));
  if (!seed) throw new Error("UNESCO seed missing");

  log.dim(`  UNESCO ← ${defs.length} indicators (seed only)`);

  const observations: IndicatorObservation[] = defs.map((def) => {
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
  });

  return { source: "UNESCO", mode: "SEED", observations, notes: [] };
}
