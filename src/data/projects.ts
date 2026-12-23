import type { Locale } from "./i18n";

export interface Project {
  title: string;
  category: string;
  description: string;
  details: string[];
  technologies: string[];
  featured: boolean;
  /** Which iconography panel to render — no invented screenshots. */
  visual: "automation" | "ai-review" | "saas-qa" | "case-ops";
  /** Mono caption rendered inside the iconography panel. */
  visualLabel: string;
}

export const projects: Record<Locale, Project[]> = {
  en: [
    {
      title: "Automation system — Suassuna Global",
      category: "Automation · CRM & Helpdesk",
      description:
        "An automation layer across the firm's CRM and helpdesk that removed operational friction from immigration casework and accelerated delivery for paralegals, caseworkers, and solicitors.",
      details: [
        "45+ advanced automations deployed across Pipedrive (lead progression) and Freshdesk (helpdesk and client scheduling).",
        "Booking policies continuously refined against internal capacity, so client expectations and team load stayed aligned.",
        "KPI and SLA tracking on resolution speed and deadline compliance, feeding leadership decisions with data.",
      ],
      technologies: ["Pipedrive", "Freshdesk", "ClickUp", "Connecteam", "Google Drive"],
      featured: true,
      visual: "automation",
      visualLabel: "CRM · HELPDESK · 45+ AUTOMATIONS",
    },
    {
      title: "AI case-review tool — Park Evaluations",
      category: "Automation & AI · Project Management",
      description:
        "Implementation and testing of AI tooling for project management in PERM advertising operations, including an internal Claude-based review artifact designed to automate case reviews.",
      details: [
        "Functionality testing against real operational requirements, with issues identified and structured feedback returned to the builders.",
        "QA discipline carried over from the advertising lifecycle: reduce document rejections, protect procedural compliance.",
        "Vendor and client coordination kept the human process aligned while the AI layer was introduced.",
      ],
      technologies: ["Claude", "AI tool testing", "QA protocols", "PERM operations"],
      featured: true,
      visual: "ai-review",
      visualLabel: "AI REVIEW · QA · PERM",
    },
    {
      title: "SaaS screening QA & UAT — Emptor",
      category: "Product · Background-Check SaaS",
      description:
        "The bridge between a Latin America background-check platform and the operations team running it: product requirements, acceptance testing, and quality control over automated risk decisions.",
      details: [
        "Translated operational needs into product requirements and documented improvement requests for developers.",
        "UAT on new internal and front-end features — bugs identified, reported, and validated before release.",
        "Manual override of false positives in automated outcomes, under LGPD and global privacy frameworks.",
      ],
      technologies: ["UAT", "Product requirements", "QA", "LGPD"],
      featured: true,
      visual: "saas-qa",
      visualLabel: "SAAS · UAT · RISK QA",
    },
    {
      title: "Immigration case operations — Kalil",
      category: "Legal Operations · Case Management",
      description:
        "High-volume U.S. immigration portfolio — asylum and visa packages — run at 100% procedural compliance through federal portals and a disciplined case-management system.",
      details: [
        "Supplemental packages and testimonies built with data storytelling to meet asylum's 'well-founded fear' standard.",
        "Client eligibility interviews via Dialpad; portfolio managed in MyCase with Trello for agile tracking.",
        "Filings across USCIS (ELIS), EOIR (ECAS), CEAC, and DOS portals, managed to avoid summary denials.",
      ],
      technologies: ["MyCase", "Trello", "Dialpad", "Federal portals"],
      featured: true,
      visual: "case-ops",
      visualLabel: "CASE OPS · 100% COMPLIANCE",
    },
  ],
  pt: [
    {
      title: "Sistema de automação — Suassuna Global",
      category: "Automação · CRM e Helpdesk",
      description:
        "Uma camada de automação entre o CRM e o helpdesk do escritório que removeu o atrito operacional dos casos de imigração e acelerou a entrega de paralegals, caseworkers e solicitors.",
      details: [
        "Mais de 45 automações avançadas implantadas entre Pipedrive (progressão de leads) e Freshdesk (helpdesk e agendamento de clientes).",
        "Políticas de reserva refinadas continuamente conforme a capacidade interna, mantendo expectativas dos clientes e carga do time alinhadas.",
        "Acompanhamento de KPIs e SLAs de velocidade de resolução e cumprimento de prazos, alimentando decisões da liderança com dados.",
      ],
      technologies: ["Pipedrive", "Freshdesk", "ClickUp", "Connecteam", "Google Drive"],
      featured: true,
      visual: "automation",
      visualLabel: "CRM · HELPDESK · 45+ AUTOMAÇÕES",
    },
    {
      title: "Ferramenta de revisão de casos com IA — Park Evaluations",
      category: "Automação e IA · Gestão de Projetos",
      description:
        "Implementação e testes de ferramentas de IA para gestão de projetos nas operações de publicidade PERM, incluindo um artefato interno de revisão baseado em Claude, desenhado para automatizar a revisão de casos.",
      details: [
        "Testes de funcionalidade frente a requisitos operacionais reais, com problemas identificados e feedback estruturado devolvido a quem constrói.",
        "A disciplina de QA do ciclo de publicidade levada para a ferramenta: reduzir rejeições de documentos e proteger a conformidade processual.",
        "Coordenação de fornecedores e clientes mantendo o processo humano alinhado enquanto a camada de IA era introduzida.",
      ],
      technologies: ["Claude", "Testes de ferramentas de IA", "Protocolos de QA", "Operações PERM"],
      featured: true,
      visual: "ai-review",
      visualLabel: "REVISÃO COM IA · QA · PERM",
    },
    {
      title: "QA e UAT de SaaS de verificação — Emptor",
      category: "Produto · SaaS de Background Check",
      description:
        "A ponte entre uma plataforma de verificação de antecedentes da América Latina e o time de operações que a operava: requisitos de produto, testes de aceitação e controle de qualidade sobre decisões automatizadas de risco.",
      details: [
        "Tradução de necessidades operacionais em requisitos de produto e documentação de pedidos de melhoria para desenvolvedores.",
        "UAT em novas funcionalidades internas e de front-end — bugs identificados, reportados e validados antes do lançamento.",
        "Correção manual de falsos positivos em resultados automatizados, sob a LGPD e estruturas globais de privacidade.",
      ],
      technologies: ["UAT", "Requisitos de produto", "QA", "LGPD"],
      featured: true,
      visual: "saas-qa",
      visualLabel: "SAAS · UAT · QA DE RISCO",
    },
    {
      title: "Operação de casos de imigração — Kalil",
      category: "Operações Jurídicas · Gestão de Casos",
      description:
        "Portfólio de imigração dos EUA em alto volume — pacotes de asilo e vistos — conduzido com 100% de conformidade processual por portais federais e um sistema disciplinado de gestão de casos.",
      details: [
        "Pacotes suplementares e depoimentos construídos com storytelling com dados para atender ao padrão de 'medo bem fundamentado' do asilo.",
        "Entrevistas de elegibilidade com clientes via Dialpad; portfólio gerenciado no MyCase, com Trello para acompanhamento ágil.",
        "Protocolos nos portais USCIS (ELIS), EOIR (ECAS), CEAC e DOS, gerenciados para evitar indeferimentos sumários.",
      ],
      technologies: ["MyCase", "Trello", "Dialpad", "Portais federais"],
      featured: true,
      visual: "case-ops",
      visualLabel: "OPERAÇÃO DE CASOS · 100% CONFORMIDADE",
    },
  ],
};
