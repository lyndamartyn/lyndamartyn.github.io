import type { Locale } from "./i18n";

export const site = {
  name: "Lynda Martyn",
  fullName: "Lynda Martyn",
  email: "lyndamartyn.pro@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/lynda-martyn/",
  },
} as const;

export interface ImpactMetric {
  /** Numeric value used by the count-up animation. */
  value: number;
  /** Suffix rendered after the number, e.g. "+". */
  suffix: string;
  label: string;
  context: string;
}

/**
 * Highlights taken directly from Lynda's CV. The automation figure is the
 * conservative total stated in the CV (45+), without a per-tool breakdown.
 */
export const impactMetrics: Record<Locale, ImpactMetric[]> = {
  en: [
    {
      value: 45,
      suffix: "+",
      label: "Automations deployed",
      context: "Across CRM and helpdesk at Suassuna Global",
    },
    {
      value: 2,
      suffix: "",
      label: "Paralegal teams mentored",
      context: "Trained through to promotion at Suassuna Global",
    },
    {
      value: 3,
      suffix: "",
      label: "Countries",
      context: "Operations in Brazil, the United States, and the United Kingdom",
    },
    {
      value: 100,
      suffix: "%",
      label: "Procedural compliance",
      context: "High-volume immigration portfolio at the Law Offices of Clarissa M. Kalil",
    },
  ],
  pt: [
    {
      value: 45,
      suffix: "+",
      label: "Automações implantadas",
      context: "Entre CRM e helpdesk na Suassuna Global",
    },
    {
      value: 2,
      suffix: "",
      label: "Times de paralegals mentorados",
      context: "Treinados até a promoção na Suassuna Global",
    },
    {
      value: 3,
      suffix: "",
      label: "Países",
      context: "Operações no Brasil, nos Estados Unidos e no Reino Unido",
    },
    {
      value: 100,
      suffix: "%",
      label: "Conformidade processual",
      context: "Portfólio de imigração de alto volume no Law Offices of Clarissa M. Kalil",
    },
  ],
};
