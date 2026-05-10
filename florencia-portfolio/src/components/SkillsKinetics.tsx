"use client";

import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

function chipTone(i: number) {
  const tones = [
    "border-white/10 bg-white/5",
    "border-[rgba(140,125,255,0.25)] bg-[rgba(140,125,255,0.08)]",
    "border-[rgba(80,220,255,0.22)] bg-[rgba(80,220,255,0.07)]",
    "border-[rgba(255,122,166,0.22)] bg-[rgba(255,122,166,0.07)]",
    "border-[rgba(140,255,200,0.22)] bg-[rgba(140,255,200,0.06)]",
  ];
  return tones[i % tones.length];
}

export default function SkillsKinetics({
  groups,
}: {
  groups: Array<{ label: string; items: string[] }>;
}) {
  return (
    <div className="space-y-6">
      {groups.map((g, gi) => (
        <div
          key={g.label}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-sm tracking-[0.2em] text-[rgb(var(--muted))]">
              {g.label.toUpperCase()}
            </h3>
            <span className="text-xs text-[rgb(var(--muted))]">
              {g.items.length} skills
            </span>
          </div>

          <div className="relative mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[rgba(11,13,18,0.35)] p-4">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
            <div className="relative flex flex-wrap gap-2">
              {g.items.map((s, si) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: si * 0.03 + gi * 0.06 }}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm text-[rgb(var(--fg))]",
                    "backdrop-blur-xl",
                    chipTone(si)
                  )}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                  {s}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
