import Section from "@/components/Section";
import { education } from "@/content/resume";

export default function EducationSection() {
  return (
    <Section id="educacion" eyebrow="EDUCACIÓN" title="Formación — arte multimedial">
      <div className="space-y-4">
        {education.map((e) => (
          <div
            key={e.institution}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
          >
            <p className="text-xs tracking-[0.28em] text-[rgb(var(--muted))]">
              {e.range}
            </p>
            <h3 className="mt-2 font-[var(--font-display)] text-2xl">
              {e.institution}
            </h3>
            <p className="mt-2 text-sm leading-7 text-[rgb(var(--muted))]">
              {e.program}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
