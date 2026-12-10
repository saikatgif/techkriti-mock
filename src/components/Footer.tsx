import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05060b]/90">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="font-mono tracking-[0.2em] text-slate-200 uppercase">
            Techkriti // 2026
          </span>
          <span className="text-slate-600">|</span>
          <span>Annual Technical &amp; Innovation Festival</span>
        </div>

        <div className="flex items-center gap-5 font-mono">
          <Link href="/" className="transition hover:text-cyan-300">
            /home
          </Link>
          <Link href="/workshops" className="transition hover:text-cyan-300">
            /workshops
          </Link>
        </div>
      </div>
    </footer>
  );
}
