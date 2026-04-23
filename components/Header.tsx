import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-ink-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-ink-900">
          Indonesia Digital Maturity
        </Link>
        <nav className="flex items-center gap-6 text-sm text-ink-600">
          <Link href="/" className="hover:text-ink-900">Overview</Link>
          <Link href="/methodology" className="hover:text-ink-900">Methodology</Link>
          <Link href="/sources" className="hover:text-ink-900">Sources</Link>
        </nav>
      </div>
    </header>
  );
}
