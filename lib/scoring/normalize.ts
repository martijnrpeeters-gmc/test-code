import { ANCHORS } from "@/lib/scoring/anchors";
import type { Normalization } from "@/lib/snapshot/types";

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export function normalizeValue(
  value: number | null,
  normalization: Normalization,
  anchorKey?: string,
): number | null {
  if (value === null || Number.isNaN(value)) return null;

  switch (normalization) {
    case "PASSTHROUGH":
      return clamp(value, 0, 100);

    case "SCALE_X100":
      return clamp(value * 100, 0, 100);

    case "MIN_MAX": {
      const a = anchorKey ? ANCHORS[anchorKey] : undefined;
      if (!a) throw new Error(`Missing anchor for ${anchorKey}`);
      const span = a.upper - a.lower;
      if (span <= 0) return null;
      return clamp(((value - a.lower) / span) * 100, 0, 100);
    }

    case "MIN_MAX_LOG10": {
      const a = anchorKey ? ANCHORS[anchorKey] : undefined;
      if (!a) throw new Error(`Missing anchor for ${anchorKey}`);
      if (value <= 0) return 0;
      const logged = Math.log10(value);
      const span = a.upper - a.lower;
      if (span <= 0) return null;
      return clamp(((logged - a.lower) / span) * 100, 0, 100);
    }
  }
}
