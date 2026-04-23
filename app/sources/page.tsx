import { loadSnapshot } from "@/lib/snapshot/load";
import { sourceByTag } from "@/lib/sources/registry";

export const metadata = {
  title: "Sources · Indonesia Digital Maturity",
};

const modeLabel: Record<"LIVE" | "SEED" | "MIXED", string> = {
  LIVE: "Live",
  SEED: "Seed (manual)",
  MIXED: "Mixed live + seed",
};

export default async function SourcesPage() {
  const snap = await loadSnapshot();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-ink-900">Sources</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-600">
          All seven data sources behind the Indonesia digital maturity score.
          Authoritative international datasets where available, with national
          and composite-index sources filling the gaps.
        </p>
      </div>
      <div className="overflow-hidden rounded-xl border border-ink-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-ink-50 text-left text-xs uppercase tracking-wider text-ink-500">
            <tr>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Auth</th>
              <th className="px-4 py-3">Mode</th>
              <th className="px-4 py-3">Last refresh</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {snap.sources.map((s) => {
              const meta = sourceByTag(s.tag);
              return (
                <tr key={s.tag}>
                  <td className="px-4 py-3 align-top">
                    <a
                      href={s.url}
                      className="font-medium text-ink-900 hover:text-accent"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {s.name}
                    </a>
                    <div className="text-xs text-ink-500 mt-0.5">{meta.blurb}</div>
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-ink-600">
                    {meta.apiAuth === "NONE" && "No key"}
                    {meta.apiAuth === "KEY" && "API key"}
                    {meta.apiAuth === "MANUAL" && "Manual ingest"}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-ink-700">
                    {modeLabel[s.mode]}
                  </td>
                  <td className="px-4 py-3 align-top text-xs text-ink-500">
                    {s.lastRefresh ? s.lastRefresh.slice(0, 10) : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
