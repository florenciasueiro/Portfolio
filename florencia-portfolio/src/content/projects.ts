export type Project = {
  slug: string;
  title: string;
  year: string;
  role: string;
  summary: string;
  stack: string[];
  impact: string[];
  sections: Array<{ title: string; body: string }>;
  images: Array<{ alt: string; prompt: string; size: "portrait_4_3" | "landscape_16_9" | "square" }>;
};

export const projects: Project[] = [
  {
    slug: "asset-real-estate-web",
    title: "Asset Real Estate — sitio & sistema visual",
    year: "2024",
    role: "Diseño + Front-End",
    summary:
      "Rediseño y desarrollo integral: interfaz clara, responsive, y optimizada para performance y SEO.",
    stack: ["React", "Material UI", "UX/UI", "SEO"],
    impact: [
      "Sistema de componentes consistente y escalable.",
      "Mejoras en performance percibida y carga inicial.",
      "Ajustes SEO técnico y estructura de navegación.",
    ],
    sections: [
      {
        title: "Contexto",
        body: "El sitio necesitaba una identidad más actual, mejor lectura del contenido y un comportamiento responsive más confiable.",
      },
      {
        title: "Solución",
        body: "Diseñé una base de UI modular y llevé la implementación en React, priorizando accesibilidad, jerarquía editorial y performance.",
      },
      {
        title: "Resultados",
        body: "La experiencia final quedó más clara, rápida y consistente, con un sistema visual listo para crecer.",
      },
    ],
    images: [
      {
        alt: "Composición editorial tech con tarjetas glass y tipografía grande",
        size: "landscape_16_9",
        prompt:
          "premium editorial tech web design mockup, dark elegant background, warm gray paper textures, translucent glass cards, subtle grid, layered typography, stickers minimal, soft lavender and electric blue accents, cinematic lighting, liquid glass UI, modern awwwards style, high detail, sharp, 3d depth, grain overlay",
      },
      {
        alt: "Detalle de card con blur, glow y microtextos editoriales",
        size: "portrait_4_3",
        prompt:
          "close-up UI card, glassmorphism, blur background, thin strokes, editorial microtypography, soft glow, noise grain, dark premium palette, lavender accent, modern tech art direction, cinematic, high detail",
      },
    ],
  },
  {
    slug: "seo-performance-ux",
    title: "Performance & SEO — optimización UX",
    year: "2024",
    role: "Front-End",
    summary:
      "Mejoras de rendimiento, accesibilidad y SEO técnico para interfaces modernas.",
    stack: ["React", "SEO", "Performance", "A11y"],
    impact: [
      "Reducción de jank y mayor fluidez en scroll.",
      "Mejoras de semántica, foco y navegación por teclado.",
      "Estructura de contenido más clara para buscadores.",
    ],
    sections: [
      {
        title: "Objetivo",
        body: "Hacer que la experiencia se sienta rápida, estable y accesible, sin perder estética.",
      },
      {
        title: "Implementación",
        body: "Auditoría de UI, jerarquía y patrones de interacción; ajustes de render, imágenes y navegación.",
      },
    ],
    images: [
      {
        alt: "Panel editorial con métricas, tipografía y overlays",
        size: "landscape_16_9",
        prompt:
          "editorial tech dashboard, dark background, kinetic typography, soft gradients, neon accent lines, subtle grid, glass overlay, data labels minimal, cinematic, awwwards inspired, premium, grain",
      },
    ],
  },
  {
    slug: "automation-scraping",
    title: "Automatización & scraping",
    year: "2023",
    role: "Front-End + automatización",
    summary:
      "Automatización de tareas y scraping para agilizar actualizaciones y procesos internos.",
    stack: ["Node.js", "JavaScript", "Automation"],
    impact: [
      "Menos trabajo manual repetitivo.",
      "Flujos más consistentes y trazables.",
    ],
    sections: [
      {
        title: "Enfoque",
        body: "Scripts y pipelines simples, robustos y mantenibles, con foco en confiabilidad.",
      },
    ],
    images: [
      {
        alt: "Visual abstracto tech con líneas y capas translúcidas",
        size: "square",
        prompt:
          "abstract tech collage, dark background, translucent layers, thin lines, code-like labels, subtle grid, neon cyan accents, soft blur, grain texture, premium",
      },
    ],
  },
  {
    slug: "editorial-motion-portfolio",
    title: "Editorial Motion — sistema de interacción",
    year: "2025",
    role: "Creative coding",
    summary:
      "Exploración de layout editorial y motion design aplicado a una experiencia web.",
    stack: ["React", "Framer Motion", "GSAP"],
    impact: [
      "Composición asimétrica con narrativa visual.",
      "Microinteracciones con respuesta al cursor.",
    ],
    sections: [
      {
        title: "Idea",
        body: "Combinar grillas editoriales, stickers y capas con una estética digital contemporánea y premium.",
      },
      {
        title: "Motion",
        body: "Reveals, parallax suave y tipografía animada, cuidando `prefers-reduced-motion`.",
      },
    ],
    images: [
      {
        alt: "Hero con tipografía grande, collage y luces",
        size: "landscape_16_9",
        prompt:
          "hero section web design, huge editorial typography, layered text, floating stickers, glass panels, soft lavender and burnt rose accents, motion blur feel, subtle grid background, cinematic lighting, awwwards premium, grain",
      },
    ],
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
