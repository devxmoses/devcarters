/**
 * Experience timeline.
 *
 * Only add verified entries. Empty lists are hidden on the site, so leave a
 * list empty rather than adding placeholder text.
 */

export type ExperienceKind = "Employment" | "Freelance" | "Independent";

export type ExperienceEntry = {
  kind: ExperienceKind;
  title: string;
  organisation: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  stack?: string[];
  /** Optional link to a case study on this site. */
  href?: string;
  /** Support-focused version of this role, shown on /technical-support (matches the support CV). */
  support?: Pick<ExperienceEntry, "title" | "summary" | "highlights" | "stack">;
  /** One-line summary covering both the engineering and the support side, for the combined history. */
  combinedSummary?: string;
  /** Which bullets the combined history keeps: indexes into `highlights` and `support.highlights`. */
  combinedPick?: { engineering: number[]; support: number[] };
};

/**
 * Employment roles. Example shape:
 * {
 *   kind: "Employment",
 *   title: "IT Support Specialist",
 *   organisation: "Company name",
 *   period: "2023 – 2025",
 *   location: "City, Country",
 *   summary: "One sentence on the role.",
 *   highlights: ["Measurable outcome", "Responsibility"],
 * }
 */
export const roles: ExperienceEntry[] = [
  {
    kind: "Employment",
    title: "AI Software Engineer",
    organisation: "Rivers State Law Reports",
    period: "Nov 2025 – Present",
    summary: "Built and run a law reports platform in TypeScript and Python for 1,500+ lawyers.",
    combinedSummary:
      "Built and run a law reports platform in TypeScript and Python for 1,500+ lawyers, and provide its Tier 2/3 technical support.",
    // Pipeline, RAG + LangGraph, evaluation; then repro, triage, known-bug tracking (skips a second 75% claim).
    combinedPick: { engineering: [1, 2, 3], support: [0, 1, 2] },
    highlights: [
      "Architected the platform so 1,500+ lawyers can search and research across 1,000+ judgments.",
      "Built a document-processing pipeline that turns 1,000+ court judgments into structured, searchable records with 95% field-level accuracy.",
      "Deployed a RAG research assistant that automates 75% of research queries, and a LangGraph workflow that cut case summary and headnote turnaround from 6 hours to 30 minutes.",
      "Added a CI/CD LLM evaluation pipeline with DeepEval and LangSmith that raised answer accuracy from 68% to 92% and cut inference costs by 45% through prompt caching and model routing.",
    ],
    stack: ["TypeScript", "Python", "LangGraph", "RAG", "pgvector", "DeepEval", "LangSmith"],
    support: {
      title: "AI Software Engineer, Technical Support",
      summary:
        "Tier 2/3 support for 1,500+ legal professionals on a TypeScript, React and Python law reports platform.",
      highlights: [
        "Reproduced edge-case bugs to keep lawyers' daily research running without interruption.",
        "Triaged escalations in Jira and diagnosed root causes from Sentry and Datadog logs and traces, API checks and minimal test cases, then explained the findings in plain language.",
        "Fixed recurring issues by tracking known bugs to resolution and updating the public and internal knowledge base in Notion, improving reliability and self-service resolution.",
        "Launched an AI assistant and automated support workflow that deflects 75% of routine queries, leaving the team free for high-priority issues.",
      ],
      stack: ["Jira", "Sentry", "Datadog", "Notion", "TypeScript", "Python"],
    },
  },
  {
    kind: "Employment",
    title: "Software Developer",
    organisation: "Mega Business Ltd (formerly Primax Solutions)",
    period: "Sep 2023 – Nov 2025",
    location: "Part-time, remote",
    summary: "Full-stack applications and AI features for the company's software products.",
    combinedSummary:
      "Full-stack applications, AI features and technical support for the company's software products and their clients.",
    // 10+ apps, Redis, webhooks; then ticket volume and CSAT, incidents, playbooks.
    combinedPick: { engineering: [0, 2, 3], support: [0, 2, 3] },
    highlights: [
      "Shipped 10+ full-stack applications in TypeScript, Python, Next.js, Node.js and PostgreSQL, serving 5K+ monthly active users.",
      "Integrated LLM features with LangChain and the Vercel AI SDK, increasing click-through rates by 30%.",
      "Cut API response times by 60% by caching LLM and API responses in Redis.",
      "Designed idempotent Paystack and Stripe webhooks that process 10K+ transactions a month.",
      "Shipped with Docker and automated CI/CD across AWS and Vercel, with tests on every build.",
    ],
    stack: ["TypeScript", "Python", "Next.js", "Node.js", "PostgreSQL", "Redis", "Docker"],
    support: {
      title: "Software Developer, Technical Support",
      summary: "Technical support for clients using the company's software products.",
      highlights: [
        "Resolved 50+ tickets a day at peak, with a 25-minute median resolution time and 94% CSAT.",
        "Advised clients on API and webhook integrations, reproducing and debugging live production issues in Postman to speed up onboarding.",
        "Led first response on 15+ production incidents, posting real-time updates on Statuspage and shipping hotfixes.",
        "Wrote troubleshooting playbooks and self-service guides that cut repeat tickets by 50%.",
      ],
      stack: ["Zendesk", "Postman", "Statuspage", "REST APIs", "Webhooks"],
    },
  },
  {
    kind: "Employment",
    title: "Full Stack Developer",
    organisation: "Capstone Wallet",
    period: "Mar 2022 – Sep 2023",
    summary: "Core features of a blockchain-based crypto wallet for 10,000+ active users.",
    highlights: [
      "Built on-chain fund transfers, bill payments and real-time transaction history.",
      "Developed secure REST payment APIs in Node.js, cutting average response time by 35%, and integrated Stripe for instant funding and withdrawals.",
      "Implemented KYC identity verification, OTP, biometric login, JWT sessions and data encryption in line with PCI-DSS and KYC/AML standards.",
      "Designed the transaction ledger and automated reconciliation between on-chain activity and payment providers, improving query performance by 40%.",
    ],
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Stripe", "JWT"],
  },
  {
    kind: "Employment",
    title: "Full Stack Developer",
    organisation: "Aiderich",
    period: "Mar 2021 – Mar 2022",
    summary: "Multi-tenant marketplace with isolated vendor workflows and admin tooling.",
    highlights: [
      "Delivered 20+ features in Agile sprints for the core business operations.",
      "Built a location-aware dispatch engine that improved routing and order assignment for 500+ orders a month.",
      "Reduced production incidents by 35% by fixing recurring bugs and hardening error handling.",
      "Built a guided setup flow with in-app prompts and progress tracking that shortened onboarding for new customers.",
    ],
    stack: ["TypeScript", "Node.js", "React", "PostgreSQL"],
  },
];

/**
 * Full work history: each role with its engineering and support work combined, under both titles.
 * Shown on the home page. The Software Engineering and Technical Support pages show one side each.
 */
export const experience: ExperienceEntry[] = roles.map((e) =>
  e.support
    ? {
        ...e,
        title: e.support.title,
        summary: e.combinedSummary ?? e.summary,
        highlights: e.combinedPick
          ? [
              ...e.combinedPick.engineering.map((i) => e.highlights[i]),
              ...e.combinedPick.support.map((i) => e.support!.highlights[i]),
            ]
          : [...e.highlights, ...e.support.highlights],
        stack: [...new Set([...(e.stack ?? []), ...(e.support.stack ?? [])])],
      }
    : e,
);

/** Independent engineering, taken from public repositories. */
export const independentWork: ExperienceEntry[] = [
  {
    kind: "Independent",
    title: "Full-stack engineer: Nuvita marketplace",
    organisation: "Personal project",
    period: "Aug – Dec 2026",
    summary:
      "Multi-vendor commerce platform with atomic checkout, split fulfilment, Stripe Connect payouts and a built-in support desk.",
    highlights: [
      "24 Node.js backend modules and a Next.js 16 web client, with 708 automated tests (601 unit, 107 end-to-end).",
      "Support desk with priority-based queue, first-response targets, escalation, customer and order lookup, and system status.",
      "Root-cause write-ups of five real incidents, three reported by customers, each ending in a change that stops it recurring.",
    ],
    stack: ["NestJS", "Next.js", "Prisma", "PostgreSQL", "Redis", "Stripe"],
    href: "/works/nuvita",
  },
  {
    kind: "Independent",
    title: "Backend engineer: OmniLedger",
    organisation: "Personal project",
    period: "Oct 2026 – present",
    summary: "Double-entry, multi-currency payments ledger in an Nx monorepo.",
    highlights: [
      "Ledger invariants enforced in the service and again by PostgreSQL triggers.",
      "Idempotent posting, reversals and row locking against concurrent overspend.",
      "CI that runs format, lint, test, build, typecheck and e2e.",
    ],
    stack: ["NestJS", "PostgreSQL", "SQL", "Nx", "GitHub Actions"],
    href: "/works/omniledger",
  },
  {
    kind: "Independent",
    title: "AI engineer: SenseDoc",
    organisation: "Personal project",
    period: "Oct 2026",
    summary: "Document extraction and cited question answering over uploaded files.",
    highlights: [
      "Schema-bound LLM extraction with validation, confidence scoring and human review.",
      "pgvector retrieval with document and page citations.",
      "An evaluation harness measuring accuracy, latency and cost per route.",
    ],
    stack: ["Python", "FastAPI", "LangChain", "pgvector", "Celery"],
    href: "/works/sensedoc",
  },
  {
    kind: "Independent",
    title: "Technical support and product testing: Hercules AI app builder",
    organisation: "Personal project",
    period: "Dec 2026",
    summary:
      "Handled what went wrong in an AI app builder as its technical support team would, after testing it as a customer by building a sales CRM.",
    highlights: [
      "Six issues reproduced, triaged by severity and priority, and routed to engineering, product, sales or trust and safety.",
      "Plain-language customer replies and a troubleshooting guide for non-technical customers, including paying from Europe.",
      "Product testing across four builds, and a 29-case test plan covering sign-up, login and data isolation between organisations.",
    ],
    stack: ["Ticket triage", "Escalation", "Help-centre writing", "DevTools"],
    href: "/works/hercules-support",
  },
  {
    kind: "Independent",
    title: "ML engineer: domain classifier, and the agent & RAG service",
    organisation: "Personal projects",
    period: "Oct 2026",
    summary: "Fine-tuned DistilBERT for text classification. Built a FastAPI service for tool calling and retrieval.",
    highlights: [
      "Transformers Trainer with macro-F1 checkpointing and error analysis.",
      "Streamed answers after resolving typed tool calls.",
    ],
    stack: ["PyTorch", "Transformers", "FastAPI", "OpenAI"],
    href: "/works/domain-classifier",
  },
];

export type Certification = { name: string; issuer: string; year: string; href?: string };
/** Add verified certifications only. */
export const certifications: Certification[] = [];

export type Education = { qualification: string; institution: string; period: string };
/** Add verified education only. */
export const education: Education[] = [
  {
    qualification: "Bachelor of Science in Computer Science",
    institution: "University of Nigeria, Nsukka",
    period: "Jul 2022 – Sep 2025",
  },
];
