/**
 * Capability levels describe the evidence on this site, not ability.
 *
 * - demonstrated: hands-on, and shown in a public project linked as evidence.
 * - working:      hands-on, done in practice; no public project on this site shows it yet.
 * - developing:   actively building depth in it.
 */
export type Level = "demonstrated" | "working" | "developing";

export const levelMeta: Record<Level, { label: string; description: string }> = {
  demonstrated: {
    label: "Demonstrated",
    description: "Hands-on, and shown in a public project on this site that you can inspect.",
  },
  working: {
    label: "Hands-on",
    description: "Part of how I work. There's no public project of it on this site yet.",
  },
  developing: {
    label: "Developing",
    description: "Actively building depth in it.",
  },
};

export type Capability = {
  name: string;
  level: Level;
  context: string;
  /** Project slugs that evidence this capability. */
  evidence?: string[];
};

export type CapabilityGroup = {
  id: string;
  title: string;
  summary: string;
  items: Capability[];
};

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: "frontend",
    title: "Frontend engineering",
    summary: "Accessible, fast interfaces that keep application state honest.",
    items: [
      {
        name: "TypeScript",
        level: "demonstrated",
        context: "Strict mode across APIs and front ends.",
        evidence: ["nuvita", "omniledger"],
      },
      {
        name: "JavaScript",
        level: "demonstrated",
        context: "Browser and Node code across the marketplace web client and API, and a vanilla-JS dealership site.",
        evidence: ["nuvita", "klick-autos"],
      },
      {
        name: "React",
        level: "demonstrated",
        context: "React 19 with TanStack Query in the marketplace client; this site is built with it.",
        evidence: ["nuvita"],
      },
      {
        name: "Next.js (App Router)",
        level: "demonstrated",
        context: "Next.js 16 marketplace client with a backend-for-frontend, and this portfolio.",
        evidence: ["nuvita"],
      },
      {
        name: "Tailwind CSS",
        level: "demonstrated",
        context: "Tailwind 4 design tokens and responsive layout for the marketplace client and this site.",
        evidence: ["nuvita", "klick-autos"],
      },
      {
        name: "Accessibility",
        level: "working",
        context: "Semantic landmarks, keyboard paths, focus management, automated axe checks.",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend engineering",
    summary: "Modular services where the important rules cannot be bypassed.",
    items: [
      { name: "Node.js", level: "demonstrated", context: "Services on Node 24.", evidence: ["nuvita", "omniledger"] },
      {
        name: "NestJS",
        level: "demonstrated",
        context: "21 modules: guards, pipes, interceptors, exception filters, event listeners.",
        evidence: ["nuvita", "omniledger"],
      },
      { name: "Express.js", level: "working", context: "Underlying HTTP layer for NestJS; middleware and routing." },
      {
        name: "Authentication & authorisation",
        level: "demonstrated",
        context: "JWT access and refresh rotation with reuse detection, RBAC, ownership-scoped queries.",
        evidence: ["nuvita"],
      },
      {
        name: "Application security",
        level: "demonstrated",
        context: "Signature-verified webhooks, rate limiting, hashed refresh tokens, safe error mapping.",
        evidence: ["nuvita"],
      },
      {
        name: "Queues & background jobs",
        level: "demonstrated",
        context: "BullMQ with backoff and idempotent jobs; Celery workers.",
        evidence: ["nuvita", "sensedoc"],
      },
      {
        name: "Python / FastAPI",
        level: "demonstrated",
        context: "Async APIs, Pydantic schemas, background workers.",
        evidence: ["sensedoc", "ai-agent-rag-service"],
      },
    ],
  },
  {
    id: "data",
    title: "Databases & data",
    summary: "Schemas that encode the business rules, and queries that respect them.",
    items: [
      {
        name: "PostgreSQL",
        level: "demonstrated",
        context: "Triggers, expression indexes, GIN indexes on enum arrays, row locking.",
        evidence: ["omniledger", "nuvita"],
      },
      {
        name: "Prisma ORM",
        level: "demonstrated",
        context: "Prisma 7 with the pg adapter, transactions and centralised error mapping.",
        evidence: ["nuvita"],
      },
      {
        name: "SQL migrations",
        level: "demonstrated",
        context: "Hand-written SQL migrations with node-pg-migrate.",
        evidence: ["omniledger"],
      },
      {
        name: "Database architecture",
        level: "demonstrated",
        context: "Snapshots for history, derived statuses, one database per service.",
        evidence: ["nuvita", "omniledger"],
      },
      {
        name: "Redis",
        level: "demonstrated",
        context: "Versioned read-through cache and queue backend.",
        evidence: ["nuvita"],
      },
      {
        name: "pgvector",
        level: "demonstrated",
        context: "Embeddings with an HNSW index for retrieval.",
        evidence: ["sensedoc"],
      },
      {
        name: "MongoDB",
        level: "developing",
        context: "Document modelling fundamentals; not used in a public project yet.",
      },
    ],
  },
  {
    id: "apis",
    title: "APIs & integrations",
    summary: "Contracts that are versioned, documented and safe to retry.",
    items: [
      {
        name: "REST API design",
        level: "demonstrated",
        context: "Versioned prefix, pagination, filtering, consistent status codes, OpenAPI.",
        evidence: ["nuvita", "sensedoc"],
      },
      {
        name: "Payments (Stripe)",
        level: "demonstrated",
        context: "PaymentIntents with an idempotent, signature-verified webhook.",
        evidence: ["nuvita"],
      },
      {
        name: "Realtime (Socket.IO)",
        level: "demonstrated",
        context: "Write first, push second notifications.",
        evidence: ["nuvita"],
      },
      {
        name: "Object storage",
        level: "demonstrated",
        context: "Presigned direct-to-bucket uploads (S3, R2, MinIO).",
        evidence: ["nuvita"],
      },
      {
        name: "Transactional email",
        level: "demonstrated",
        context: "Resend behind a retrying queue; this site's contact form.",
        evidence: ["nuvita"],
      },
    ],
  },
  {
    id: "support",
    title: "Technical troubleshooting & operations",
    summary: "Structured diagnosis across apps, operating systems and networks.",
    items: [
      {
        name: "Application troubleshooting",
        level: "demonstrated",
        context: "Root-causing data, schema and integration faults; reproducing and triaging customer-facing issues.",
        evidence: ["nuvita", "hercules-support"],
      },
      {
        name: "Linux fundamentals",
        level: "working",
        context: "Daily driver for development: shell, processes, permissions, services, Docker.",
      },
      {
        name: "Windows fundamentals",
        level: "working",
        context: "User environment, settings, drivers, common application issues.",
      },
      {
        name: "Network & DNS troubleshooting",
        level: "working",
        context: "Layered checks: link, IP, DNS resolution, ports, TLS, application.",
      },
      {
        name: "Hardware & software issues",
        level: "working",
        context: "Isolating peripheral, driver, OS and application causes.",
      },
      {
        name: "User accounts & access",
        level: "working",
        context: "Least privilege; role-based access modelled in code.",
        evidence: ["nuvita"],
      },
      {
        name: "Containers & local environments",
        level: "demonstrated",
        context: "Docker Compose stacks with Postgres, Redis and workers.",
        evidence: ["sensedoc", "omniledger"],
      },
    ],
  },
  {
    id: "customer",
    title: "Technical customer support",
    summary: "Clear communication with people who are blocked and need an answer.",
    items: [
      {
        name: "Technical documentation",
        level: "demonstrated",
        context: "READMEs, design notes, walkthroughs and a customer troubleshooting guide.",
        evidence: ["nuvita", "sensedoc", "omniledger", "hercules-support"],
      },
      {
        name: "Root cause analysis",
        level: "demonstrated",
        context: "Symptom, cause, fix and prevention for five real Nuvita incidents, recorded with the code.",
        evidence: ["nuvita"],
      },
      {
        name: "Incident & ticket workflow",
        level: "demonstrated",
        context:
          "Triage by impact × urgency, response targets, escalation with evidence; built into Nuvita's support desk.",
        evidence: ["nuvita", "hercules-support"],
      },
      {
        name: "Help desk platforms",
        level: "demonstrated",
        context: "Zendesk; built a help desk into Nuvita with a queue, SLAs, macros and lookups.",
        evidence: ["nuvita"],
      },
      {
        name: "Customer communication",
        level: "working",
        context:
          "Plain-language updates, expectation setting, confirming resolution. Canned replies with a house style in Nuvita; sample replies in the Hercules case study.",
        evidence: ["nuvita", "hercules-support"],
      },
      {
        name: "Product testing and bug reporting",
        level: "demonstrated",
        context: "Repro steps, expected vs actual, severity and priority, written so engineering can act on them.",
        evidence: ["hercules-support"],
      },
      {
        name: "Remote assistance & onboarding",
        level: "working",
        context: "Remote desktop sessions, guided setup, reproducible steps, follow-up documentation.",
      },
    ],
  },
  {
    id: "ai",
    title: "AI engineering",
    summary: "LLMs as dependable components: schema-bound, evaluated and cited.",
    items: [
      {
        name: "LLM integration",
        level: "demonstrated",
        context: "OpenAI and Gemini via SDKs and LangChain.",
        evidence: ["sensedoc", "ai-agent-rag-service"],
      },
      {
        name: "Structured extraction",
        level: "demonstrated",
        context: "Runtime Pydantic schemas, re-prompting, model fallback.",
        evidence: ["sensedoc"],
      },
      {
        name: "RAG & vector search",
        level: "demonstrated",
        context: "Chunking, embeddings, retrieval, cited answers, refusal.",
        evidence: ["sensedoc", "ai-agent-rag-service"],
      },
      {
        name: "Tool calling / agents",
        level: "demonstrated",
        context: "Typed tool definitions resolved before a streamed answer.",
        evidence: ["ai-agent-rag-service"],
      },
      {
        name: "Evaluation",
        level: "demonstrated",
        context: "Labelled sets, accuracy, cost and latency per route.",
        evidence: ["sensedoc", "domain-classifier"],
      },
      {
        name: "Fine-tuning",
        level: "demonstrated",
        context: "DistilBERT with Transformers Trainer.",
        evidence: ["domain-classifier"],
      },
      {
        name: "Multi-step agents",
        level: "developing",
        context: "Planning, memory and evaluation for longer agent workflows.",
      },
    ],
  },
  {
    id: "tooling",
    title: "Tools & infrastructure",
    summary: "The unglamorous parts that keep a codebase healthy.",
    items: [
      {
        name: "Git & GitHub",
        level: "demonstrated",
        context: "Public repositories, conventional history.",
        evidence: ["nuvita", "omniledger"],
      },
      {
        name: "CI (GitHub Actions)",
        level: "demonstrated",
        context: "Format, lint, test, build, typecheck and e2e on every push.",
        evidence: ["omniledger"],
      },
      {
        name: "Testing",
        level: "demonstrated",
        context: "Jest, pytest, Playwright, Vitest; unit and end-to-end.",
        evidence: ["nuvita", "sensedoc"],
      },
      {
        name: "Docker",
        level: "demonstrated",
        context: "Compose stacks for local parity.",
        evidence: ["sensedoc", "omniledger"],
      },
      {
        name: "Nx monorepos",
        level: "working",
        context: "Workspace tasks and project graph.",
        evidence: ["omniledger"],
      },
      { name: "Vercel", level: "working", context: "This site is built for Vercel deployment." },
      { name: "AWS", level: "working", context: "S3 object storage and core AWS services." },
      { name: "Cloudflare", level: "working", context: "R2 object storage and DNS." },
      {
        name: "Sentry",
        level: "demonstrated",
        context: "Error tracking on the Nuvita API, alongside request-id logging.",
        evidence: ["nuvita"],
      },
      {
        name: "OpenTelemetry",
        level: "working",
        context: "Traces and spans across services; the basis of Sentry's Node SDK.",
      },
    ],
  },
];
