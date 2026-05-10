import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers/Providers";
import { site } from "@/content/site";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Florencia Sueiro — Front-End Developer & Web Designer",
    template: "%s — Florencia Sueiro",
  },
  description:
    "Portfolio editorial/tech de Florencia Sueiro: React, JavaScript, UX/UI, accesibilidad, SEO y experiencias digitales modernas.",
  applicationName: "Florencia Sueiro — Portfolio",
  metadataBase: new URL(site.url),
  openGraph: {
    title: "Florencia Sueiro — Front-End Developer & Web Designer",
    description:
      "Interfaces modernas, performance, accesibilidad y estética editorial/tech.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-[rgb(var(--fg))]">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[rgb(var(--panel))] focus:px-4 focus:py-2 focus:text-sm focus:text-[rgb(var(--fg))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accentA))]"
        >
          Saltar al contenido
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
