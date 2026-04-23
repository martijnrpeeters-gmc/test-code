import type { IndicatorObservation, SourceTag } from "@/lib/snapshot/types";

export type FetcherResult = {
  source: SourceTag;
  mode: "LIVE" | "SEED" | "MIXED";
  observations: IndicatorObservation[];
  notes: string[];
};

export type FetcherCtx = {
  dryRun: boolean;
  fetchedAt: string;
  previousObservations: Record<string, IndicatorObservation>;
};
