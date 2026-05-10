"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

function HeroSticker({
  label,
  tone,
  className,
}: {
  label: string;
  tone: "a" | "b" | "c" | "lime";
  className: string;
}) {
  const map: Record<string, string> = {
    a: "bg-[rgba(140,125,255,0.16)] border-[rgba(140,125,255,0.28)]",
    b: "bg-[rgba(80,220,255,0.12)] border-[rgba(80,220,255,0.26)]",
    c: "bg-[rgba(255,122,166,0.12)] border-[rgba(255,122,166,0.26)]",
    lime: "bg-[rgba(140,255,200,0.1)] border-[rgba(140,255,200,0.22)]",
  };

  return (
    <div
      className={`${className} pointer-events-none inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs text-[rgb(var(--fg))] backdrop-blur-xl ${map[tone]}`}
      aria-hidden="true"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
      <span className="tracking-[0.22em]">{label}</span>
    </div>
  );
}

export default function HeroSection() {
  const reduced = usePrefersReducedMotion();
  const heroRef = useRef<HTMLDivElement | null>(null);
  const layersRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduced) return;
    const hero = heroRef.current;
    const layers = layersRef.current;
    if (!hero || !layers) return;

    const ctx = gsap.context(() => {
      const targets = layers.querySelectorAll<HTMLElement>("[data-layer]");
      targets.forEach((t, i) => {
        gsap.to(t, {
          y: (i + 1) * -28,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });
    }, hero);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={heroRef}
      className="relative mx-auto max-w-6xl px-4 pb-10 pt-28 md:pb-16 md:pt-36"
      aria-label="Hero"
    >
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-xs tracking-[0.32em] text-[rgb(var(--muted))]"
          >
            FRONT-END DEVELOPER · WEB DESIGN · UX/UI
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="mt-4 font-[var(--font-display)] text-[clamp(46px,6vw,86px)] leading-[0.9]"
          >
            Florencia
            <span className="block text-[rgba(234,231,223,0.9)]">Sueiro</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="mt-6 max-w-xl text-base leading-7 text-[rgb(var(--muted))]"
          >
            Diseño interfaces con sensibilidad editorial y las desarrollo con
            obsesión por performance, accesibilidad y detalle.
          </motion.p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#proyectos"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-[rgba(140,125,255,0.16)] px-6 py-3 text-sm transition hover:bg-[rgba(140,125,255,0.24)] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accentA))]"
            >
              Ver proyectos
              <ArrowDownRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <MagneticButton
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accentA))]"
              onClick={() => {
                const el = document.getElementById("contacto");
                el?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
              }}
            >
              Contactar
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {[
              "React + JavaScript",
              "UX/UI + Editorial Layout",
              "SEO + A11y",
              "Motion + Microinteracciones",
            ].map((t) => (
              <div
                key={t}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[rgb(var(--fg))] backdrop-blur-xl"
              >
                <span className="text-[rgb(var(--muted))]">✦</span> {t}
              </div>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div ref={layersRef} className="relative">
            <div
              data-layer
              className="absolute -left-4 -top-6 hidden h-40 w-40 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl md:block"
              style={{
                background:
                  "radial-gradient(circle at 30% 30%, rgba(80,220,255,0.22), transparent 60%), radial-gradient(circle at 70% 70%, rgba(255,122,166,0.18), transparent 60%)",
              }}
            />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[rgba(18,20,28,0.65)] p-3 backdrop-blur-xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.1rem]">
                <div
                  className="absolute inset-0"
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(900px 620px at 18% 22%, rgba(140,125,255,0.22), transparent 60%), radial-gradient(900px 520px at 78% 14%, rgba(80,220,255,0.18), transparent 58%), radial-gradient(900px 620px at 62% 92%, rgba(255,122,166,0.16), transparent 60%), linear-gradient(180deg, rgba(247,245,240,0.06), rgba(11,13,18,0.02))",
                  }}
                />
                <div className="absolute inset-0 opacity-[0.20]" aria-hidden="true">
                  <div className="bg-grid absolute inset-0" />
                </div>
                <div
                  className="absolute inset-0"
                  aria-hidden="true"
                  style={{
                    background:
                      "radial-gradient(700px 420px at 70% 15%, rgba(255,255,255,0.38), transparent 55%), radial-gradient(860px 520px at 15% 82%, rgba(255,255,255,0.18), transparent 60%)",
                    mixBlendMode: "overlay",
                    opacity: 0.55,
                  }}
                />
                <div className="absolute inset-0" aria-hidden="true">
                  <div className="absolute -left-8 top-10 h-14 w-44 rotate-[-9deg] rounded-[18px] bg-[rgba(255,64,78,0.86)] opacity-90" />
                  <div className="absolute left-6 top-[3.25rem] h-2 w-52 rotate-[-9deg] bg-white/10 blur-[1px]" />
                  <div className="absolute -right-10 bottom-10 h-10 w-36 rotate-[12deg] rounded-[18px] bg-[rgba(140,125,255,0.24)] opacity-80" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-tr from-[rgba(11,13,18,0.62)] via-transparent to-[rgba(140,125,255,0.14)]" />
              </div>
            </div>

            <HeroSticker
              label="CREATIVE CODING"
              tone="b"
              className="absolute -right-2 top-8 rotate-6"
            />
            <HeroSticker
              label="UX/UI"
              tone="a"
              className="absolute -left-2 bottom-16 -rotate-6"
            />
            <HeroSticker
              label="SEO"
              tone="lime"
              className="absolute right-8 -bottom-2 rotate-2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
