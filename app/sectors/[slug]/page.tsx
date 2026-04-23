import { notFound } from "next/navigation";
import Link from "next/link";
import { loadSnapshot } from "@/lib/snapshot/load";
import { SECTORS } from "@/lib/scoring/sectors";
import { ScoreBadge } from "@/components/ScoreBadge";
import { IndicatorCard } from "@/components/IndicatorCard";
import { IndicatorBars } from "@/components/IndicatorBars";

export async function generateStaticParams() {
  return SECTORS.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default async function SectorPage({ params }: Props) {
  const { slug } = await params;
  const snap = await loadSnapshot();
  const sector = snap.sectors.find((s) => s.slug === slug);
  if (!sector) notFound();

  const def = SECTORS.find((s) => s.slug === slug)!;

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-xs text-ink-500 hover:text-ink-900">
          ← Overview
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-ink-900">{sector.name}</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-600">{def.blurb}</p>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-xl border border-ink-200 bg-white p-6">
          <div className="text-xs font-medium uppercase tracking-widest text-ink-500">
            Sector score
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-5xl font-bold tabular-nums text-ink-900">
              {sector.score === null ? "—" : sector.score.toFixed(1)}
            </span>
            <span className="text-sm text-ink-400">/ 100</span>
          </div>
          <div className="mt-3"><ScoreBadge confidence={sector.confidence} /></div>
          <dl className="mt-6 grid grid-cols-2 gap-3 text-xs">
            <div>
              <dt className="text-ink-500">Coverage</dt>
              <dd className="text-ink-900 font-medium">{Math.round(sector.coverage * 100)}%</dd>
            </div>
            <div>
              <dt className="text-ink-500">Median data age</dt>
              <dd className="text-ink-900 font-medium">
                {sector.medianAgeYears === null ? "—" : `${sector.medianAgeYears}y`}
              </dd>
            </div>
            <div>
              <dt className="text-ink-500">Indicators</dt>
              <dd className="text-ink-900 font-medium">{sector.indicators.length}</dd>
            </div>
            <div>
              <dt className="text-ink-500">With value</dt>
              <dd className="text-ink-900 font-medium">
                {sector.indicators.filter((i) => i.value !== null).length}
              </dd>
            </div>
          </dl>
        </div>
        <div className="lg:col-span-2 rounded-xl border border-ink-200 bg-white p-6">
          <div className="text-xs font-medium uppercase tracking-widest text-ink-500 mb-2">
            Indicator scores (0–100)
          </div>
          <IndicatorBars indicators={sector.indicators} />
        </div>
      </section>

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-widest text-ink-500 mb-4">
          Indicators
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sector.indicators.map((i) => (
            <IndicatorCard key={i.indicatorId} indicator={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
