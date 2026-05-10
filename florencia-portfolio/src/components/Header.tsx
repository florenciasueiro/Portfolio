"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";

const sections = [
  { id: "sobre", label: "Sobre mí" },
  { id: "experiencia", label: "Experiencia" },
  { id: "proyectos", label: "Proyectos" },
  { id: "skills", label: "Skills" },
  { id: "educacion", label: "Educación" },
  { id: "contacto", label: "Contacto" },
];

export default function Header() {
  const [active, setActive] = useState<string>("hero");

  const ids = useMemo(() => sections.map((s) => s.id), []);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);

    if (!elements.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];

        if (best?.target?.id) setActive(best.target.id);
      },
      { root: null, threshold: [0.15, 0.25, 0.35, 0.5], rootMargin: "-15% 0px -55% 0px" }
    );

    elements.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);

  return (
    <header className="fixed left-0 right-0 top-0 z-[90]">
      <div className="mx-auto max-w-6xl px-4 pt-4">
        <div className="flex items-center justify-between gap-3 rounded-full border border-[rgba(22,24,29,0.08)] bg-[rgba(247,245,240,0.72)] px-3 py-2 shadow-[0_16px_40px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <Link
            href="/#contenido"
            className="group inline-flex items-center gap-3 rounded-full px-2 py-1.5"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[rgba(22,24,29,0.06)] ring-1 ring-[rgba(22,24,29,0.06)]">
              <span className="h-2.5 w-2.5 rounded-full bg-[rgba(146,56,67,0.92)] shadow-[0_0_0_5px_rgba(146,56,67,0.08)]" />
            </span>
            <span className="leading-none">
              <span className="block text-[10px] tracking-[0.26em] text-[rgba(22,24,29,0.42)]">
                FLORENCIA
              </span>
              <span className="block font-[var(--font-display)] text-sm text-[rgb(22,24,29)]">
                Sueiro
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1.5 lg:flex" aria-label="Secciones">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[13px] text-[rgba(22,24,29,0.54)] transition hover:bg-[rgba(22,24,29,0.05)] hover:text-[rgb(22,24,29)] focus:outline-none focus:ring-2 focus:ring-[rgba(134,119,255,0.35)]",
                  active === s.id && "bg-[rgba(22,24,29,0.06)] text-[rgb(22,24,29)]"
                )}
              >
                {s.label}
              </a>
            ))}
          </nav>

          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-full bg-[rgb(22,24,29)] px-4 py-2.5 text-xs font-medium text-[rgb(245,241,234)] shadow-[0_12px_30px_rgba(22,24,29,0.18)] transition hover:bg-[rgb(34,37,43)] focus:outline-none focus:ring-2 focus:ring-[rgba(134,119,255,0.35)]"
          >
            Contacto
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
