import type { Metadata } from "next";
import { dictionaries } from "@/data/i18n";

export const metadata: Metadata = {
  title: dictionaries.en.meta.title,
  description: dictionaries.en.meta.description,
  alternates: {
    canonical: "/en/",
    languages: {
      en: "/en/",
      "pt-BR": "/pt/",
      "x-default": "/en/",
    },
  },
};

/**
 * Root entry: send visitors to their language — Portuguese browsers to
 * /pt/, everyone else to /en/ (the default for international recruiters).
 * Plain links remain as the no-JS fallback.
 */
const redirectScript = `(function(){var l=(navigator.language||"en").toLowerCase();window.location.replace(l.indexOf("pt")===0?"/pt/":"/en/");})();`;

export default function RootPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-5 text-center">
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <p className="font-mono text-xs tracking-[0.25em] text-muted uppercase">
        Lynda Martyn — Product Project Manager
      </p>
      <h1 className="mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        Turning complex operations into products that flow.
      </h1>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <a
          href="/en/"
          hrefLang="en"
          className="inline-flex items-center rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-canvas transition-transform duration-200 hover:-translate-y-0.5"
        >
          English
        </a>
        <a
          href="/pt/"
          hrefLang="pt-BR"
          className="inline-flex items-center rounded-full border border-ink/25 px-6 py-3.5 text-sm font-medium transition-colors hover:border-ink"
        >
          Português
        </a>
      </div>
    </main>
  );
}
