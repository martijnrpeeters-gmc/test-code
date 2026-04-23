import type { Confidence, ScoredIndicator } from "@/lib/snapshot/types";

export function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

export function indicatorAgeYears(
  ind: Pick<ScoredIndicator, "year">,
  asOfYear = new Date().getUTCFullYear(),
): number | null {
  return ind.year === null ? null : Math.max(0, asOfYear - ind.year);
}

export function computeConfidence(
  coverage: number,
  medianAgeYears: number | null,
): Confidence {
  if (medianAgeYears === null) return "LOW";
  if (coverage >= 0.8 && medianAgeYears <= 2) return "HIGH";
  if (coverage >= 0.5 && medianAgeYears <= 4) return "MEDIUM";
  return "LOW";
}
