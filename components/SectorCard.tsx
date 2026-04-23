import Link from "next/link";
import type { SectorScore } from "@/lib/snapshot/types";
import { ScoreBadge } from "./ScoreBadge";

function scoreColor(s: number | null) {
  if (s === null) return "text-ink-400";
  if (s >= 70) return "text-good";
  if (s >= 50) return "text-ink-900";
  if (s >= 30) return "text-warn";
  return "text-bad";
}

export function SectorCard({ sector }: { sector: SectorScore }) {
  const valued = sector.indicators.filter((i) => i.value !== null).length;

  return (
    <Link
      href={`/sectors/${sector.slug}`}
      className="block rounded-xl border border-ink-200 bg-white p-5 hover:border-ink-300 hover:shadow-sm transition"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold text-ink-700 uppercase tracking-wide">
          {sector.name}
        </h3>
        <ScoreBadge confidence={sector.confidence} />
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className={`text-4xl font-bold tabular-nums ${scoreColor(sector.score)}`}>
          {sector.score === null ? "—" : sector.score.toFixed(1)}
        </span>
        <span className="text-sm text-ink-400">/ 100</span>
      </div>
      <div className="mt-3 text-xs text-ink-500">
        {valued} of {sector.indicators.length} indicators valued
        {sector.medianAgeYears !== null && (
          <> · median data age {sector.medianAgeYears}y</>
        )}
      </div>
    </Link>
  );
}
