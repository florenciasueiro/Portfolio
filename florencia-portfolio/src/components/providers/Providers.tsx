"use client";

import type { ReactNode } from "react";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import CursorAura from "@/components/CursorAura";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      {children}
      <div className="noise-overlay" />
      <CursorAura />
    </SmoothScrollProvider>
  );
}
