import type { Provenance } from "@/lib/snapshot/types";

const map: Record<Provenance, { label: string; cls: string; title: string }> = {
  LIVE: {
    label: "LIVE",
    cls: "bg-good/15 text-good border-good/40",
    title: "Fetched from the source API on the most recent refresh.",
  },
  SEED: {
    label: "SEED",
    cls: "bg-warn/15 text-warn border-warn/40",
    title:
      "Bundled fallback transcribed from the source's published report. See methodology for refresh cadence.",
  },
  STALE: {
    label: "STALE",
    cls: "bg-ink-200 text-ink-700 border-ink-300",
    title: "Carried forward from a previous successful live fetch.",
  },
  NA: {
    label: "N/A",
    cls: "bg-bad/15 text-bad border-bad/40",
    title: "No value available from any source.",
  },
};

export function SourceBadge({ provenance }: { provenance: Provenance }) {
  const m = map[provenance];
  return (
    <span
      className={`inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px] font-semibold tracking-wide ${m.cls}`}
      title={m.title}
    >
      {m.label}
    </span>
  );
}
