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

const WB_BASE = "https://api.worldbank.org/v2";
const COUNTRY = "IDN";

type WBPoint = { date: string; value: number | null };
type WBResponse = [unknown, WBPoint[] | null];

async function fetchSeries(code: string): Promise<{ value: number; year: number } | null> {
  const url = `${WB_BASE}/country/${COUNTRY}/indicator/${code}?format=json&per_page=60`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`World Bank ${code} HTTP ${res.status}`);
  const body = (await res.json()) as WBResponse;
  const points = body[1] ?? [];
  for (const p of points) {
    if (p.value !== null && !Number.isNaN(p.value)) {
      return { value: p.value, year: Number.parseInt(p.date, 10) };
    }
  }
  return null;
}

export async function fetchWorldBank(ctx: FetcherCtx): Promise<FetcherResult> {
  const defs = allIndicatorDefs().filter((d) => d.source === "WORLD_BANK");
  const seen = new Set<string>();
  const unique = defs.filter((d) =>
    seen.has(d.sourceCode) ? false : (seen.add(d.sourceCode), true),
  );

  const observations: IndicatorObservation[] = [];
  const notes: string[] = [];
  const codeToValue = new Map<string, { value: number; year: number }>();

  for (const def of unique) {
    try {
      const point = await fetchSeries(def.sourceCode);
      if (point) {
        codeToValue.set(def.sourceCode, point);
        log.dim(`  WB ${def.sourceCode} ← ${point.value} (${point.year})`);
      } else {
        notes.push(`No values returned for ${def.sourceCode}`);
        log.warn(`  WB ${def.sourceCode} no value`);
      }
    } catch (err) {
      notes.push(`Fetch failed for ${def.sourceCode}: ${(err as Error).message}`);
      log.warn(`  WB ${def.sourceCode} ${(err as Error).message}`);
    }
  }

  const seed = await readJsonOrNull<SeedFile>(path.join(SEED_DIR, "worldbank_seed.json"));

  for (const def of defs) {
    const point = codeToValue.get(def.sourceCode);
    observations.push(
      makeObservation(def, ctx, point, ctx.previousObservations[def.id], seed),
    );
  }

  if (!ctx.dryRun) {
    await writeJson(path.join(RAW_DIR, "worldbank.json"), {
      fetchedAt: ctx.fetchedAt,
      points: Object.fromEntries(codeToValue),
    });
  }

  const liveCount = observations.filter((o) => o.provenance === "LIVE").length;
  const mode: FetcherResult["mode"] =
    liveCount === observations.length
      ? "LIVE"
      : liveCount === 0
      ? "SEED"
      : "MIXED";

  return { source: "WORLD_BANK", mode, observations, notes };
}

function makeObservation(
  def: IndicatorDef,
  ctx: FetcherCtx,
  point: { value: number; year: number } | undefined,
  prev: IndicatorObservation | undefined,
  seed: SeedFile | null,
): IndicatorObservation {
  if (point) {
    return {
      indicatorId: def.id,
      label: def.label,
      source: def.source,
      sourceCode: def.sourceCode,
      unit: def.unit,
      value: point.value,
      year: point.year,
      fetchedAt: ctx.fetchedAt,
      provenance: "LIVE",
    };
  }
  if (prev && prev.value !== null) {
    return { ...prev, provenance: "STALE" };
  }
  const seedVal = seed?.values[def.sourceCode];
  if (seedVal) {
    return {
      indicatorId: def.id,
      label: def.label,
      source: def.source,
      sourceCode: def.sourceCode,
      unit: def.unit,
      value: seedVal.value,
      year: seedVal.year,
      fetchedAt: ctx.fetchedAt,
      provenance: "SEED",
      citation: seed!.citation,
    };
  }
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
