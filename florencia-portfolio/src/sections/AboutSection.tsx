"use client";

import { motion } from "framer-motion";
import Section from "@/components/Section";
import { about, languages } from "@/content/resume";

export default function AboutSection() {
  return (
    <Section id="sobre" eyebrow="SOBRE MÍ" title="Diseño con intención. Código con precisión.">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <p className="font-[var(--font-display)] text-2xl leading-tight">
            {about.headline}
          </p>
          <p className="mt-4 text-sm leading-7 text-[rgb(var(--muted))]">
            Mi diferencial es el equilibrio: una estética viva y experimental,
            pero siempre funcional. Amo el layout editorial, las capas, el
            motion y los detalles que hacen que una interfaz se sienta premium.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {languages.map((l) => (
              <span
                key={l.label}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[rgb(var(--fg))]"
              >
                {l.label}: <span className="text-[rgb(var(--muted))]">{l.level}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {about.blocks.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px -30% 0px" }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
            >
              <p className="text-xs tracking-[0.28em] text-[rgb(var(--muted))]">
                {b.title.toUpperCase()}
              </p>
              <p className="mt-3 text-sm leading-7 text-[rgb(var(--muted))]">
                {b.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
