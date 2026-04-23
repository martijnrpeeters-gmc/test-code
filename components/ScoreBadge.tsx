import type { Confidence } from "@/lib/snapshot/types";

const styles: Record<Confidence, string> = {
  HIGH: "bg-good/10 text-good border-good/30",
  MEDIUM: "bg-warn/10 text-warn border-warn/30",
  LOW: "bg-bad/10 text-bad border-bad/30",
};

const labels: Record<Confidence, string> = {
  HIGH: "High confidence",
  MEDIUM: "Medium confidence",
  LOW: "Low confidence",
};

export function ScoreBadge({ confidence }: { confidence: Confidence }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-medium ${styles[confidence]}`}
      title={labels[confidence]}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {labels[confidence]}
    </span>
  );
}
