import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export default function Section({
  id,
  eyebrow,
  title,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative mx-auto w-full max-w-6xl px-4 py-20 md:py-28",
        className
      )}
      aria-labelledby={`${id}-title`}
    >
      <div className="grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <p className="text-xs tracking-[0.28em] text-[rgb(var(--muted))]">
            {eyebrow}
          </p>
          <h2
            id={`${id}-title`}
            className="mt-3 font-[var(--font-display)] text-3xl leading-tight md:text-4xl"
          >
            {title}
          </h2>
        </div>
        <div className="md:col-span-8">{children}</div>
      </div>
    </section>
  );
}
