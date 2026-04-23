import { loadSnapshot } from "@/lib/snapshot/load";
import { SectorCard } from "@/components/SectorCard";
import { SectorRadar } from "@/components/SectorRadar";
import { ScoreBadge } from "@/components/ScoreBadge";

export default async function HomePage() {
  const snap = await loadSnapshot();
  const built = new Date(snap.builtAt);

  return (
    <div className="space-y-10">
      <section>
        <p className="text-xs font-medium uppercase tracking-widest text-ink-500">
          Indonesia · Digital Maturity
        </p>
        <h1 className="mt-2 text-3xl font-bold text-ink-900 leading-tight">
          National score, broken down by sector
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-ink-600">
          Composite digital-maturity score for Indonesia, computed from World Bank,
          ITU, BPS Indonesia and three international composite indices (UN EGDI, NRI,
          GSMA MCI). Methodology, source attribution and data freshness are
          surfaced on every indicator.
        </p>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 rounded-xl border border-ink-200 bg-white p-6 flex flex-col">
          <div className="text-xs font-medium uppercase tracking-widest text-ink-500">
            National overall
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-6xl font-bold tabular-nums text-ink-900">
              {snap.overall.score?.toFixed(1) ?? "—"}
            </span>
            <span className="text-sm text-ink-400">/ 100</span>
          </div>
          <div className="mt-3"><ScoreBadge confidence={snap.overall.confidence} /></div>
          <div className="mt-auto pt-6 text-xs text-ink-500">
            Snapshot built {built.toISOString().slice(0, 10)} · {snap.sectors.length} sectors
          </div>
        </div>
        <div className="lg:col-span-2 rounded-xl border border-ink-200 bg-white p-6">
          <div className="text-xs font-medium uppercase tracking-widest text-ink-500">
            Sector scores
          </div>
          <SectorRadar sectors={snap.sectors} />
        </div>
      </section>

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-500 mb-4">
          Sectors
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {snap.sectors.map((s) => (
            <SectorCard key={s.sectorId} sector={s} />
          ))}
        </div>
      </section>
    </div>
  );
}
