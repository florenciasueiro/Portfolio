import { site } from "@/content/site";

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    description: site.description,
    knowsAbout: site.skillsFlat,
    url: site.url,
    sameAs: site.socials
      .filter((s) => !!s.href)
      .map((s) => s.href)
      .filter((href): href is string => typeof href === "string"),
  };
}
