export const locales = ["en", "pt"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const htmlLang: Record<Locale, string> = {
  en: "en",
  pt: "pt-BR",
};

export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  pt: "pt_BR",
};

/** The same resume PDF is linked from both locales. */
export const resumeHref: Record<Locale, string> = {
  en: "/lynda-martyn-resume.pdf",
  pt: "/lynda-martyn-resume.pdf",
};

const en = {
  meta: {
    title: "Lynda Martyn — Product Project Manager | Automation & AI",
    description:
      "Product Project Manager focused on automation and AI, with a legal operations background across the United States, the United Kingdom, and Brazil. Based in São Paulo, open to international remote roles.",
  },
  skipToContent: "Skip to content",
  nav: {
    primary: "Primary",
    about: "About",
    experience: "Experience",
    projects: "Selected work",
    contact: "Contact",
    resume: "Resume",
    downloadResume: "Download resume",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },
  hero: {
    eyebrow: "Lynda Martyn — Product Project Manager",
    title: "Turning complex operations into products that flow.",
    intro:
      "Product project manager working where operations, automation, and AI meet — with a legal operations background built across the United States, the United Kingdom, and Brazil. I map messy, high-stakes processes, then ship the workflows, automations, and AI tools that make them reliable.",
    getInTouch: "Get in touch",
    resume: "Resume",
    linkedinAria: "Lynda Martyn on LinkedIn",
    scroll: "Scroll",
    metadata: [
      { label: "Role", value: "Product Project Manager" },
      { label: "Focus", value: "Automation & AI · Legal operations" },
      { label: "Based in", value: "São Paulo, Brazil — BRT (UTC-3)" },
      { label: "Availability", value: "Open to international remote" },
    ],
  },
  impact: {
    eyebrow: "Highlights",
    title: "Operations, measured in outcomes.",
    intro:
      "A few numbers from the work itself: automations shipped into live CRM and helpdesk operations, teams trained and promoted, and regulated portfolios run without a procedural miss.",
  },
  about: {
    eyebrow: "About",
    title: "Legal depth, product delivery.",
    paragraphs: [
      "My background is legal operations in three countries: immigration casework in the United States and the United Kingdom, background-screening SaaS, and court and law-firm operations in Brazil. That history taught me how regulated, deadline-driven work actually breaks — in handoffs, in missing documents, in systems that don't talk to each other.",
      "Today I work on the product side of that problem: managing projects from conception to delivery, mapping processes, and building the automation layer on top — CRM and helpdesk workflows, scheduling engines, KPI and SLA tracking, and AI-assisted review tools tested against real operational requirements.",
      "I coordinate multidisciplinary teams, facilitate Agile ceremonies, and translate between the people who run an operation and the people who build its software — vendors, paralegals, solicitors, clients, and developers. English and Portuguese, native/bilingual in both.",
    ],
    facts: [
      { label: "Focus", value: "Product projects · Automation & AI" },
      { label: "Background", value: "Legal & business operations" },
      { label: "Countries", value: "United States · United Kingdom · Brazil" },
      { label: "Languages", value: "English · Portuguese (native/bilingual)" },
      { label: "Education", value: "Law degree — ESAMC, 2019–2024" },
      { label: "Based in", value: "São Paulo, Brazil · Open to international remote" },
    ],
  },
  experience: {
    eyebrow: "Experience",
    title: "Where the work happened.",
    earlierTitle: "Earlier in Brazil",
  },
  projects: {
    eyebrow: "Selected work",
    title: "Systems I designed, shipped, and ran.",
    intro:
      "Four pieces of work that show the pattern: find the operational friction, design the workflow or tool, and stay accountable for whether it holds up in production.",
  },
  expertise: {
    eyebrow: "Expertise",
    title: "Depth where it counts.",
  },
  education: {
    eyebrow: "Education & certifications",
    title: "The foundation under the work.",
    intro:
      "A law degree and long-form English studies, plus certifications across project management, data protection, and immigration law.",
    items: [
      {
        label: "Degree",
        title: "Bachelor of Laws (Direito)",
        detail: "Escola Superior de Administração, Marketing e Comunicação (ESAMC) · 2019–2024",
      },
      {
        label: "Languages",
        title: "English as a Second Language",
        detail: "Fisk · 2011–2016 — English and Portuguese, native/bilingual",
      },
      {
        label: "Certification",
        title: "Agile Methodologies — Project Management",
        detail: "Agile delivery and project management practice",
      },
      {
        label: "Certification",
        title: "LGPD — General Data Protection Law",
        detail: "Brazilian data protection compliance in operations handling sensitive records",
      },
      {
        label: "Certification",
        title: "Contract Drafting Course",
        detail: "Drafting and reviewing commercial and legal agreements",
      },
      {
        label: "Certification",
        title: "Michigan English Test",
        detail: "Certified English proficiency",
      },
      {
        label: "Certification",
        title: "Introduction to UK Immigration Law and Becoming an Immigration Advisor",
        detail: "UK immigration routes and advisor practice",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Have an operation that needs to flow?",
    intro:
      "I am interested in international remote product and project roles where automation and AI meet complex operations — legal tech, SaaS, and regulated services especially.",
    downloadResume: "Download resume",
  },
  footer: {
    tagline: "Product Project Manager — automation & AI, legal operations background.",
    locationLine: "São Paulo, Brazil · BRT (UTC-3) · Open to international remote roles.",
    linkedinAria: "Lynda Martyn on LinkedIn",
    backToTop: "Back to top",
    builtWith: "Built with Next.js, TypeScript, and Tailwind CSS.",
  },
};

export type Dictionary = typeof en;

const pt: Dictionary = {
  meta: {
    title: "Lynda Martyn — Gerente de Projetos de Produto | Automação e IA",
    description:
      "Gerente de projetos de produto com foco em automação e IA e histórico em operações jurídicas nos Estados Unidos, no Reino Unido e no Brasil. Em São Paulo, aberta a vagas remotas internacionais.",
  },
  skipToContent: "Pular para o conteúdo",
  nav: {
    primary: "Navegação principal",
    about: "Sobre",
    experience: "Experiência",
    projects: "Trabalhos selecionados",
    contact: "Contato",
    resume: "Currículo",
    downloadResume: "Baixar currículo",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    language: "Idioma",
  },
  hero: {
    eyebrow: "Lynda Martyn — Gerente de Projetos de Produto",
    title: "Transformando operações complexas em produtos que fluem.",
    intro:
      "Gerente de projetos de produto trabalhando onde operações, automação e IA se encontram — com um histórico em operações jurídicas construído nos Estados Unidos, no Reino Unido e no Brasil. Eu mapeio processos confusos e de alto risco e entrego os fluxos, as automações e as ferramentas de IA que os tornam confiáveis.",
    getInTouch: "Fale comigo",
    resume: "Currículo",
    linkedinAria: "Lynda Martyn no LinkedIn",
    scroll: "Desça",
    metadata: [
      { label: "Cargo", value: "Gerente de Projetos de Produto" },
      { label: "Foco", value: "Automação e IA · Operações jurídicas" },
      { label: "Base", value: "São Paulo, Brasil — BRT (UTC-3)" },
      { label: "Disponibilidade", value: "Aberta a vagas remotas internacionais" },
    ],
  },
  impact: {
    eyebrow: "Destaques",
    title: "Operações medidas em resultados.",
    intro:
      "Alguns números do próprio trabalho: automações entregues em operações reais de CRM e helpdesk, times treinados e promovidos e portfólios regulados conduzidos sem nenhuma falha processual.",
  },
  about: {
    eyebrow: "Sobre",
    title: "Profundidade jurídica, entrega de produto.",
    paragraphs: [
      "Meu histórico é em operações jurídicas em três países: casos de imigração nos Estados Unidos e no Reino Unido, SaaS de verificação de antecedentes e operações em tribunais e escritórios de advocacia no Brasil. Essa trajetória me ensinou onde o trabalho regulado e cheio de prazos realmente quebra — nas passagens de bastão, nos documentos que faltam, nos sistemas que não conversam entre si.",
      "Hoje eu trabalho no lado de produto desse problema: gerenciando projetos da concepção à entrega, mapeando processos e construindo a camada de automação por cima — fluxos de CRM e helpdesk, motores de agendamento, acompanhamento de KPIs e SLAs e ferramentas de revisão assistidas por IA, testadas contra requisitos operacionais reais.",
      "Coordeno times multidisciplinares, facilito cerimônias ágeis e faço a tradução entre quem opera e quem constrói o software — fornecedores, paralegals, solicitors, clientes e desenvolvedores. Inglês e português, nativa/bilíngue nos dois.",
    ],
    facts: [
      { label: "Foco", value: "Projetos de produto · Automação e IA" },
      { label: "Histórico", value: "Operações jurídicas e de negócios" },
      { label: "Países", value: "Estados Unidos · Reino Unido · Brasil" },
      { label: "Idiomas", value: "Inglês · Português (nativa/bilíngue)" },
      { label: "Formação", value: "Direito — ESAMC, 2019–2024" },
      { label: "Base", value: "São Paulo, Brasil · Aberta a vagas remotas internacionais" },
    ],
  },
  experience: {
    eyebrow: "Experiência",
    title: "Onde o trabalho aconteceu.",
    earlierTitle: "Antes, no Brasil",
  },
  projects: {
    eyebrow: "Trabalhos selecionados",
    title: "Sistemas que desenhei, entreguei e operei.",
    intro:
      "Quatro trabalhos que mostram o padrão: encontrar o atrito operacional, desenhar o fluxo ou a ferramenta e continuar responsável por ele se sustentar em produção.",
  },
  expertise: {
    eyebrow: "Expertise",
    title: "Profundidade onde importa.",
  },
  education: {
    eyebrow: "Formação e certificações",
    title: "A base por trás do trabalho.",
    intro:
      "Formação em Direito e estudos de inglês de longa duração, além de certificações em gestão de projetos, proteção de dados e direito de imigração.",
    items: [
      {
        label: "Formação",
        title: "Bacharelado em Direito",
        detail: "Escola Superior de Administração, Marketing e Comunicação (ESAMC) · 2019–2024",
      },
      {
        label: "Idiomas",
        title: "Inglês como Segundo Idioma",
        detail: "Fisk · 2011–2016 — inglês e português, nativa/bilíngue",
      },
      {
        label: "Certificação",
        title: "Metodologias Ágeis — Gestão de Projetos",
        detail: "Entrega ágil e prática de gestão de projetos",
      },
      {
        label: "Certificação",
        title: "LGPD — Lei Geral de Proteção de Dados",
        detail: "Conformidade com a proteção de dados brasileira em operações com registros sensíveis",
      },
      {
        label: "Certificação",
        title: "Curso de Elaboração de Contratos",
        detail: "Elaboração e revisão de contratos comerciais e jurídicos",
      },
      {
        label: "Certificação",
        title: "Michigan English Test",
        detail: "Proficiência em inglês certificada",
      },
      {
        label: "Certificação",
        title: "Introdução ao Direito de Imigração do Reino Unido e à atuação como Immigration Advisor",
        detail: "Rotas de imigração do Reino Unido e prática de advisor",
      },
    ],
  },
  contact: {
    eyebrow: "Contato",
    title: "Tem uma operação que precisa fluir?",
    intro:
      "Tenho interesse em vagas remotas internacionais de produto e projetos onde automação e IA encontram operações complexas — especialmente legal tech, SaaS e serviços regulados.",
    downloadResume: "Baixar currículo",
  },
  footer: {
    tagline: "Gerente de Projetos de Produto — automação e IA, histórico em operações jurídicas.",
    locationLine: "São Paulo, Brasil · BRT (UTC-3) · Aberta a vagas remotas internacionais.",
    linkedinAria: "Lynda Martyn no LinkedIn",
    backToTop: "Voltar ao topo",
    builtWith: "Feito com Next.js, TypeScript e Tailwind CSS.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, pt };
