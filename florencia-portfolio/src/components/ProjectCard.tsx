import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { imageUrl } from "@/utils/imageUrl";

export default function ProjectCard({ project }: { project: Project }) {
  const img = project.images[0];
  const src = img ? imageUrl(img.prompt, img.size) : "";

  return (
    <Link
      href={`/proyectos/${project.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accentA))]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        {src ? (
          <Image
            src={src}
            alt={img.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover opacity-90 transition duration-700 group-hover:scale-[1.04]"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(11,13,18,0.85)] via-[rgba(11,13,18,0.25)] to-transparent" />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.26em] text-[rgb(var(--muted))]">
              {project.year} · {project.role}
            </p>
            <h3 className="mt-2 font-[var(--font-display)] text-xl leading-snug">
              {project.title}
            </h3>
          </div>
          <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition group-hover:bg-white/10">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>

        <p className="text-sm leading-7 text-[rgb(var(--muted))]">
          {project.summary}
        </p>

        <div className="mt-auto flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[rgb(var(--fg))]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
