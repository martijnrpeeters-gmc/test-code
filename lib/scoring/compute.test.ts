import { describe, it, expect } from "vitest";
import { buildSnapshot, computeSectorScore, type ObservationsByIndicator } from "./compute";
import { SECTORS } from "./sectors";
import type { IndicatorObservation } from "@/lib/snapshot/types";

function obs(
  indicatorId: string,
  value: number | null,
  year = 2024,
  provenance: IndicatorObservation["provenance"] = "LIVE",
): IndicatorObservation {
  const def = SECTORS.flatMap((s) => s.indicators).find((d) => d.id === indicatorId);
  if (!def) throw new Error(`unknown indicator id ${indicatorId}`);
  return {
    indicatorId,
    label: def.label,
    source: def.source,
    sourceCode: def.sourceCode,
    unit: def.unit,
    value,
    year,
    fetchedAt: "2026-04-23T00:00:00.000Z",
    provenance,
  };
}

describe("computeSectorScore", () => {
  it("returns null score and zero coverage when no observations are provided", () => {
    const sectors = computeSectorScore({}, 2026);
    for (const s of sectors) {
      expect(s.score).toBeNull();
      expect(s.coverage).toBe(0);
      expect(s.confidence).toBe("LOW");
    }
  });

  it("scores telecom sector with mixed indicators", () => {
    const obsMap: ObservationsByIndicator = {
      "wb-internet-users": obs("wb-internet-users", 70),
      "wb-mobile-subs": obs("wb-mobile-subs", 80),
      "wb-fixed-bb": obs("wb-fixed-bb", 5),
    };
    const result = computeSectorScore(obsMap, 2026);
    const telecom = result.find((s) => s.sectorId === "telecom");
    expect(telecom).toBeDefined();
    // Available: 70, 80→50 (against 0..160), 5→10 (against 0..50). Mean = (70+50+10)/3 = 43.3
    expect(telecom!.score).toBeCloseTo(43.3, 1);
    expect(telecom!.coverage).toBeCloseTo(0.5, 1); // 3 of 6 indicators
  });

  it("respects confidence buckets", () => {
    const recent: ObservationsByIndicator = {};
    for (const def of SECTORS.flatMap((s) => s.indicators)) {
      recent[def.id] = obs(def.id, 50, 2025);
    }
    const sectors = computeSectorScore(recent, 2026);
    for (const s of sectors) {
      expect(s.coverage).toBeCloseTo(1, 5);
      expect(s.confidence).toBe("HIGH");
    }
  });
});

describe("buildSnapshot", () => {
  it("rolls sector scores into an overall and respects [0,100]", () => {
    const obsMap: ObservationsByIndicator = {};
    for (const def of SECTORS.flatMap((s) => s.indicators)) {
      obsMap[def.id] = obs(def.id, 60, 2024);
    }
    const snap = buildSnapshot(obsMap, {
      builtAt: "2026-04-23T00:00:00.000Z",
      sourceModes: {},
      sourceLastRefresh: {},
    }, 2026);
    expect(snap.overall.score).not.toBeNull();
    expect(snap.overall.score!).toBeGreaterThanOrEqual(0);
    expect(snap.overall.score!).toBeLessThanOrEqual(100);
    expect(snap.sectors.length).toBe(6);
    expect(snap.country).toBe("Indonesia");
  });
});
