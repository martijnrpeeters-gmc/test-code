import { describe, it, expect } from "vitest";
import { normalizeValue } from "./normalize";

describe("normalizeValue", () => {
  it("passes through bounded percentages and clamps", () => {
    expect(normalizeValue(67, "PASSTHROUGH")).toBe(67);
    expect(normalizeValue(120, "PASSTHROUGH")).toBe(100);
    expect(normalizeValue(-5, "PASSTHROUGH")).toBe(0);
  });

  it("scales 0..1 indices by 100", () => {
    expect(normalizeValue(0.72, "SCALE_X100")).toBeCloseTo(72, 5);
    expect(normalizeValue(1.5, "SCALE_X100")).toBe(100);
  });

  it("min-max scales against an anchor", () => {
    // mobile subs anchor 0..160 → 80 → 50
    expect(normalizeValue(80, "MIN_MAX", "WB.IT.CEL.SETS.P2")).toBeCloseTo(50, 5);
    expect(normalizeValue(200, "MIN_MAX", "WB.IT.CEL.SETS.P2")).toBe(100);
  });

  it("log10 min-max handles skew and zeros", () => {
    // anchor 0..6 → log10(1000)=3 → 50
    expect(normalizeValue(1000, "MIN_MAX_LOG10", "WB.IT.NET.SECR.P6")).toBeCloseTo(50, 5);
    expect(normalizeValue(0, "MIN_MAX_LOG10", "WB.IT.NET.SECR.P6")).toBe(0);
  });

  it("returns null for null or NaN", () => {
    expect(normalizeValue(null, "PASSTHROUGH")).toBeNull();
    expect(normalizeValue(Number.NaN, "PASSTHROUGH")).toBeNull();
  });
});
