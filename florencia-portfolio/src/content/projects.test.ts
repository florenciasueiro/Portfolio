import { describe, expect, it } from "vitest";
import { getProjectBySlug, projects } from "./projects";

describe("projects", () => {
  it("tiene slugs únicos", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("getProjectBySlug devuelve undefined si no existe", () => {
    expect(getProjectBySlug("no-existe")).toBeUndefined();
  });

  it("getProjectBySlug devuelve proyecto si existe", () => {
    const p = projects[0];
    expect(getProjectBySlug(p.slug)?.title).toBe(p.title);
  });
});
