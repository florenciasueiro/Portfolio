import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[70vh] items-center justify-center px-6">
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="relative w-full max-w-xl rounded-3xl border border-white/10 bg-[rgba(18,20,28,0.65)] p-8 backdrop-blur-xl">
        <p className="text-xs tracking-[0.28em] text-[rgb(var(--muted))]">
          ERROR 404
        </p>
        <h1 className="mt-3 font-[var(--font-display)] text-3xl leading-tight">
          Esta página no existe
        </h1>
        <p className="mt-3 text-base leading-7 text-[rgb(var(--muted))]">
          Volvé al inicio para seguir explorando el portfolio.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-[rgb(var(--fg))] transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accentA))]"
        >
          <ArrowLeft className="h-4 w-4" />
          Ir al inicio
        </Link>
      </div>
    </main>
  );
}
