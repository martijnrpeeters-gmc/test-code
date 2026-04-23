export function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-6 text-xs text-ink-500 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <span>
          Public read-only dashboard. Scores are derived from public sources;
          methodology is documented and auditable.
        </span>
        <span>v0.1 · open source</span>
      </div>
    </footer>
  );
}
