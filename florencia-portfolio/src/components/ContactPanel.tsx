"use client";

import { useMemo, useState } from "react";
import { Copy, Mail, Check } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";
import { site } from "@/content/site";

export default function ContactPanel() {
  const [copied, setCopied] = useState(false);
  const email = site.email;
  const mailto = useMemo(() => `mailto:${email}`, [email]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <p className="text-xs tracking-[0.28em] text-[rgb(var(--muted))]">
          EMAIL
        </p>
        <p className="mt-3 font-[var(--font-display)] text-2xl leading-tight">
          {email}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <MagneticButton
            onClick={onCopy}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accentA))]"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copiado" : "Copiar"}
          </MagneticButton>
          <a
            href={mailto}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[rgba(140,125,255,0.14)] px-5 py-3 text-sm transition hover:bg-[rgba(140,125,255,0.22)] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accentA))]"
          >
            <Mail className="h-4 w-4" />
            Abrir correo
          </a>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <p className="text-xs tracking-[0.28em] text-[rgb(var(--muted))]">
          LINKS
        </p>
        <p className="mt-3 text-sm leading-7 text-[rgb(var(--muted))]">
          Sumá tus enlaces reales cuando quieras (GitHub / LinkedIn). La UI ya está lista.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href || "#"}
              aria-disabled={!s.href}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[rgb(var(--fg))] transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accentA))] aria-disabled:pointer-events-none aria-disabled:opacity-50"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
