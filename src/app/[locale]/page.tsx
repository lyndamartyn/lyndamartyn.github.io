import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Expertise } from "@/components/sections/Expertise";
import { Hero } from "@/components/sections/Hero";
import { Impact } from "@/components/sections/Impact";
import { Projects } from "@/components/sections/Projects";
import { dictionaries, isLocale, ogLocale } from "@/data/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const { title, description } = dictionaries[locale].meta;
  const url = `/${locale}/`;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
        en: "/en/",
        "pt-BR": "/pt/",
        "x-default": "/en/",
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      url,
      siteName: "Lynda Martyn",
      title,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Lynda Martyn — Product Project Manager",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <Hero locale={locale} />
      <Impact locale={locale} />
      <About locale={locale} />
      <Experience locale={locale} />
      <Projects locale={locale} />
      <Expertise locale={locale} />
      <Education locale={locale} />
      <Contact locale={locale} />
    </>
  );
}
