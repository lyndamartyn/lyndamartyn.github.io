import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dictionaries, type Locale } from "@/data/i18n";

export function Education({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].education;

  return (
    <section id="education" className="border-t border-line">
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <SectionHeading index="06" eyebrow={copy.eyebrow} title={copy.title} />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {copy.intro}
          </p>
        </Reveal>

        <Reveal delay={0.16}>
          <dl className="mt-14 divide-y divide-line border-y border-line">
            {copy.items.map((item) => (
              <div
                key={item.title}
                className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-8"
              >
                <dt className="font-mono text-[0.68rem] tracking-[0.22em] text-muted uppercase sm:col-span-3">
                  {item.label}
                </dt>
                <dd className="sm:col-span-9">
                  <span className="text-lg font-medium tracking-tight sm:text-xl">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted sm:text-base">
                    {item.detail}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
