import type { Language, Localized } from "../i18n/language";

type Link = {
  label: string;
  href: string;
};

type Hero = {
  role: string;
  summary: string;
};

type StackGroup = {
  title: string;
  items: string[];
};

export type ResumeJob = {
  role: string;
  period: string;
  bullets: string[];
};

type ResumeSection = {
  title: string;
  items: Array<string | ResumeJob>;
};

type ResumeContent = {
  title: string;
  subtitle: string;
  sections: ResumeSection[];
};

type Profile = {
  defaultLanguage: Language;
  name: string;
  location: string;
  availability: Localized<string[]>;
  contact: {
    email: string;
    phone: string;
    github: Link;
    linkedin: Link;
    whatsapp: Link;
  };
  hero: Localized<Hero>;
  credentials: Localized<string[]>;
  recruiterSummary: Localized<string[]>;
  evidence: Localized<Array<{ value: string; label: string }>>;
  stackGroups: Localized<StackGroup[]>;
  background: Localized<string[]>;
  education: Localized<string[]>;
  certifications: Localized<string[]>;
  languages: Localized<string[]>;
  services: Localized<string[]>;
  resume: Localized<ResumeContent>;
};

const englishResumeSections: ResumeSection[] = [
  {
    title: "Professional Summary",
    items: [
      "Full Stack Developer building web applications with TypeScript, React, Next.js, Node.js and Python/FastAPI, from data modeling to deployment.",
      "Builds event-driven backends on AWS (Lambda, API Gateway, DynamoDB, SQS, EventBridge, ECS/Fargate, AWS SAM) and practical AI/LLM features; preparing for the AWS Certified Developer – Associate (DVA-C02).",
      "Brazilian Navy officer with leadership experience in high-pressure operations, bringing ownership, discipline and clear communication to software delivery."
    ]
  },
  {
    title: "Core Skills",
    items: [
      "Frontend: React, Next.js, TypeScript, Tailwind CSS, responsive and accessible UI.",
      "Backend: Node.js, Express, FastAPI, REST APIs, authentication and RBAC.",
      "Data: PostgreSQL, Prisma, Drizzle, Redis, DynamoDB.",
      "Cloud and delivery: AWS Lambda, API Gateway, DynamoDB, SQS, SNS, EventBridge, ECS/Fargate, S3, IAM, CloudWatch, AWS SAM, CloudFormation, Docker, Vercel, GitHub Actions.",
      "Testing: Vitest, Playwright, pytest.",
      "AI: Gemini and OpenAI integrations, PyTorch, scikit-learn."
    ]
  },
  {
    title: "Experience",
    items: [
      {
        role: "Full Stack Developer, Independent projects",
        period: "Oct 2025 – Present · Remote",
        bullets: [
          "Lead developer of Mapa Hóspede, a platform where accommodation hosts publish digital guest guides: host dashboard, public guides, Stripe subscriptions, multilingual content and calendar sync (React, TypeScript, Express, PostgreSQL/Drizzle).",
          "Built client websites for Norwell Brasil (four languages, structured quote requests) and DPI Planning Center (service cart and quote flow) with React, TypeScript, SEO, accessibility checks and Playwright tests.",
          "Máquina Team (personal project): website with Mercado Pago checkout and a management platform with memberships, store, CRM, messaging and role-based dashboards for a fight club (Next.js, Prisma, PostgreSQL, Redis). Built, but never fully rolled out."
        ]
      },
      {
        role: "Marine Corps Officer (First Lieutenant), Brazilian Navy",
        period: "Feb 2011 – Present · Rio de Janeiro, Brazil",
        bullets: [
          "Lead and coordinate teams in high-responsibility operations: planning, briefing and executing under time pressure.",
          "Personnel management and mission planning for 400 service members.",
          "Service includes officer training at the Naval College (2011 to 2013) and the Naval Academy (2014 to 2019)."
        ]
      }
    ]
  },
  {
    title: "Selected Projects",
    items: [
      "E-commerce & Services Platform: Next.js 16, React 19, TypeScript, Prisma 7, PostgreSQL, 118 REST handlers, MercadoPago/Pix, HMAC-verified webhooks, RBAC and a Gemini assistant.",
      "AWS Warehouse Intake: multi-warehouse receiving on ECS/Fargate, DynamoDB and SQS without Lambda; durable outbox, idempotent stock updates, dead-letter queue, CloudFormation and load tests.",
      "Logs Microservices: TypeScript, Express 5, BullMQ/Redis worker, PostgreSQL, ingestion deduplication, dead-letter tracking, Prometheus metrics, OpenAPI and Docker.",
      "Tutor and Professor: Next.js + FastAPI study platform with AI-generated lessons, spaced repetition, authentication and Playwright end-to-end tests."
    ]
  },
  {
    title: "Education",
    items: [
      "FGV, MBA in Artificial Intelligence Applied to Military Systems (lato sensu postgraduate specialization, 400 hours), January 2024 to March 2025. Final project: YOLOv10-based computer vision system for military vehicle detection and classification.",
      "Brazilian Naval Academy (Escola Naval), Bachelor's degree in Naval Science (Mechanical Engineering track), 2014 to 2019.",
      "Brazilian Naval College (Colégio Naval), 2011 to 2013."
    ]
  },
  {
    title: "Certifications",
    items: [
      "CS50x Introduction to Computer Science, Harvard University, November 2025.",
      "React Developer (May 2023) and JavaScript Developer (October 2025), DIO.",
      "Mercado Pago Checkout Pro developer credential, November 2025.",
      "In preparation: AWS Certified Cloud Practitioner (CLF-C02) and AWS Certified Developer – Associate (DVA-C02)."
    ]
  },
  {
    title: "Languages",
    items: ["Portuguese: native.", "English: advanced.", "Spanish: advanced.", "French: beginner."]
  }
];

const portugueseResumeSections: ResumeSection[] = [
  {
    title: "Resumo Profissional",
    items: [
      "Desenvolvedor Full Stack que constrói aplicações web com TypeScript, React, Next.js, Node.js e Python/FastAPI, da modelagem de dados ao deploy.",
      "Desenvolve backends orientados a eventos na AWS (Lambda, API Gateway, DynamoDB, SQS, EventBridge, ECS/Fargate, AWS SAM) e recursos práticos de IA/LLMs; em preparação para a AWS Certified Developer – Associate (DVA-C02).",
      "Oficial da Marinha do Brasil, com experiência de liderança em operações sob pressão, trazendo responsabilidade, disciplina e comunicação clara para a entrega de software."
    ]
  },
  {
    title: "Competências Principais",
    items: [
      "Frontend: React, Next.js, TypeScript, Tailwind CSS, interfaces responsivas e acessíveis.",
      "Backend: Node.js, Express, FastAPI, APIs REST, autenticação e RBAC.",
      "Dados: PostgreSQL, Prisma, Drizzle, Redis, DynamoDB.",
      "Cloud e entrega: AWS Lambda, API Gateway, DynamoDB, SQS, SNS, EventBridge, ECS/Fargate, S3, IAM, CloudWatch, AWS SAM, CloudFormation, Docker, Vercel, GitHub Actions.",
      "Testes: Vitest, Playwright, pytest.",
      "IA: integrações com Gemini e OpenAI, PyTorch, scikit-learn."
    ]
  },
  {
    title: "Experiência",
    items: [
      {
        role: "Desenvolvedor Full Stack, Projetos independentes",
        period: "out. 2025 – presente · Remoto",
        bullets: [
          "Desenvolvedor principal do Mapa Hóspede, plataforma em que anfitriões publicam guias digitais para hóspedes: painel do anfitrião, guias públicos, assinaturas Stripe, conteúdo multilíngue e sincronização de calendário (React, TypeScript, Express, PostgreSQL/Drizzle).",
          "Sites para clientes: Norwell Brasil (quatro idiomas, pedidos de orçamento estruturados) e DPI Planning Center (carrinho de serviços e orçamento), com React, TypeScript, SEO, verificações de acessibilidade e testes Playwright.",
          "Máquina Team (projeto pessoal): site com checkout Mercado Pago e plataforma de gestão com planos, loja, CRM, mensagens e painéis por perfil para uma academia de luta (Next.js, Prisma, PostgreSQL, Redis). Construída, mas nunca implantada por completo."
        ]
      },
      {
        role: "Oficial Fuzileiro Naval (Primeiro-Tenente), Marinha do Brasil",
        period: "fev. 2011 – presente · Rio de Janeiro, Brasil",
        bullets: [
          "Lidera e coordena equipes em operações de alta responsabilidade: planejamento, briefing e execução sob pressão de tempo.",
          "Gestão de pessoal e planejamento de missões de 400 militares.",
          "Inclui a formação no Colégio Naval (2011 a 2013) e na Escola Naval (2014 a 2019)."
        ]
      }
    ]
  },
  {
    title: "Projetos Selecionados",
    items: [
      "E-commerce & Services Platform: Next.js 16, React 19, TypeScript, Prisma 7, PostgreSQL, 118 handlers REST, MercadoPago/Pix, webhooks verificados com HMAC, RBAC e assistente Gemini.",
      "AWS Warehouse Intake: recebimento em vários armazéns com ECS/Fargate, DynamoDB e SQS, sem Lambda; outbox durável, atualização idempotente de estoque, dead-letter queue, CloudFormation e testes de carga.",
      "Logs Microservices: TypeScript, Express 5, worker BullMQ/Redis, PostgreSQL, deduplicação na ingestão, registro de dead letters, métricas Prometheus, OpenAPI e Docker.",
      "Tutor and Professor: plataforma de estudos Next.js + FastAPI com aulas geradas por IA, repetição espaçada, autenticação e testes end-to-end com Playwright."
    ]
  },
  {
    title: "Formação",
    items: [
      "FGV, MBA em Inteligência Artificial Aplicada a Sistemas Militares (pós-graduação lato sensu, 400 horas), janeiro de 2024 a março de 2025. Projeto final: sistema de visão computacional com YOLOv10 para detecção e classificação de veículos militares.",
      "Escola Naval, Bacharelado em Ciências Navais (habilitação em Mecânica), 2014 a 2019.",
      "Colégio Naval, 2011 a 2013."
    ]
  },
  {
    title: "Certificações",
    items: [
      "CS50x Introduction to Computer Science, Harvard University, novembro de 2025.",
      "React Developer (maio de 2023) e JavaScript Developer (outubro de 2025), DIO.",
      "Credencial de desenvolvedor Mercado Pago Checkout Pro, novembro de 2025.",
      "Em preparação: AWS Certified Cloud Practitioner (CLF-C02) e AWS Certified Developer – Associate (DVA-C02)."
    ]
  },
  {
    title: "Idiomas",
    items: ["Português: nativo.", "Inglês: avançado.", "Espanhol: avançado.", "Francês: iniciante."]
  }
];

export const profile: Profile = {
  defaultLanguage: "en",
  name: "Helber Soares",
  location: "Rio de Janeiro, Brazil",
  availability: {
    en: [
      "Based in Rio de Janeiro, Brazil (UTC-3). Open to remote, relocation or visa sponsorship.",
      "Available to start at any time. 8 hours a day dedicated to software development."
    ],
    pt: [
      "Baseado no Rio de Janeiro, Brasil (UTC-3). Aberto a trabalho remoto, relocação ou patrocínio de visto.",
      "Disponível para começar a qualquer momento. 8 horas por dia dedicadas ao desenvolvimento."
    ]
  },
  contact: {
    email: "helberjf@gmail.com",
    phone: "+55 32 99194-9689",
    github: { label: "github.com/helberjf", href: "https://github.com/helberjf" },
    linkedin: { label: "linkedin.com/in/helber-soares", href: "https://www.linkedin.com/in/helber-soares/" },
    whatsapp: { label: "WhatsApp", href: "https://wa.me/5532991949689" }
  },
  hero: {
    en: {
      role: "Full Stack Developer | TypeScript, React, Node.js & Next.js | AWS & PostgreSQL",
      summary:
        "I build full stack web applications with TypeScript, React, Next.js and Node.js, from the database schema to the deployed app, including event-driven backends on AWS and practical AI features."
    },
    pt: {
      role: "Desenvolvedor Full Stack | TypeScript, React, Node.js e Next.js | AWS e PostgreSQL",
      summary:
        "Desenvolvo aplicações web full stack com TypeScript, React, Next.js e Node.js, do modelo de dados ao deploy, incluindo backends orientados a eventos na AWS e recursos práticos de IA."
    }
  },
  credentials: {
    en: [
      "MBA (postgraduate specialization) in AI Applied to Military Systems, FGV",
      "Brazilian Navy officer with leadership experience under pressure",
      "Event-driven AWS backends with transactional outbox and idempotent consumers",
      "Preparing for AWS Certified Developer – Associate (DVA-C02)"
    ],
    pt: [
      "MBA (pós-graduação) em IA Aplicada a Sistemas Militares pela FGV",
      "Oficial da Marinha do Brasil, com experiência de liderança sob pressão",
      "Backends orientados a eventos na AWS com transactional outbox e consumidores idempotentes",
      "Em preparação para a AWS Certified Developer – Associate (DVA-C02)"
    ]
  },
  recruiterSummary: {
    en: [
      "I build more than interfaces: I connect product requirements, backend rules, databases, integrations, deployment and user experience.",
      "My main projects are an e-commerce and services platform documented as a public case study, a multi-warehouse receiving system on AWS, an asynchronous log ingestion service and Tutor and Professor, a study platform with AI features.",
      "The pattern is consistent: TypeScript-first applications, typed data layers, authentication, payments, role-based dashboards, automated tests and documentation that explains the trade-offs."
    ],
    pt: [
      "Construo mais do que interfaces: conecto requisitos de produto, regras de backend, bancos de dados, integrações, deploy e experiência do usuário.",
      "Meus principais projetos são uma plataforma de e-commerce e serviços documentada em estudo de caso público, um sistema de recebimento em vários armazéns na AWS, um serviço assíncrono de ingestão de logs e o Tutor and Professor, uma plataforma de estudos com recursos de IA.",
      "O padrão é consistente: aplicações TypeScript, camadas de dados tipadas, autenticação, pagamentos, painéis por perfil, testes automatizados e documentação que explica os trade-offs."
    ]
  },
  evidence: {
    en: [
      { value: "AWS", label: "Serverless and ECS/Fargate backends with DynamoDB, SQS and EventBridge" },
      { value: "118", label: "REST route handlers in the e-commerce platform" },
      { value: "400h", label: "AI postgraduate program at FGV" }
    ],
    pt: [
      { value: "AWS", label: "Backends serverless e ECS/Fargate com DynamoDB, SQS e EventBridge" },
      { value: "118", label: "handlers REST na plataforma de e-commerce" },
      { value: "400h", label: "pós-graduação em IA pela FGV" }
    ]
  },
  stackGroups: {
    en: [
      { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
      { title: "Backend", items: ["Node.js", "Express", "FastAPI", "REST APIs", "Auth.js / NextAuth"] },
      { title: "Data", items: ["PostgreSQL", "Prisma", "Drizzle", "Redis", "DynamoDB"] },
      { title: "AWS", items: ["Lambda", "API Gateway", "SQS", "SNS", "EventBridge", "ECS / Fargate", "S3", "IAM", "CloudWatch", "SAM / CloudFormation"] },
      { title: "Quality & Delivery", items: ["Vitest", "Playwright", "pytest", "Docker", "Vercel", "GitHub Actions"] },
      { title: "AI", items: ["Gemini", "OpenAI", "PyTorch", "scikit-learn"] }
    ],
    pt: [
      { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
      { title: "Backend", items: ["Node.js", "Express", "FastAPI", "APIs REST", "Auth.js / NextAuth"] },
      { title: "Dados", items: ["PostgreSQL", "Prisma", "Drizzle", "Redis", "DynamoDB"] },
      { title: "AWS", items: ["Lambda", "API Gateway", "SQS", "SNS", "EventBridge", "ECS / Fargate", "S3", "IAM", "CloudWatch", "SAM / CloudFormation"] },
      { title: "Qualidade e Entrega", items: ["Vitest", "Playwright", "pytest", "Docker", "Vercel", "GitHub Actions"] },
      { title: "IA", items: ["Gemini", "OpenAI", "PyTorch", "scikit-learn"] }
    ]
  },
  background: {
    en: [
      "I am an officer in the Brazilian Marine Corps. Military service taught me discipline, responsibility, leadership and calm execution under pressure.",
      "In software I apply the same rhythm: understand the mission, break down the problem, document decisions, validate with tests and ship usable systems."
    ],
    pt: [
      "Sou oficial do Corpo de Fuzileiros Navais da Marinha do Brasil. A carreira militar me ensinou disciplina, responsabilidade, liderança e execução sob pressão.",
      "No software aplico o mesmo ritmo: entender a missão, decompor o problema, documentar decisões, validar com testes e entregar sistemas usáveis."
    ]
  },
  education: {
    en: [
      "FGV, MBA in Artificial Intelligence Applied to Military Systems (lato sensu postgraduate specialization, 400 hours), January 2024 to March 2025.",
      "Final project: YOLOv10-based computer vision system for military vehicle detection and classification.",
      "Brazilian Naval Academy (Escola Naval), Bachelor's degree in Naval Science (Mechanical Engineering track), 2014 to 2019.",
      "Brazilian Naval College (Colégio Naval), 2011 to 2013."
    ],
    pt: [
      "FGV, MBA em Inteligência Artificial Aplicada a Sistemas Militares (pós-graduação lato sensu, 400 horas), janeiro de 2024 a março de 2025.",
      "Projeto final: sistema de visão computacional com YOLOv10 para detecção e classificação de veículos militares.",
      "Escola Naval, Bacharelado em Ciências Navais (habilitação em Mecânica), 2014 a 2019.",
      "Colégio Naval, 2011 a 2013."
    ]
  },
  certifications: {
    en: [
      "CS50x Introduction to Computer Science, Harvard University.",
      "React Developer and JavaScript Developer, DIO.",
      "Mercado Pago Checkout Pro developer credential.",
      "AWS Certified Developer – Associate (DVA-C02), in preparation."
    ],
    pt: [
      "CS50x Introduction to Computer Science, Harvard University.",
      "React Developer e JavaScript Developer, DIO.",
      "Credencial de desenvolvedor Mercado Pago Checkout Pro.",
      "AWS Certified Developer – Associate (DVA-C02), em preparação."
    ]
  },
  languages: {
    en: ["Portuguese: native", "English: advanced", "Spanish: advanced", "French: beginner"],
    pt: ["Português: nativo", "Inglês: avançado", "Espanhol: avançado", "Francês: iniciante"]
  },
  services: {
    en: ["Web development", "Application development", "AI automation", "Full-stack MVPs"],
    pt: ["Desenvolvimento web", "Desenvolvimento de aplicativos", "Automação com IA", "MVPs full stack"]
  },
  resume: {
    en: {
      title: "Resume",
      subtitle: "Plain-text version for quick reading.",
      sections: englishResumeSections
    },
    pt: {
      title: "Currículo",
      subtitle: "Versão em texto simples para leitura rápida.",
      sections: portugueseResumeSections
    }
  }
};
