"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

export default function Timeline({
  items,
}: {
  items: Array<{
    company: string;
    role: string;
    range: string;
    highlights: string[];
    tags: string[];
  }>;
}) {
  return (
    <div className="relative">
      <div className="absolute left-3 top-0 h-full w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent" />
      <div className="space-y-8">
        {items.map((it, idx) => (
          <motion.div
            key={`${it.company}-${it.range}`}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px -30% 0px" }}
            transition={{ duration: 0.6, delay: idx * 0.06 }}
            className="relative pl-10"
          >
            <div className="absolute left-0 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[rgba(18,20,28,0.75)] backdrop-blur">
              <div className="h-2 w-2 rounded-full bg-[rgb(var(--accentB))] shadow-[0_0_18px_rgba(80,220,255,0.5)]" />
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div>
                  <p className="text-xs tracking-[0.26em] text-[rgb(var(--muted))]">
                    {it.range}
                  </p>
                  <h3 className="mt-2 font-[var(--font-display)] text-xl">
                    {it.role}
                  </h3>
                  <p className="mt-1 text-sm text-[rgb(var(--muted))]">
                    {it.company}
                  </p>
                </div>
              </div>
              <ul className="mt-4 space-y-2 text-sm leading-7 text-[rgb(var(--fg))]">
                {it.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span className={cn("mt-2 h-1.5 w-1.5 rounded-full", "bg-white/40")} />
                    <span className="text-[rgb(var(--muted))]">{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                {it.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[rgb(var(--fg))]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
