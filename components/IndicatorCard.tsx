import type { ScoredIndicator } from "@/lib/snapshot/types";
import { sourceByTag } from "@/lib/sources/registry";
import { SourceBadge } from "./SourceBadge";

function fmt(n: number | null, digits = 1): string {
  if (n === null) return "—";
  return n.toFixed(digits);
}

export function IndicatorCard({ indicator }: { indicator: ScoredIndicator }) {
  const src = sourceByTag(indicator.source);
  return (
    <div className="rounded-lg border border-ink-200 bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="text-sm font-medium text-ink-900 leading-snug">
          {indicator.label}
        </div>
        <SourceBadge provenance={indicator.provenance} />
      </div>
      <div className="mt-3 flex items-baseline gap-3">
        <div className="text-2xl font-semibold tabular-nums text-ink-900">
          {fmt(indicator.value)}
          <span className="ml-1 text-xs font-normal text-ink-500">{indicator.unit}</span>
        </div>
        <div className="ml-auto text-right">
          <div className="text-[10px] uppercase tracking-wider text-ink-400">Score</div>
          <div className="text-lg font-semibold tabular-nums text-ink-700">
            {indicator.normalized === null ? "—" : indicator.normalized.toFixed(0)}
          </div>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between text-[11px] text-ink-500">
        <span>
          {src.shortName} · {indicator.sourceCode}
        </span>
        <span>{indicator.year ?? "—"}</span>
      </div>
    </div>
  );
}
