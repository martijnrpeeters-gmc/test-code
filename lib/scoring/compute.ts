import { SECTORS, type IndicatorDef } from "@/lib/scoring/sectors";
import { normalizeValue } from "@/lib/scoring/normalize";
import {
  computeConfidence,
  indicatorAgeYears,
  median,
} from "@/lib/scoring/confidence";
import { SOURCES } from "@/lib/sources/registry";
import type {
  IndicatorObservation,
  ScoredIndicator,
  SectorScore,
  Snapshot,
} from "@/lib/snapshot/types";

export type ObservationsByIndicator = Record<string, IndicatorObservation>;

function score(def: IndicatorDef, obs: IndicatorObservation): ScoredIndicator {
  return {
    ...obs,
    normalization: def.normalization,
    normalized: normalizeValue(obs.value, def.normalization, def.anchorKey),
  };
}

function weightedMean(values: { v: number; w: number }[]): number | null {
  if (values.length === 0) return null;
  const totalW = values.reduce((acc, x) => acc + x.w, 0);
  if (totalW <= 0) return null;
  const sum = values.reduce((acc, x) => acc + x.v * x.w, 0);
  return sum / totalW;
}

export function computeSectorScore(
  obsMap: ObservationsByIndicator,
  asOfYear = new Date().getUTCFullYear(),
): SectorScore[] {
  return SECTORS.map((sec) => {
    const scored: ScoredIndicator[] = sec.indicators.map((def) => {
      const obs = obsMap[def.id];
      if (!obs) {
        return {
          indicatorId: def.id,
          label: def.label,
          source: def.source,
          sourceCode: def.sourceCode,
          unit: def.unit,
          value: null,
          year: null,
          fetchedAt: null,
          provenance: "NA",
          normalization: def.normalization,
          normalized: null,
        };
      }
      return score(def, obs);
    });

    const usable = scored
      .map((s, i) => ({
        s,
        w: sec.indicators[i].weight ?? 1,
      }))
      .filter((x) => x.s.normalized !== null) as {
      s: ScoredIndicator & { normalized: number };
      w: number;
    }[];

    const score_ = weightedMean(usable.map((x) => ({ v: x.s.normalized, w: x.w })));
    const coverage = scored.length === 0 ? 0 : usable.length / scored.length;
    const ages = usable
      .map((x) => indicatorAgeYears(x.s, asOfYear))
      .filter((n): n is number => n !== null);
    const medianAge = median(ages);
    const confidence = computeConfidence(coverage, medianAge);

    return {
      sectorId: sec.id,
      slug: sec.slug,
      name: sec.name,
      score: score_ === null ? null : Math.round(score_ * 10) / 10,
      coverage: Math.round(coverage * 100) / 100,
      medianAgeYears: medianAge,
      confidence,
      indicators: scored,
    };
  });
}

export function buildSnapshot(
  obsMap: ObservationsByIndicator,
  meta: {
    builtAt: string;
    sourceModes: Partial<Record<string, "LIVE" | "SEED" | "MIXED">>;
    sourceLastRefresh: Partial<Record<string, string | null>>;
  },
  asOfYear = new Date().getUTCFullYear(),
): Snapshot {
  const sectors = computeSectorScore(obsMap, asOfYear);

  const sectorScores = sectors
    .map((s) => s.score)
    .filter((n): n is number => n !== null);
  const overall = sectorScores.length === 0
    ? null
    : Math.round(
        (sectorScores.reduce((a, b) => a + b, 0) / sectorScores.length) * 10,
      ) / 10;

  const overallCoverage =
    sectors.length === 0
      ? 0
      : sectors.reduce((acc, s) => acc + s.coverage, 0) / sectors.length;
  const overallMedianAge =
    median(
      sectors
        .map((s) => s.medianAgeYears)
        .filter((n): n is number => n !== null),
    ) ?? null;
  const overallConfidence = computeConfidence(overallCoverage, overallMedianAge);

  const sources = SOURCES.map((s) => ({
    tag: s.tag,
    name: s.name,
    url: s.url,
    lastRefresh: meta.sourceLastRefresh[s.tag] ?? null,
    mode: (meta.sourceModes[s.tag] ?? "SEED") as "LIVE" | "SEED" | "MIXED",
  }));

  return {
    country: "Indonesia",
    builtAt: meta.builtAt,
    overall: {
      score: overall,
      confidence: overallConfidence,
    },
    sectors,
    sources,
  };
}
