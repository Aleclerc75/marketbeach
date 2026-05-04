import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex flex-col">
          <span className="text-xl font-semibold tracking-tight text-sky-700 group-hover:text-sky-600">
            BeachMarket
          </span>
          <span className="text-xs text-slate-500">by Control Beach</span>
        </Link>

        <nav className="flex items-center gap-2 text-sm font-medium sm:gap-6">
          <Link
            href="/"
            className="rounded-full px-4 py-2 text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
          >
            Explorar
          </Link>
          <Link
            href="/comparar"
            className="rounded-full px-4 py-2 text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
          >
            Comparar
          </Link>
          <Link
            href="/login"
            className="rounded-full bg-slate-900 px-4 py-2 text-white transition hover:bg-slate-800"
          >
            Login
          </Link>
        </nav>
      </div>
    </header>
  );
}
