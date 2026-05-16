import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-sm font-bold text-white shadow-lg shadow-indigo-500/25">
            CS
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">CareerPath AI</p>
            <p className="text-xs text-slate-500">Powered by Gemini</p>
          </div>
        </Link>
      </div>
    </header>
  );
}
