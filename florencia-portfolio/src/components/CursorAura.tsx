"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export default function CursorAura() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.transform = `translate3d(${e.clientX - 150}px, ${e.clientY - 150}px, 0)`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed left-0 top-0 z-40 h-[300px] w-[300px] rounded-full opacity-60 blur-3xl"
      style={{
        background:
          "radial-gradient(circle at 30% 30%, rgba(140,125,255,0.45), transparent 55%), radial-gradient(circle at 70% 70%, rgba(80,220,255,0.25), transparent 55%)",
        transform: "translate3d(-9999px,-9999px,0)",
      }}
      aria-hidden="true"
    />
  );
}
