import type { Locale } from "./i18n";

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  featured?: boolean;
}

export const experience: Record<Locale, ExperienceEntry[]> = {
  en: [
    {
      company: "Park Evaluations",
      role: "Project Manager",
      period: "Mar 2026 — Dec 2026",
      location: "Bala-Cynwyd, PA, United States",
      summary:
        "U.S. immigration services firm providing foreign credential evaluations, expert opinion letters, PERM advertising, and certified translations. I managed the job advertising project lifecycle end to end, where a missed detail can invalidate a PERM recruitment campaign.",
      highlights: [
        "Managed the full job advertising lifecycle to keep every campaign aligned with international immigration regulations and the firm's legal services standards.",
        "Coordinated third-party vendors as the central point of contact for PERM case execution.",
        "Enforced rigorous QA protocols to reduce document rejection rates and maximize procedural compliance across international frameworks.",
        "Ran client communications — progress updates, document requests, and alignment on deadlines and procedural requirements.",
        "Supported implementation and testing of AI tools for project management, including an internal Claude-based review artifact designed to automate case reviews; ran functionality testing and structured feedback against operational requirements.",
      ],
      technologies: ["Project delivery", "PERM advertising", "Vendor coordination", "QA protocols", "Claude (AI review tooling)"],
      featured: true,
    },
    {
      company: "Emptor",
      role: "Legal Operations Analyst",
      period: "Jun 2026 — Aug 2026",
      location: "New York, United States",
      summary:
        "Identity validation and background-check SaaS covering Latin America, delivering checks from official sources through a dashboard, integrations, and API. I sat between operations and the product team, turning screening reality into product requirements.",
      highlights: [
        "Performed high-volume automated and manual analysis of public and judicial records for accurate risk assessments, including criminal background checks for large technology and on-demand platforms such as Uber and Cabify.",
        "Acted as liaison between operational teams and software developers, translating business needs into product requirements and documenting improvement requests.",
        "Participated in User Acceptance Testing (UAT) — identifying and reporting bugs and validating new functionalities against operational requirements.",
        "Ran strict QA on automated background-check outcomes, manually overriding false positives in sensitive database records.",
        "Ensured compliance with global and local data privacy frameworks, including Brazil's LGPD, while handling highly sensitive information.",
      ],
      technologies: ["SaaS product feedback", "UAT", "QA / false-positive review", "LGPD & privacy", "Risk assessment"],
      featured: true,
    },
    {
      company: "Suassuna Global",
      role: "Legal Operations Specialist",
      period: "Apr 2025 — Jan 2026",
      location: "London, United Kingdom",
      summary:
        "SRA-regulated UK immigration law firm helping individuals, families, and employers with visas, sponsorship, and settlement, with selected Portugal immigration services. I joined as Client Success Paralegal (Apr–May 2025) and moved into legal operations, where I rebuilt how the firm ran.",
      highlights: [
        "Coordinated multiple multidisciplinary projects from initiation to closure, monitoring milestones, critical dependencies, and blockers while keeping CRM data clean for executive reporting.",
        "Architected and deployed 45+ advanced automations across Pipedrive (CRM) and Freshdesk (helpdesk), accelerating delivery capacity for paralegals, caseworkers, and solicitors.",
        "Managed Freshdesk as a client-facing scheduling engine, refining booking policies against internal capacity and client expectations.",
        "Mentored and trained two paralegal teams through to promotion; designed the complete onboarding framework and learning paths for new hires.",
        "Established KPI and SLA tracking for resolution speed and deadline compliance, giving leadership data-driven visibility into systemic bottlenecks.",
        "Standardized internal operations with structured workflows in ClickUp and Connecteam and a managed Google Drive ecosystem unifying guidelines, checklists, and legal templates across Legal, Finance, and Customer Service.",
      ],
      technologies: ["Pipedrive", "Freshdesk", "ClickUp", "Connecteam", "Google Drive", "KPIs & SLAs", "Onboarding design"],
      featured: true,
    },
    {
      company: "Law Offices of Clarissa M. Kalil",
      role: "Paralegal",
      period: "Oct 2024 — Mar 2025",
      location: "Framingham, MA, United States",
      summary:
        "Boutique law firm exclusively dedicated to U.S. immigration law — business and family immigration, deportation defense, and humanitarian relief. High-volume casework run with zero tolerance for procedural error.",
      highlights: [
        "Authored and reviewed complex legal documents and supplemental packages for asylum and multiple visa categories under heightened regulatory scrutiny.",
        "Applied data storytelling to build client testimonies that meet the 'well-founded fear' standard for asylum.",
        "Conducted in-depth client interviews via Dialpad to assess case eligibility under evolving policy constraints.",
        "Managed a high-volume portfolio in MyCase with Trello for agile task tracking, maintaining 100% procedural compliance.",
        "Navigated federal portals — USCIS (ELIS), EOIR (ECAS), CEAC, and the Department of State (DOS) — managing filings with precision to avoid summary denials.",
      ],
      technologies: ["MyCase", "Trello", "Dialpad", "USCIS / EOIR / CEAC portals", "Data storytelling"],
      featured: true,
    },
  ],
  pt: [
    {
      company: "Park Evaluations",
      role: "Gerente de Projetos",
      period: "mar. 2026 — dez. 2026",
      location: "Bala-Cynwyd, PA, Estados Unidos",
      summary:
        "Empresa de serviços de imigração dos EUA que oferece avaliação de diplomas estrangeiros, expert opinion letters, publicidade PERM e traduções certificadas. Gerenciei o ciclo de vida completo dos projetos de publicidade de vagas, em que um detalhe perdido pode invalidar uma campanha de recrutamento PERM.",
      highlights: [
        "Gerenciei o ciclo de vida completo da publicidade de vagas para manter cada campanha alinhada às regulamentações internacionais de imigração e aos padrões de serviços jurídicos da empresa.",
        "Coordenei fornecedores terceirizados como ponto central de contato na execução dos casos PERM.",
        "Apliquei protocolos rigorosos de QA para reduzir taxas de rejeição de documentos e maximizar a conformidade processual em estruturas internacionais.",
        "Conduzi a comunicação com clientes — atualizações de progresso, solicitação de documentos e alinhamento de prazos e requisitos processuais.",
        "Apoiei a implementação e os testes de ferramentas de IA para gestão de projetos, incluindo um artefato interno de revisão baseado em Claude, desenhado para automatizar a revisão de casos; realizei testes de funcionalidade e feedback estruturado frente aos requisitos operacionais.",
      ],
      technologies: ["Entrega de projetos", "Publicidade PERM", "Coordenação de fornecedores", "Protocolos de QA", "Claude (revisão com IA)"],
      featured: true,
    },
    {
      company: "Emptor",
      role: "Analista de Operações Jurídicas",
      period: "jun. 2026 — ago. 2026",
      location: "Nova York, Estados Unidos",
      summary:
        "SaaS de validação de identidade e verificação de antecedentes com cobertura na América Latina, entregando checagens a partir de fontes oficiais por dashboard, integrações e API. Eu ficava entre a operação e o time de produto, transformando a realidade da triagem em requisitos de produto.",
      highlights: [
        "Realizei análise automatizada e manual de alto volume de registros públicos e judiciais para avaliações de risco precisas, incluindo verificações criminais para grandes plataformas de tecnologia e on-demand, como Uber e Cabify.",
        "Atuei como ponte entre times operacionais e desenvolvedores, traduzindo necessidades de negócio em requisitos de produto e documentando pedidos de melhoria.",
        "Participei de testes de aceitação do usuário (UAT) — identificando e reportando bugs e validando novas funcionalidades frente aos requisitos operacionais.",
        "Executei QA rigoroso sobre resultados automatizados de verificação, corrigindo manualmente falsos positivos em registros sensíveis.",
        "Garanti conformidade com estruturas globais e locais de privacidade de dados, incluindo a LGPD, ao lidar com informações altamente sensíveis.",
      ],
      technologies: ["Feedback de produto SaaS", "UAT", "QA / revisão de falsos positivos", "LGPD e privacidade", "Avaliação de risco"],
      featured: true,
    },
    {
      company: "Suassuna Global",
      role: "Especialista de Operações Jurídicas",
      period: "abr. 2025 — jan. 2026",
      location: "Londres, Reino Unido",
      summary:
        "Escritório de advocacia de imigração do Reino Unido regulado pela SRA, que ajuda indivíduos, famílias e empregadores com vistos, sponsorship e settlement, além de serviços selecionados de imigração para Portugal. Entrei como Client Success Paralegal (abr.–mai. 2025) e migrei para operações jurídicas, onde reconstruí a forma como o escritório funcionava.",
      highlights: [
        "Coordenei múltiplos projetos multidisciplinares do início ao encerramento, acompanhando marcos, dependências críticas e bloqueios e mantendo os dados do CRM limpos para relatórios executivos.",
        "Desenhei e implantei mais de 45 automações avançadas entre Pipedrive (CRM) e Freshdesk (helpdesk), acelerando a capacidade de entrega de paralegals, caseworkers e solicitors.",
        "Gerenciei o Freshdesk como motor de agendamento voltado ao cliente, refinando políticas de reserva conforme a capacidade interna e as expectativas dos clientes.",
        "Mentorei e treinei dois times de paralegals até a promoção; desenhei o framework completo de onboarding e as trilhas de aprendizagem de novos contratados.",
        "Estabeleci acompanhamento de KPIs e SLAs de velocidade de resolução e cumprimento de prazos, dando à liderança visibilidade orientada por dados sobre gargalos sistêmicos.",
        "Padronizei as operações internas com fluxos estruturados no ClickUp e no Connecteam e um ecossistema gerenciado no Google Drive, unificando diretrizes, checklists e modelos jurídicos entre Jurídico, Financeiro e Atendimento ao Cliente.",
      ],
      technologies: ["Pipedrive", "Freshdesk", "ClickUp", "Connecteam", "Google Drive", "KPIs e SLAs", "Desenho de onboarding"],
      featured: true,
    },
    {
      company: "Law Offices of Clarissa M. Kalil",
      role: "Paralegal",
      period: "out. 2024 — mar. 2025",
      location: "Framingham, MA, Estados Unidos",
      summary:
        "Escritório boutique dedicado exclusivamente ao direito de imigração dos EUA — imigração empresarial e familiar, defesa contra deportação e proteção humanitária. Trabalho de casos em alto volume, com tolerância zero a erro processual.",
      highlights: [
        "Elaborei e revisei documentos jurídicos complexos e pacotes suplementares para asilo e múltiplas categorias de visto sob escrutínio regulatório intensificado.",
        "Apliquei storytelling com dados para construir depoimentos de clientes que atendem ao padrão de 'medo bem fundamentado' (well-founded fear) do asilo.",
        "Conduzi entrevistas aprofundadas com clientes via Dialpad para avaliar a elegibilidade dos casos diante de restrições de política em evolução.",
        "Gerenciei um portfólio de alto volume no MyCase, com Trello para acompanhamento ágil de tarefas, mantendo 100% de conformidade processual.",
        "Naveguei por portais federais — USCIS (ELIS), EOIR (ECAS), CEAC e Department of State (DOS) — gerenciando protocolos com precisão para evitar indeferimentos sumários.",
      ],
      technologies: ["MyCase", "Trello", "Dialpad", "Portais USCIS / EOIR / CEAC", "Storytelling com dados"],
      featured: true,
    },
  ],
};

export interface EarlierRole {
  company: string;
  role: string;
  period: string;
  note: string;
}

export const earlierExperience: Record<Locale, EarlierRole[]> = {
  en: [
    {
      company: "Legal & operations foundation",
      role: "Brazil",
      period: "2020 — 2024",
      note: "Certified legal intern at the Tribunal de Justiça de Minas Gerais, drafting criminal briefs and decisions for a judge and managing police investigations in PJe; office manager at Raízes Negócios Imobiliários, running administration, finance, recruitment, and sales funnels; and legal controllership and assistant roles at Brazilian law firms, implementing compliance and deadline systems in LegalOne and automating spreadsheet-to-system workflows.",
    },
    {
      company: "Colégio Nacional",
      role: "Academic Writing Consultant & Textual Analyst",
      period: "Mar 2020 — Jan 2026",
      note: "Evaluated academic essays and technical texts against competitive-examination standards, with data-driven feedback on structure, cohesion, and clarity — the writing precision that still shows up in every process document and client narrative.",
    },
  ],
  pt: [
    {
      company: "Base em operações jurídicas",
      role: "Brasil",
      period: "2020 — 2024",
      note: "Estagiária jurídica certificada no Tribunal de Justiça de Minas Gerais, elaborando peças criminais e decisões para um juiz e gerenciando inquéritos policiais no PJe; gerente administrativa na Raízes Negócios Imobiliários, cuidando de administração, finanças, recrutamento e funis de vendas; e funções de controladoria e assistência jurídica em escritórios brasileiros, implantando sistemas de compliance e prazos no LegalOne e automatizando fluxos entre planilhas e sistemas.",
    },
    {
      company: "Colégio Nacional",
      role: "Consultora de Escrita Acadêmica e Analista Textual",
      period: "mar. 2020 — jan. 2026",
      note: "Avaliação de redações acadêmicas e textos técnicos segundo padrões de exames competitivos, com feedback orientado por dados sobre estrutura, coesão e clareza — a precisão de escrita que ainda aparece em cada documento de processo e narrativa de cliente.",
    },
  ],
};
