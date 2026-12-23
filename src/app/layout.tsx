import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { dictionaries } from "@/data/i18n";
import { site } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

// Set by the GitHub Pages workflow from the repository owner, so social
// preview URLs point at https://<username>.github.io without hardcoding it.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: dictionaries.en.meta.title,
    template: "%s — Lynda Martyn",
  },
  description: dictionaries.en.meta.description,
  keywords: [
    "Product Project Manager",
    "Gerente de Projetos de Produto",
    "Automation",
    "AI",
    "Legal Operations",
    "Project Management",
    "Agile",
    "SaaS",
    "Remote",
  ],
  authors: [{ name: site.fullName }],
  creator: site.fullName,
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  jobTitle: "Product Project Manager",
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  sameAs: [site.links.linkedin],
  knowsAbout: [
    "Product Project Management",
    "Workflow Automation",
    "AI Tools",
    "Legal Operations",
    "Agile Delivery",
    "SaaS Implementation",
    "CRM Automation",
    "LGPD Compliance",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        {/* Reveal animations must never gate content when JS is unavailable. */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
