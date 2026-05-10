import type { Metadata } from "next";
import HomePage from "@/screens/HomePage";
import { personJsonLd } from "@/utils/seo";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Front-End Developer y Web Designer: React, JavaScript, UX/UI, performance, accesibilidad y SEO.",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />
      <HomePage />
    </>
  );
}
