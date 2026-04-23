import Link from "next/link";

export const metadata = {
  title: "Methodology · Indonesia Digital Maturity",
};

export default function MethodologyPage() {
  return (
    <article className="prose prose-ink max-w-3xl">
      <h1 className="text-3xl font-bold text-ink-900">Methodology</h1>

      <p className="mt-4 text-sm text-ink-600">
        Every score on this dashboard is computed from public indicators. This
        page documents how we pick indicators, normalize them and combine them
        into sector and national scores.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-ink-900">1. Sector definitions</h2>
      <p className="text-sm text-ink-700">
        Indonesia&apos;s digital maturity is broken into six sectors:
        Telecom &amp; Connectivity, Government, Financial Services,
        E-commerce &amp; Retail, Education and Innovation &amp; Talent. Manufacturing
        and Healthcare are deliberately excluded from v1 — neither could be
        defensibly scored from the four sources we treat as authoritative.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-ink-900">2. Indicator selection</h2>
      <p className="text-sm text-ink-700">
        Each sector is fed by ≥2 indicators. Every indicator carries an
        explicit source (World Bank, ITU, BPS Indonesia, UN EGDI, NRI, GSMA MCI,
        UNESCO) and a source-side identifier. The full catalog lives in
        <code> lib/scoring/sectors.ts</code>.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-ink-900">3. Normalization to 0–100</h2>
      <ul className="text-sm text-ink-700 list-disc pl-6 space-y-1">
        <li>
          <strong>Bounded percentages</strong> (e.g. % of population using the
          internet) are passed through unchanged and clamped to [0,100].
        </li>
        <li>
          <strong>0–1 composite indices</strong> (e.g. EGDI) are multiplied by 100.
        </li>
        <li>
          <strong>Per-100 / per-1M counts</strong> are min-max scaled against an
          ASEAN-6 leader anchor (Singapore-equivalent), defined in
          <code> lib/scoring/anchors.ts</code>. Values above the anchor clamp to 100.
        </li>
        <li>
          <strong>Skewed counts</strong> (secure servers, international bandwidth
          per user, e-money volume) are first log10-transformed, then min-max
          scaled — preventing leaders from dwarfing the scale.
        </li>
      </ul>

      <h2 className="mt-8 text-lg font-semibold text-ink-900">4. Sector and national scores</h2>
      <p className="text-sm text-ink-700">
        A sector score is the equal-weighted mean of its available normalized
        indicators. Missing indicators are <em>excluded</em> rather than imputed,
        and reduce the sector&apos;s <em>coverage</em> figure. The national overall
        is the equal-weighted mean of the six sector scores.
      </p>

      <h2 className="mt-8 text-lg font-semibold text-ink-900">5. Confidence</h2>
      <p className="text-sm text-ink-700">
        Each sector carries a confidence label derived from indicator coverage
        and median data age:
      </p>
      <ul className="text-sm text-ink-700 list-disc pl-6 space-y-1">
        <li><strong>High</strong> — coverage ≥ 80% and median age ≤ 2 years.</li>
        <li><strong>Medium</strong> — coverage ≥ 50% and median age ≤ 4 years.</li>
        <li><strong>Low</strong> — anything else.</li>
      </ul>

      <h2 className="mt-8 text-lg font-semibold text-ink-900">6. Source provenance</h2>
      <p className="text-sm text-ink-700">
        Every indicator surfaces a provenance badge:
      </p>
      <ul className="text-sm text-ink-700 list-disc pl-6 space-y-1">
        <li><strong>LIVE</strong> — fetched from the source API at the latest refresh.</li>
        <li><strong>SEED</strong> — bundled fallback transcribed from the source&apos;s published report.</li>
        <li><strong>STALE</strong> — carried forward from a previous successful live fetch.</li>
        <li><strong>N/A</strong> — no value available from any source.</li>
      </ul>

      <p className="mt-8 text-sm text-ink-600">
        See <Link href="/sources" className="text-accent">Sources</Link> for the full source list and
        last-refresh timestamps. The catalog and scoring logic are open for review:
        <code> lib/scoring/</code>.
      </p>
    </article>
  );
}
