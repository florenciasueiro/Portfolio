import Link from "next/link";

export default function HomePageStub() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="font-[var(--font-display)] text-3xl">HomePage</h1>
      <p className="mt-3 text-sm text-[rgb(var(--muted))]">
        Esta ruta existe por compatibilidad del directorio `src/pages`. El
        portfolio real vive en `/`.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accentA))]"
      >
        Ir al inicio
      </Link>
    </main>
  );
}
