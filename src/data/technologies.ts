import type { Locale } from "./i18n";

export interface ExpertiseGroup {
  title: string;
  description: string;
  items: string[];
}

export const expertise: Record<Locale, ExpertiseGroup[]> = {
  en: [
    {
      title: "Product & Project Delivery",
      description:
        "Projects run from conception to delivery — milestones, dependencies, vendors, and clients kept aligned in regulated, deadline-driven environments.",
      items: [
        "Project lifecycle management",
        "Agile ceremonies & delivery",
        "Process mapping",
        "Product requirements & UAT",
        "Vendor coordination",
        "KPI & SLA tracking",
        "Client communications",
        "Onboarding & team training",
      ],
    },
    {
      title: "Automation & AI",
      description:
        "Workflow automation shipped into live operations, and AI tools implemented and tested against real operational requirements — not slideware.",
      items: [
        "CRM workflow automation",
        "Helpdesk & scheduling automation",
        "AI-assisted case review (Claude)",
        "AI tool implementation & testing",
        "SaaS implementation support",
        "QA protocols & false-positive review",
        "Spreadsheet-to-system automations",
      ],
    },
    {
      title: "Legal Operations & Compliance",
      description:
        "The background that makes the product work credible: immigration operations in the US and UK, privacy compliance, and court-grade procedural discipline.",
      items: [
        "Legal operations management",
        "U.S. immigration casework (PERM, asylum, visas)",
        "UK immigration operations",
        "LGPD & data privacy compliance",
        "Background-check risk assessment",
        "Contract drafting & review",
        "Federal filing portals (USCIS, EOIR, CEAC)",
      ],
    },
    {
      title: "Tools & Platforms",
      description: "The stack the work actually ran on, across CRM, helpdesk, case management, and collaboration.",
      items: [
        "Pipedrive",
        "Freshdesk",
        "ClickUp",
        "Connecteam",
        "MyCase",
        "Trello",
        "Dialpad",
        "Thomson Reuters LegalOne",
        "Claude",
        "Google Workspace / Drive",
        "Excel / Google Sheets",
      ],
    },
  ],
  pt: [
    {
      title: "Entrega de Produto e Projetos",
      description:
        "Projetos conduzidos da concepção à entrega — marcos, dependências, fornecedores e clientes alinhados em ambientes regulados e cheios de prazos.",
      items: [
        "Gestão do ciclo de vida de projetos",
        "Cerimônias e entrega ágeis",
        "Mapeamento de processos",
        "Requisitos de produto e UAT",
        "Coordenação de fornecedores",
        "Acompanhamento de KPIs e SLAs",
        "Comunicação com clientes",
        "Onboarding e treinamento de times",
      ],
    },
    {
      title: "Automação e IA",
      description:
        "Automação de fluxos entregue em operações reais e ferramentas de IA implementadas e testadas frente a requisitos operacionais de verdade — não é só discurso.",
      items: [
        "Automação de fluxos de CRM",
        "Automação de helpdesk e agendamento",
        "Revisão de casos assistida por IA (Claude)",
        "Implementação e testes de ferramentas de IA",
        "Apoio à implantação de SaaS",
        "Protocolos de QA e revisão de falsos positivos",
        "Automações entre planilhas e sistemas",
      ],
    },
    {
      title: "Operações Jurídicas e Compliance",
      description:
        "O histórico que dá credibilidade ao trabalho de produto: operações de imigração nos EUA e no Reino Unido, conformidade de privacidade e disciplina processual de tribunal.",
      items: [
        "Gestão de operações jurídicas",
        "Casos de imigração dos EUA (PERM, asilo, vistos)",
        "Operações de imigração do Reino Unido",
        "LGPD e conformidade de privacidade de dados",
        "Avaliação de risco em background checks",
        "Elaboração e revisão de contratos",
        "Portais federais de protocolo (USCIS, EOIR, CEAC)",
      ],
    },
    {
      title: "Ferramentas e Plataformas",
      description: "A stack em que o trabalho realmente rodou, entre CRM, helpdesk, gestão de casos e colaboração.",
      items: [
        "Pipedrive",
        "Freshdesk",
        "ClickUp",
        "Connecteam",
        "MyCase",
        "Trello",
        "Dialpad",
        "Thomson Reuters LegalOne",
        "Claude",
        "Google Workspace / Drive",
        "Excel / Google Sheets",
      ],
    },
  ],
};
