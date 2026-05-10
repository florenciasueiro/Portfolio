import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { imageUrl } from "@/utils/imageUrl";
import MarqueeDivider from "@/components/MarqueeDivider";
import Footer from "@/components/Footer";

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <div className="relative min-h-screen">
      <div className="absolute inset-0 bg-grid opacity-65" />
      <div
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(900px 520px at 20% 10%, rgba(140,125,255,0.18), transparent 60%), radial-gradient(700px 520px at 72% 18%, rgba(80,220,255,0.14), transparent 60%), radial-gradient(620px 520px at 55% 78%, rgba(255,122,166,0.12), transparent 62%)",
        }}
      />

      <main className="relative mx-auto max-w-6xl px-4 pb-20 pt-28 md:pt-36">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#proyectos"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accentA))]"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </Link>

          <p className="text-xs tracking-[0.26em] text-[rgb(var(--muted))]">
            {project.year} · {project.role}
          </p>
        </div>

        <header className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="font-[var(--font-display)] text-4xl leading-tight md:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[rgb(var(--muted))]">
              {project.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[rgb(var(--fg))]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <p className="text-xs tracking-[0.28em] text-[rgb(var(--muted))]">
                IMPACTO
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-7 text-[rgb(var(--muted))]">
                {project.impact.map((i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/35" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/#contacto"
                className="mt-5 inline-flex items-center gap-2 text-sm text-[rgb(var(--fg))] opacity-70 transition hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accentA))]"
              >
                Contactar para ver demo / repo
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </header>

        <MarqueeDivider text="CASE STUDY ✦ STORYTELLING ✦ VISUAL SYSTEM ✦" />

        <section className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="space-y-4">
              {project.sections.map((s) => (
                <div
                  key={s.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                >
                  <p className="text-xs tracking-[0.28em] text-[rgb(var(--muted))]">
                    {s.title.toUpperCase()}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-[rgb(var(--muted))]">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <p className="text-xs tracking-[0.28em] text-[rgb(var(--muted))]">
                GALERÍA
              </p>
              <div className="mt-4 space-y-4">
                {project.images.map((img) => (
                  <div
                    key={img.alt}
                    className="relative overflow-hidden rounded-2xl border border-white/10 bg-[rgba(11,13,18,0.45)]"
                  >
                    <div
                      className={
                        img.size === "square"
                          ? "aspect-square"
                          : img.size === "portrait_4_3"
                          ? "aspect-[4/5]"
                          : "aspect-[16/10]"
                      }
                    >
                      <Image
                        src={imageUrl(img.prompt, img.size)}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-cover opacity-95"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[rgba(11,13,18,0.75)] via-transparent to-transparent" />
                    <p className="absolute bottom-3 left-3 right-3 text-xs text-[rgba(234,231,223,0.78)]">
                      {img.alt}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
