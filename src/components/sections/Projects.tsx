import { Bot, Scale, ShieldCheck, Workflow } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dictionaries, type Locale } from "@/data/i18n";
import { projects, type Project } from "@/data/projects";

const visualIcons: Record<Project["visual"], typeof Workflow> = {
  automation: Workflow,
  "ai-review": Bot,
  "saas-qa": ShieldCheck,
  "case-ops": Scale,
};

/** Iconography panel — literal workflow symbols, no invented screenshots. */
function ProjectVisual({ project }: { project: Project }) {
  const Icon = visualIcons[project.visual];
  return (
    <div
      role="img"
      aria-label={project.title}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-panel-soft p-8 sm:p-10"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full text-ink/[0.05]"
      >
        <defs>
          <pattern id={`case-grid-${project.visual}`} width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M72 0H0v72" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#case-grid-${project.visual})`} />
      </svg>
      <div className="relative flex items-start justify-between gap-6">
        <span className="inline-flex size-20 items-center justify-center rounded-3xl border border-line bg-canvas/60 sm:size-24">
          <Icon className="size-10 sm:size-12" strokeWidth={1.25} aria-hidden="true" />
        </span>
        <span className="mt-2 inline-block size-2.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
      </div>
      <p className="relative font-mono text-xs leading-relaxed tracking-[0.22em] text-muted uppercase sm:text-sm">
        {project.visualLabel}
      </p>
    </div>
  );
}

export function Projects({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale].projects;

  return (
    <section id="projects" className="border-y border-line bg-panel">
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <SectionHeading index="04" eyebrow={copy.eyebrow} title={copy.title} />
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {copy.intro}
          </p>
        </Reveal>

        <div className="mt-16 space-y-20">
          {projects[locale].map((project, i) => (
            <article
              key={project.title}
              className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <Reveal className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="group overflow-hidden rounded-3xl border border-line shadow-[0_24px_60px_-32px_rgba(0,0,0,0.8)]">
                  <div className="aspect-[4/3] transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                    <ProjectVisual project={project} />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.12} className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <p className="font-mono text-xs tracking-[0.22em] text-muted uppercase">
                  {project.category}
                </p>
                <h3 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                  {project.title}
                </h3>
                <p className="mt-5 text-lg leading-relaxed text-muted">{project.description}</p>
                <ul className="mt-6 space-y-3">
                  {project.details.map((detail) => (
                    <li key={detail} className="flex gap-4 leading-relaxed">
                      <span aria-hidden="true" className="mt-[0.65rem] h-px w-6 shrink-0 bg-ink/40" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-7 font-mono text-xs leading-loose text-muted">
                  {project.technologies.join("  ·  ")}
                </p>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
