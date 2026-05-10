import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[rgba(18,20,28,0.55)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <p className="text-xs tracking-[0.22em] text-[rgb(var(--muted))]">
          {new Date().getFullYear()} © {site.name}
        </p>
        <div className="flex flex-wrap gap-3 text-sm">
          <a
            href="#proyectos"
            className="text-[rgb(var(--muted))] transition hover:text-[rgb(var(--fg))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accentA))]"
          >
            Proyectos
          </a>
          <a
            href="#contacto"
            className="text-[rgb(var(--muted))] transition hover:text-[rgb(var(--fg))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accentA))]"
          >
            Contacto
          </a>
          <a
            href="#contenido"
            className="text-[rgb(var(--muted))] transition hover:text-[rgb(var(--fg))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accentA))]"
          >
            Volver arriba
          </a>
        </div>
      </div>
    </footer>
  );
}
