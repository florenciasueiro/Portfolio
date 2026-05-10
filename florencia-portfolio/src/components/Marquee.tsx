import { cn } from "@/utils/cn";

export default function Marquee({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const repeated = Array.from({ length: 12 }).map((_, i) => (
    <span key={i} className="inline-flex items-center gap-4">
      <span className="opacity-80">{text}</span>
      <span className="text-[rgb(var(--accentB))]">✦</span>
    </span>
  ));

  return (
    <div
      className={cn(
        "marquee border-y border-white/10 bg-white/5 backdrop-blur-xl",
        className
      )}
      aria-hidden="true"
    >
      <div className="marquee__track">
        {repeated}
        {repeated}
      </div>
    </div>
  );
}
