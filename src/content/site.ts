/**
 * Single source of truth for personal facts.
 *
 * Everything here is rendered on the public site. Only put verified facts here:
 * optional fields left `undefined` are hidden everywhere (no broken links, no
 * placeholder text).
 */

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3200";
}

export const site = {
  name: "Moses Oparah",
  shortName: "Moses",
  handle: "devxmoses",
  url: resolveSiteUrl(),

  /** One line a recruiter can read in a glance. */
  role: "Technical & IT support and software engineer: full-stack and AI",
  headline: {
    lead: "I offer technical and IT support, and build reliable software",
    emphasis: "from full-stack apps to AI integration.",
  },
  intro:
    "I take technical issues from first report to root cause, with clear updates for the person affected. I also build full-stack products in TypeScript, bring LLMs into them, and deliver websites for clients.",

  description:
    "Moses Oparah works across technical and IT support (triage, root cause analysis, escalation), full-stack development (TypeScript, Node.js, Next.js, PostgreSQL) and AI engineering (Python, RAG, LLM integration).",

  availability: {
    /** Set to false to hide the availability indicator everywhere. */
    open: true,
    label: "Open to new roles",
    detail: "Technical and IT support, software engineering (backend and full-stack), and AI engineering.",
  },

  /** Public contact address. Change to a custom-domain alias if you have one. */
  email: "mosesoparah@gmail.com",
  github: "https://github.com/devxmoses",
  /** Add your LinkedIn profile URL to show it across the site. */
  linkedin: "https://www.linkedin.com/in/mosesoparah" as string | undefined,
  /** e.g. "Lagos, Nigeria". Hidden when undefined. */
  location: "Nigeria" as string | undefined,
  /** e.g. "WAT (UTC+1)". Hidden when undefined. */
  timezone: undefined as string | undefined,
  workPreference: "Remote, hybrid or on-site",

  resume: {
    /** Page where visitors pick which CV to download. Every "Resume" link points here. */
    page: "/resume",
    /** One CV per kind of role. Replace a PDF in public/ to update it. */
    versions: [
      {
        id: "software-engineer",
        label: "Software Engineer",
        summary: "Full-stack, backend and payments.",
        pdf: "/moses-oparah-software-engineer-cv.pdf",
      },
      {
        id: "ai-engineer",
        label: "AI Engineer",
        summary: "LLM apps, RAG and AI agents.",
        pdf: "/moses-oparah-ai-engineer-cv.pdf",
      },
      {
        id: "technical-support",
        label: "Technical Support Engineer",
        summary: "Tier 2/3 support, triage and incident response.",
        pdf: "/moses-oparah-technical-support-cv.pdf",
      },
    ],
  },
} as const;

export const navigation = [
  { href: "/technical-support", label: "Technical Support" },
  { href: "/software-engineering", label: "Software Engineering" },
  { href: "/works", label: "Works" },
  { href: "/about", label: "About" },
  { href: "/business", label: "Business" },
] as const;

export const tracks = [
  {
    id: "guide",
    index: "01",
    title: "Resolve",
    discipline: "Technical customer support",
    summary:
      "Handle customer support tickets from first report to root cause: triage, reproduce, isolate, fix or escalate with evidence, and keep the customer informed with clear updates.",
    href: "/technical-support",
    cta: "The support method",
    highlights: [
      "Ticket handling",
      "Triage",
      "Root cause analysis",
      "Escalation",
      "Customer communication",
      "Documentation",
    ],
  },
  {
    id: "build",
    index: "02",
    title: "Build",
    discipline: "Full-stack engineering",
    summary:
      "Products end to end in TypeScript: Next.js and React interfaces on Node.js APIs, with tests that check real behaviour.",
    href: "/works",
    cta: "See the case studies",
    highlights: ["TypeScript", "Next.js", "React", "NestJS", "Testing"],
  },
  {
    id: "troubleshoot",
    index: "03",
    title: "Maintenance",
    discipline: "IT support",
    summary:
      "Keep people and their workplace technology running: devices, operating systems, software, accounts and access, and network connectivity, handled through the help desk.",
    href: "/technical-support",
    cta: "Technical support",
    highlights: ["Help desk", "Hardware & devices", "Accounts & access", "Software & OS", "Networks & connectivity"],
  },
  {
    id: "architect",
    index: "04",
    title: "Architect",
    discipline: "Backend & data",
    summary: "APIs, data models and business rules in PostgreSQL that hold up under concurrency, retries and change.",
    href: "/software-engineering",
    cta: "Backend engineering",
    highlights: ["PostgreSQL", "Prisma", "REST APIs", "Auth & RBAC", "Queues"],
  },
  {
    id: "integrate",
    index: "05",
    title: "Integrate",
    discipline: "AI integration",
    summary:
      "LLMs inside real products: structured extraction, retrieval with citations and tool calling, measured before it ships.",
    href: "/software-engineering",
    cta: "AI engineering",
    highlights: ["Python", "LLM APIs", "RAG", "Tool calling", "Evaluation"],
  },
] as const;

export type Track = (typeof tracks)[number]["id"];
