import { z } from "zod";

export const SourceTagSchema = z.enum([
  "WORLD_BANK",
  "ITU",
  "BPS",
  "UN_EGDI",
  "NRI",
  "GSMA_MCI",
  "UNESCO",
]);
export type SourceTag = z.infer<typeof SourceTagSchema>;

export const ProvenanceSchema = z.enum(["LIVE", "SEED", "STALE", "NA"]);
export type Provenance = z.infer<typeof ProvenanceSchema>;

export const NormalizationSchema = z.enum([
  "PASSTHROUGH",
  "MIN_MAX",
  "MIN_MAX_LOG10",
  "SCALE_X100",
]);
export type Normalization = z.infer<typeof NormalizationSchema>;

export const IndicatorObservationSchema = z.object({
  indicatorId: z.string(),
  label: z.string(),
  source: SourceTagSchema,
  sourceCode: z.string(),
  unit: z.string(),
  value: z.number().nullable(),
  year: z.number().int().nullable(),
  fetchedAt: z.string().nullable(),
  provenance: ProvenanceSchema,
  citation: z.string().optional(),
});
export type IndicatorObservation = z.infer<typeof IndicatorObservationSchema>;

export const ScoredIndicatorSchema = IndicatorObservationSchema.extend({
  normalized: z.number().nullable(),
  normalization: NormalizationSchema,
});
export type ScoredIndicator = z.infer<typeof ScoredIndicatorSchema>;

export const ConfidenceSchema = z.enum(["HIGH", "MEDIUM", "LOW"]);
export type Confidence = z.infer<typeof ConfidenceSchema>;

export const SectorScoreSchema = z.object({
  sectorId: z.string(),
  name: z.string(),
  slug: z.string(),
  score: z.number().nullable(),
  coverage: z.number(),
  medianAgeYears: z.number().nullable(),
  confidence: ConfidenceSchema,
  indicators: z.array(ScoredIndicatorSchema),
});
export type SectorScore = z.infer<typeof SectorScoreSchema>;

export const SnapshotSchema = z.object({
  country: z.literal("Indonesia"),
  builtAt: z.string(),
  overall: z.object({
    score: z.number().nullable(),
    confidence: ConfidenceSchema,
  }),
  sectors: z.array(SectorScoreSchema),
  sources: z.array(
    z.object({
      tag: SourceTagSchema,
      name: z.string(),
      url: z.string(),
      lastRefresh: z.string().nullable(),
      mode: z.enum(["LIVE", "SEED", "MIXED"]),
    }),
  ),
});
export type Snapshot = z.infer<typeof SnapshotSchema>;
