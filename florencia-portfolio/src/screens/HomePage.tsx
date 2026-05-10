"use client";

import type { CSSProperties } from "react";
import Section from "@/components/Section";
import Header from "@/components/Header";
import MarqueeDivider from "@/components/MarqueeDivider";
import ProjectCard from "@/components/ProjectCard";
import Timeline from "@/components/Timeline";
import SkillsKinetics from "@/components/SkillsKinetics";
import ContactPanel from "@/components/ContactPanel";
import Footer from "@/components/Footer";
import { experience, skillGroups } from "@/content/resume";
import { projects } from "@/content/projects";
import IntroTypographySection from "@/sections/IntroTypographySection";
import AboutSection from "@/sections/AboutSection";
import EducationSection from "@/sections/EducationSection";

const lightSectionTheme = {
  "--bg": "245 241 234",
  "--fg": "24 26 31",
  "--muted": "108 104 98",
} as CSSProperties;

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-transparent">
      <Header />

      <main id="contenido" className="relative">
        <IntroTypographySection />
        <div
          id="home-reveal"
          className="relative overflow-hidden bg-transparent text-[rgb(24,26,31)]"
          style={lightSectionTheme}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(900px 520px at 18% 8%, rgba(134,119,255,0.10), transparent 60%), radial-gradient(700px 520px at 78% 14%, rgba(80,220,255,0.06), transparent 60%), radial-gradient(620px 520px at 58% 76%, rgba(182,81,92,0.08), transparent 62%)",
            }}
          />

          <MarqueeDivider text="FRONT-END DEVELOPER ✦ WEB DESIGN ✦ UX/UI ✦ CREATIVE CODING ✦" />

          <AboutSection />

          <MarqueeDivider text="CREATIVE DEV ✦ DESIGN SYSTEMS ✦ INTERACTIVE EXPERIENCES ✦" />

          <Section id="experiencia" eyebrow="EXPERIENCIA" title="Timeline — impacto y craft">
            <Timeline items={experience} />
          </Section>

          <MarqueeDivider text="PIXELS ✦ MOTION ✦ UX/UI ✦ FRONT-END ✦" />

          <Section id="proyectos" eyebrow="PROYECTOS" title="Grid magazine — hover premium">
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </Section>

          <MarqueeDivider text="SYSTEMS ✦ COMPONENTS ✦ ACCESSIBILITY ✦ PERFORMANCE ✦" />

          <Section id="skills" eyebrow="SKILLS" title="Kinetic tags — sin barras clásicas">
            <SkillsKinetics groups={skillGroups} />
          </Section>

          <MarqueeDivider text="LEARNING ✦ EXPERIMENTATION ✦ EDITORIAL COMPOSITION ✦" />

          <EducationSection />

          <MarqueeDivider text="LET'S BUILD ✦ COLLAB ✦ DESIGN + CODE ✦" />

          <Section id="contacto" eyebrow="CONTACTO" title="Hablemos — diseño y front-end">
            <ContactPanel />
          </Section>

          <Footer />
        </div>
      </main>
    </div>
  );
}
