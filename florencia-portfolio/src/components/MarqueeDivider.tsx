import Marquee from "@/components/Marquee";

export default function MarqueeDivider({
  text,
}: {
  text: string;
}) {
  return (
    <div className="relative py-2">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="relative">
        <Marquee text={text} />
      </div>
    </div>
  );
}
