import type { Localized } from "../i18n/language";

type ProjectLink = {
  type: "demo" | "caseStudy" | "repo";
  href: string;
};

export type Project = {
  name: string;
  featured: boolean;
  stack: string[];
  links: ProjectLink[];
  summary: Localized<string>;
  problem: Localized<string>;
  architecture: Localized<string>;
  highlights: Localized<string[]>;
  talkingPoints: Localized<string[]>;
};

export const projects: Project[] = [
  {
    name: "E-commerce & Services Platform",
    featured: true,
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma 7", "PostgreSQL", "MercadoPago", "Gemini AI", "Cloudflare R2"],
    links: [
      { type: "demo", href: "https://vendaprodutosonline.vercel.app" },
      { type: "caseStudy", href: "https://github.com/helberjf/ecommerce-platform-casestudy" }
    ],
    summary: {
      en: "A commerce and scheduling platform that combines physical products, bookable services, payments, CRM, dashboards and AI-assisted workflows.",
      pt: "Uma plataforma de e-commerce e agendamentos que combina produtos físicos, serviços agendáveis, pagamentos, CRM, dashboards e fluxos com IA."
    },
    problem: {
      en: "Small businesses often need products, services, customer management, payments and analytics in one place instead of disconnected tools.",
      pt: "Pequenos negócios precisam reunir produtos, serviços, gestão de clientes, pagamentos e análises em um só lugar, em vez de ferramentas desconectadas."
    },
    architecture: {
      en: "Single Next.js App Router application with 40+ REST route handlers, PostgreSQL/Supabase through Prisma, NextAuth v5 RBAC, Cloudflare R2 media storage, MercadoPago/Pix webhooks and Google Gemini features wired into product and support workflows.",
      pt: "Aplicação única em Next.js App Router com 40+ rotas REST, PostgreSQL/Supabase via Prisma, RBAC com NextAuth v5, Cloudflare R2 para mídia, webhooks MercadoPago/Pix e recursos Google Gemini nos fluxos de produto e suporte."
    },
    highlights: {
      en: ["HMAC-verified payment webhooks before mutating orders.", "Role-based dashboards for customer, staff and admin users.", "SEO-aware SSG/SSR/ISR strategy across public routes.", "Rate limiting, Zod validation, bcrypt/JWT flows and RBAC."],
      pt: ["Webhooks de pagamento verificados com HMAC antes de alterar pedidos.", "Dashboards por perfil para cliente, equipe e administrador.", "Estratégia de SEO com SSG/SSR/ISR nas rotas públicas.", "Rate limiting, validação com Zod, fluxos bcrypt/JWT e RBAC."]
    },
    talkingPoints: {
      en: ["Explain how payments, order state and webhook verification were modeled.", "Discuss why private commercial source was documented through a public case study.", "Walk through how Gemini is used in real workflows instead of being added as decoration."],
      pt: ["Explicar como pagamentos, estado de pedidos e verificação de webhooks foram modelados.", "Discutir por que o código comercial privado foi documentado em estudo de caso público.", "Mostrar como o Gemini entra em fluxos reais, não como detalhe decorativo."]
    }
  },
  {
    name: "AWS Warehouse Intake",
    featured: true,
    stack: ["TypeScript", "ECS / Fargate", "DynamoDB", "SQS", "CloudFormation", "Docker", "OpenAPI"],
    links: [
      { type: "demo", href: "https://aws-warehouse-intake.vercel.app" },
      { type: "repo", href: "https://github.com/helberjf/aws-warehouse-intake" }
    ],
    summary: {
      en: "A multi-warehouse receiving application on ECS/Fargate, DynamoDB and SQS, without Lambda: barcode receiving, serialized and bulk stock, and per-warehouse permissions. The live demo is a read-only frontend with fictional data.",
      pt: "Aplicação de recebimento em vários armazéns com ECS/Fargate, DynamoDB e SQS, sem Lambda: recebimento por código de barras, estoque serializado e a granel e permissões por armazém. A demo no ar é um frontend somente leitura com dados fictícios."
    },
    problem: {
      en: "Receiving stock must not double-count when scanners retry, messages repeat or a worker crashes mid-update.",
      pt: "O recebimento não pode contar estoque em dobro quando o leitor repete o envio, a mensagem chega duplicada ou o worker cai no meio da atualização."
    },
    architecture: {
      en: "One container image runs three roles on ECS/Fargate behind an HTTPS load balancer: a receiving API that accepts atomically with a durable outbox, a leased outbox publisher, and an inventory worker consuming SQS with conditional DynamoDB transactions and a dead-letter queue.",
      pt: "Uma imagem de container roda três papéis no ECS/Fargate atrás de um load balancer HTTPS: API de recebimento com aceite atômico e outbox durável, publicador do outbox com lease e worker de estoque consumindo SQS com transações condicionais no DynamoDB e dead-letter queue."
    },
    highlights: {
      en: ["Atomic acceptance and durable publication intent before returning 202.", "Protection against repeated HTTP requests, business references and queue deliveries.", "Serial-number uniqueness across warehouses within one organization.", "CloudFormation deployment, OpenAPI contract, integration and load tests."],
      pt: ["Aceite atômico e intenção de publicação durável antes de responder 202.", "Proteção contra requisições repetidas, referências de negócio e entregas duplicadas da fila.", "Número de série único entre armazéns da mesma organização.", "Deploy em CloudFormation, contrato OpenAPI, testes de integração e de carga."]
    },
    talkingPoints: {
      en: ["Explain why ECS/Fargate instead of Lambda for this workload.", "Discuss at-least-once SQS delivery and one stock effect per movement.", "Walk through the capacity plan for many warehouses."],
      pt: ["Explicar por que ECS/Fargate em vez de Lambda neste caso.", "Discutir entrega at-least-once do SQS e um único efeito de estoque por movimento.", "Percorrer o plano de capacidade para muitos armazéns."]
    }
  },
  {
    name: "Logs Microservices",
    featured: true,
    stack: ["Express 5", "BullMQ", "Redis", "PostgreSQL", "Zod", "Pino", "Prometheus", "Docker"],
    links: [{ type: "repo", href: "https://github.com/helberjf/logs-microservices" }],
    summary: {
      en: "A structured-log ingestion pipeline with REST API, async worker, PostgreSQL persistence, search, stats, Prometheus metrics, OpenAPI and Docker.",
      pt: "Pipeline de ingestão de logs estruturados com API REST, worker assíncrono, persistência PostgreSQL, busca, estatísticas, métricas Prometheus, OpenAPI e Docker."
    },
    problem: {
      en: "Log ingestion should respond quickly, validate contracts and process writes reliably without coupling client latency to database persistence.",
      pt: "Ingestão de logs deve responder rápido, validar contratos e processar gravações com confiabilidade sem acoplar latência do cliente ao banco."
    },
    architecture: {
      en: "Express validates requests with Zod, records ingest jobs in PostgreSQL, enqueues BullMQ jobs in Redis and a worker persists logs with retry/backoff and dead-letter tracking.",
      pt: "Express valida requisições com Zod, registra jobs no PostgreSQL, enfileira BullMQ no Redis e um worker persiste logs com retry/backoff e dead letters."
    },
    highlights: {
      en: ["202 Accepted ingestion with async processing.", "Idempotency through dedupeKey.", "Keyset pagination, JSONB filters and simple full-text search.", "Prometheus metrics, health checks, Docker Compose and automated tests."],
      pt: ["Ingestão 202 Accepted com processamento assíncrono.", "Idempotência via dedupeKey.", "Paginação keyset, filtros JSONB e busca textual simples.", "Métricas Prometheus, health checks, Docker Compose e testes automatizados."]
    },
    talkingPoints: {
      en: ["Explain the queue/worker pattern and why it protects API latency.", "Discuss idempotency and dead-letter handling.", "Walk through database indexes and search trade-offs."],
      pt: ["Explicar o padrão fila/worker e como ele protege a latência da API.", "Discutir idempotência e tratamento de dead letters.", "Percorrer índices de banco e trade-offs de busca."]
    }
  },
  {
    name: "Tutor and Professor",
    featured: true,
    stack: ["Next.js", "FastAPI", "TypeScript", "Python", "PostgreSQL", "SQLModel", "Playwright"],
    links: [
      { type: "demo", href: "https://tutorprofessor.vercel.app" },
      { type: "repo", href: "https://github.com/helberjf/tutor-professor" }
    ],
    summary: {
      en: "A full-stack study platform that brings lessons, practice questions, spaced repetition and study planning into one account, with sessions that resume where the learner stopped.",
      pt: "Plataforma de estudos full stack que reúne aulas, questões, repetição espaçada e plano de estudos em uma conta, com sessões que continuam de onde o aluno parou."
    },
    problem: {
      en: "AI learning tools need validated generation, persistence and review flows rather than one-off prompts.",
      pt: "Ferramentas de estudo com IA precisam de geração validada, persistência e revisão, não apenas prompts isolados."
    },
    architecture: {
      en: "Next.js web app and FastAPI API, deployed on Vercel with Supabase PostgreSQL. AI providers are configurable, generated content is validated before it is saved, and browser speech is the fallback for the optional voice service.",
      pt: "Web em Next.js e API em FastAPI, publicadas na Vercel com PostgreSQL no Supabase. Os provedores de IA são configuráveis, o conteúdo gerado é validado antes de salvar e a voz do navegador é a alternativa ao serviço de voz opcional."
    },
    highlights: {
      en: ["Validated AI output before persistence to avoid corrupt study state.", "Spaced repetition across vocabulary, lesson questions and flashcards.", "Deterministic practice from curated lessons without an AI provider call.", "Python and Node checks plus Playwright end-to-end flows."],
      pt: ["Validação de saída de IA antes de persistir para evitar corromper estudos.", "Repetição espaçada para vocabulário, perguntas e flashcards.", "Prática determinística a partir de aulas curadas, sem chamada a provedor de IA.", "Verificações em Python e Node e fluxos end-to-end com Playwright."]
    },
    talkingPoints: {
      en: ["Discuss why AI-generated content must be validated before saving.", "Explain how account ownership is enforced in the API rather than the frontend.", "Show how product scope grew from English tutoring into a broader learning system."],
      pt: ["Discutir por que conteúdo gerado por IA precisa ser validado antes de salvar.", "Explicar como o isolamento por conta é garantido na API, não no frontend.", "Mostrar como o escopo cresceu de tutor de inglês para sistema de aprendizagem mais amplo."]
    }
  }
];

export const featuredProjects = projects.filter((project) => project.featured);
