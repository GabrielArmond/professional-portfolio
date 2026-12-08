/* ============================================================
   data.jsx — projects, experience, stack, testimonials
   ============================================================ */

// Years derived from the resume timeline (Far.me 07/2021 → today, 12/2026).
const STACK = {
  Frontend: [
    { name: 'JavaScript', level: 'Expert', years: 5 },
    { name: 'TypeScript', level: 'Expert', years: 4 },
    { name: 'React', level: 'Expert', years: 3 },
    { name: 'Vue.js', level: 'Advanced', years: 4 },
    { name: 'Next.js', level: 'Advanced', years: 2 },
    { name: 'Nuxt.js', level: 'Intermediate', years: 2 },
    { name: 'TailwindCSS', level: 'Advanced', years: 3 },
    { name: 'shadcn/ui', level: 'Advanced', years: 2 },
    { name: 'TanStack Query', level: 'Advanced', years: 2 },
    { name: 'Zustand', level: 'Intermediate', years: 1 },
  ],
  Backend: [
    { name: 'Node.js', level: 'Advanced', years: 4 },
    { name: 'Express', level: 'Advanced', years: 3 },
    { name: 'REST APIs', level: 'Advanced', years: 4 },
    { name: 'NestJS', level: 'Intermediate', years: 1 },
    { name: 'Django', level: 'Intermediate', years: 1 },
    { name: 'LLM APIs', level: 'Intermediate', years: 1 },
  ],
  Data: [
    { name: 'PostgreSQL', level: 'Advanced', years: 3 },
    { name: 'Supabase', level: 'Advanced', years: 1 },
    { name: 'Prisma', level: 'Intermediate', years: 2 },
    { name: 'TimescaleDB', level: 'Intermediate', years: 1 },
    { name: 'Firebase', level: 'Intermediate', years: 1 },
  ],
  Tools: [
    { name: 'Git / GitHub', level: 'Expert', years: 5 },
    { name: 'GitHub Actions', level: 'Intermediate', years: 2 },
    { name: 'Vite', level: 'Advanced', years: 3 },
    { name: 'Vercel', level: 'Advanced', years: 3 },
    { name: 'Docker', level: 'Intermediate', years: 2 },
    { name: 'Vitest / Testing Library', level: 'Advanced', years: 2 },
    { name: 'Playwright / Cypress', level: 'Intermediate', years: 2 },
    { name: 'Claude Code', level: 'Advanced', years: 1 },
  ],
};

const PROJECTS = [
  {
    id: 'elitmetrics',
    name: 'ELITMETRICS',
    tag: { pt: 'SaaS multi-clube · Scouting de futebol', en: 'Multi-club SaaS · Football scouting' },
    description: {
      pt: 'SaaS multi-clube de scouting e gestão de atletas de futebol. Supabase com Row Level Security e ~23 Edge Functions, assinaturas recorrentes com Stripe e Mercado Pago (Pix), IA com Groq (Llama 3.3) para classificar observações de scout e gerar relatórios, PWA com i18n PT/EN/ES.',
      en: 'Multi-club SaaS for football scouting and athlete management. Supabase with Row Level Security and ~23 Edge Functions, recurring billing via Stripe and Mercado Pago (Pix), Groq (Llama 3.3) AI to classify scout notes and generate reports, PWA with PT/EN/ES i18n.',
    },
    stack: ['React', 'TypeScript', 'TanStack Query', 'shadcn/ui', 'Supabase', 'Stripe'],
    featured: true,
    role: { pt: 'Sócio · Full Stack', en: 'Co-founder · Full Stack' },
    year: '04/2026 — Atualmente',
    links: { demo: 'https://elitmetrics.com.br', code: 'https://github.com/GabrielArmond' },
    metric: { value: '23', label: { pt: 'Edge Functions', en: 'Edge Functions' } },
    accent: 'indigo',
  },
  {
    id: 'hivedata',
    name: 'HIVE Data',
    tag: { pt: 'Plataforma SaaS · Consulta de dados', en: 'SaaS · Data lookup' },
    description: {
      pt: 'SaaS de consultas de dados (CPF, CNPJ, veículos, CNH e KYC) com sistema de créditos. Monorepo Turborepo, autenticação JWT (Passport, argon2), pagamentos Mercado Pago com webhooks e job de reconciliação, e-mails com Resend e painel admin de monitoramento e preços.',
      en: 'Data lookup SaaS (individuals, companies, vehicles, driver licenses and KYC) with a credit system. Turborepo monorepo, JWT auth (Passport, argon2), Mercado Pago payments with webhooks and a reconciliation job, Resend emails and an admin panel for monitoring and pricing.',
    },
    stack: ['Next.js 16', 'NestJS 11', 'TypeScript', 'Prisma', 'PostgreSQL', 'Turborepo'],
    featured: true,
    role: { pt: 'Full Stack', en: 'Full Stack' },
    year: '02/2026 — Atualmente',
    links: { demo: 'https://www.hivedatapp.com/', code: '#' },
    metric: { value: 'KYC', label: { pt: 'consultas com créditos', en: 'credit-based lookups' } },
    accent: 'teal',
  },
  {
    id: 'autofix',
    name: 'Autofix',
    tag: { pt: 'Painel de e-commerce · Autopeças', en: 'E-commerce dashboard · Auto parts' },
    description: {
      pt: 'Painel de vendas, produtos, estoque e financeiro para loja de autopeças no Mercado Livre, Shopee e TikTok Shop, com automações por agentes de IA (Claude Code) para a rotina diária de vendas, anúncios e precificação.',
      en: 'Sales, product, inventory and finance dashboard for an auto parts store on Mercado Livre, Shopee and TikTok Shop, with AI agent automations (Claude Code) for the daily sales, ads and pricing routine.',
    },
    stack: ['React 19', 'Tailwind', 'shadcn/ui', 'Zustand', 'Firebase', 'Claude Code'],
    role: { pt: 'Full Stack', en: 'Full Stack' },
    year: '2026',
    links: { demo: '#', code: '#' },
    metric: { value: '3', label: { pt: 'marketplaces integrados', en: 'marketplaces integrated' } },
    accent: 'amber',
  },
  {
    id: 'cubos-movies',
    name: 'Cubos Movies',
    tag: { pt: 'Catálogo de filmes', en: 'Movie catalog' },
    description: {
      pt: 'Aplicação de catálogo de filmes com busca, filtros por gênero e exibição de detalhes via API TMDB. Interface responsiva com foco em performance e UX.',
      en: 'Movie catalog app with search, genre filters and detail pages powered by the TMDB API. Responsive UI with performance and UX focus.',
    },
    stack: ['TypeScript', 'React', 'CSS', 'TMDB API'],
    role: { pt: 'Frontend', en: 'Frontend' },
    year: '2024',
    links: { demo: '#', code: 'https://github.com/GabrielArmond/cubos-movies' },
    metric: { value: 'TMDB', label: { pt: 'integração API', en: 'API integration' } },
    accent: 'amber',
  },
  {
    id: 'voll',
    name: 'Voll',
    tag: { pt: 'Área administrativa · Saúde', en: 'Admin area · Healthcare' },
    description: {
      pt: 'Sistema de área administrativa com React e TypeScript. Gerenciamento de pacientes, agendamentos e relatórios com interface limpa e tipagem robusta.',
      en: 'Administrative area built with React and TypeScript. Patient management, scheduling and reports with a clean interface and strong typing.',
    },
    stack: ['React', 'TypeScript', 'Vite'],
    role: { pt: 'Frontend', en: 'Frontend' },
    year: '2024',
    links: { demo: '#', code: 'https://github.com/GabrielArmond/voll' },
    metric: { value: 'TS', label: { pt: 'tipagem completa', en: 'fully typed' } },
    accent: 'emerald',
  },
  {
    id: 'florest-log',
    name: 'Florest Log',
    tag: { pt: 'Rastreamento ambiental', en: 'Environmental tracking' },
    description: {
      pt: 'Aplicação Vue para registro e monitoramento de dados ambientais florestais. Visualização de logs com gráficos e exportação de relatórios.',
      en: 'Vue application for recording and monitoring forest environmental data. Log visualization with charts and report export.',
    },
    stack: ['Vue', 'JavaScript', 'CSS'],
    role: { pt: 'Frontend', en: 'Frontend' },
    year: '2024',
    links: { demo: 'https://florest-log.vercel.app/', code: 'https://github.com/GabrielArmond/florest-log' },
    metric: { value: 'Vue', label: { pt: 'composição reativa', en: 'reactive composition' } },
    accent: 'violet',
  },
  {
    id: 'onfly-travels',
    name: 'Onfly Travels',
    tag: { pt: 'Gestão de viagens corporativas', en: 'Corporate travel management' },
    description: {
      pt: 'Plataforma de gestão de viagens corporativas com TypeScript. Solicitações, aprovações e rastreamento de despesas em interface moderna.',
      en: 'Corporate travel management platform in TypeScript. Requests, approvals and expense tracking in a modern interface.',
    },
    stack: ['TypeScript', 'React', 'Vite'],
    role: { pt: 'Frontend', en: 'Frontend' },
    year: '2024',
    links: { demo: '#', code: 'https://github.com/GabrielArmond/onfly-travels' },
    metric: { value: 'Corp', label: { pt: 'viagens gerenciadas', en: 'travel managed' } },
    accent: 'cyan',
  },
];

const EXPERIENCE = [
  {
    company: 'Freelancer e projetos próprios',
    role: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
    period: { pt: 'Paralelo — Atualmente', en: 'Ongoing — Present' },
    desc: {
      pt: 'ELITMETRICS (sócio, 04/2026 — atual): SaaS multi-clube de scouting de futebol com React, Supabase, Stripe/Mercado Pago e IA (Groq/Llama). HIVE Data (02/2026 — atual): SaaS de consulta de dados com Next.js 16 + NestJS 11, Prisma e Mercado Pago. Autofix: painel de e-commerce multi-marketplace com automações por agentes de IA. Comunicação direta com clientes, do escopo à entrega.',
      en: 'ELITMETRICS (co-founder, Apr 2026 — present): multi-club football scouting SaaS with React, Supabase, Stripe/Mercado Pago and AI (Groq/Llama). HIVE Data (Feb 2026 — present): data lookup SaaS with Next.js 16 + NestJS 11, Prisma and Mercado Pago. Autofix: multi-marketplace e-commerce dashboard with AI agent automations. Direct client communication from scope to delivery.',
    },
    tags: ['React', 'Next.js', 'NestJS', 'Supabase', 'Stripe', 'LLMs'],
  },
  {
    company: 'AEVO Solar',
    role: { pt: 'Desenvolvedor Frontend', en: 'Frontend Developer' },
    period: { pt: '06/2025 — 10/2026', en: 'Jun 2025 — Oct 2026' },
    desc: {
      pt: 'Plataforma de monitoramento de usinas solares com React 19, TypeScript, Vite, TanStack Query e shadcn/ui: dashboards, gráficos de séries temporais e mapas com Leaflet, autenticação, rotas protegidas e controle de permissões. Manutenção do backend em Django, PostgreSQL e TimescaleDB, testes com Vitest e Testing Library e CI/CD com GitHub Actions.',
      en: 'Solar plant monitoring platform with React 19, TypeScript, Vite, TanStack Query and shadcn/ui: dashboards, time-series charts and Leaflet maps, authentication, protected routes and permission control. Backend maintenance in Django, PostgreSQL and TimescaleDB, testing with Vitest and Testing Library, and CI/CD with GitHub Actions.',
    },
    tags: ['React 19', 'TypeScript', 'TanStack Query', 'Django', 'TimescaleDB'],
  },
  {
    company: 'Far.me Farmacoterapia Otimizada',
    role: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
    period: { pt: '01/2023 — 03/2025', en: 'Jan 2023 — Mar 2025' },
    desc: {
      pt: 'Frontend com Vue.js, TypeScript e JavaScript e backend com Node.js. Resolução de incidentes complexos em produção, sustentação com foco em disponibilidade e performance, testes automatizados, evolução de sistemas legados e apoio técnico a devs júnior.',
      en: 'Frontend with Vue.js, TypeScript and JavaScript; backend with Node.js. Complex production incident resolution, availability- and performance-focused maintenance, automated testing, legacy system evolution and mentoring junior developers.',
    },
    tags: ['Vue.js', 'TypeScript', 'Node.js', 'Testing'],
  },
  {
    company: 'Far.me Farmacoterapia Otimizada',
    role: { pt: 'Estágio de Suporte / Desenvolvimento', en: 'Support / Development Intern' },
    period: { pt: '07/2021 — 01/2023', en: 'Jul 2021 — Jan 2023' },
    desc: {
      pt: 'Suporte técnico de TI, desenvolvimento frontend com Vue.js, investigação e documentação de bugs e incidentes, e implementação de melhorias junto ao time de desenvolvimento.',
      en: 'IT support, frontend development with Vue.js, bug and incident investigation and documentation, and shipping improvements alongside the dev team.',
    },
    tags: ['Vue.js', 'Support', 'Debugging'],
  },
];

const TESTIMONIALS = [
  {
    name: 'Tulio Henrique',
    role: {
      pt: 'Desenvolvedor Full Stack · trabalhou na mesma equipe',
      en: 'Full Stack Developer · worked on the same team',
    },
    source: 'https://www.linkedin.com/in/gabrielarmond/details/recommendations/',
    quote: {
      pt: 'Tive o prazer de trabalhar com Gabriel Armond, e mesmo com um pouco menos de tempo de experiência no mercado, ele sempre demonstrou um nível técnico equivalente ao de colegas muito mais experientes. Sua capacidade de aprendizado é realmente admirável, ele assimila conceitos rapidamente, o que se reflete diretamente na qualidade do seu código e nas soluções que propõe. Além do lado técnico, destaco o quanto ele é solícito e colaborativo. Sempre muito disponível para ajudar o time, responde com agilidade e está interessado em contribuir para o crescimento coletivo. Trocamos muitos aprendizados ao longo do tempo em que trabalhamos juntos, e sou muito grato por isso. Sem dúvidas, é um profissional que agrega muito em qualquer equipe, tanto pelo conhecimento quanto pela postura colaborativa.',
      en: 'I had the pleasure of working with Gabriel Armond, and even with a bit less time in the industry, he always showed a technical level on par with far more experienced colleagues. His ability to learn is truly admirable: he picks up concepts quickly, which shows directly in the quality of his code and the solutions he proposes. Beyond the technical side, I want to highlight how helpful and collaborative he is. Always available to help the team, quick to respond and invested in everyone\'s growth. We shared a lot of learning while working together, and I\'m very grateful for that. Without a doubt, he adds a lot to any team, both for his knowledge and his collaborative attitude.',
    },
  },
];

export { STACK, PROJECTS, EXPERIENCE, TESTIMONIALS };
