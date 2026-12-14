/**
 * Engineering case studies. Every claim here is taken from the project's own
 * repository (README, design notes, test suites, evaluation results).
 */

export type ProjectCategory = "Backend" | "Full-stack" | "AI & ML" | "Data" | "Frontend" | "Support";
export type ProjectStatus = "In active development" | "Early stage" | "Working MVP" | "Complete";

export type ArchitectureNode = {
  label: string;
  detail?: string;
  planned?: boolean;
};

export type ArchitectureLayer = {
  name: string;
  nodes: ArchitectureNode[];
};

export type Screenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type CodeArtifact = {
  title: string;
  language: string;
  caption: string;
  code: string;
};

export type IssueRecord = {
  id: string;
  title: string;
  type: string;
  severity: number;
  priority: string;
  frequency: string;
};

export type Project = {
  /**
   * "engineering" (default) renders architecture and engineering decisions.
   * "support" relabels them as method and findings, and shows the issue log.
   */
  kind?: "engineering" | "support";
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  period: string;
  status: ProjectStatus;
  categories: ProjectCategory[];
  featured: boolean;
  /** Public GitHub repository. Omit only when the work isn't published as code. */
  repo?: string;
  live?: string;
  /** Shown in place of a source link when there is no public repo, e.g. client work. */
  sourceNote?: string;
  /** A downloadable write-up shipped in /public, e.g. a PDF report. */
  report?: { label: string; href: string };
  role: string;
  stack: string[];
  problem: string;
  contribution: string[];
  metrics: { value: string; label: string; note?: string }[];
  decisions: { title: string; body: string }[];
  architecture: { caption: string; layers: ArchitectureLayer[] };
  challenges: { challenge: string; solution: string }[];
  screenshots: Screenshot[];
  artifact?: CodeArtifact;
  /** Support case studies only: the issues logged, rendered as a table. */
  issues?: IssueRecord[];
  next?: string[];
};

export const projects: Project[] = [
  {
    slug: "nuvita",
    name: "Nuvita",
    tagline: "Multi-vendor marketplace for food, wellness, pets and livestock, with hands-on technical support",
    summary:
      "A Next.js, NestJS and PostgreSQL commerce platform where one cart spans many vendors, checkout is atomic, vendors are paid through Stripe Connect after delivery, and a built-in support desk works tickets against response targets. I also provided its technical support, taking customer-reported issues from first report to root cause, fix and written incident report.",
    period: "Aug – Dec 2026",
    status: "Complete",
    categories: ["Backend", "Full-stack", "Data", "Support"],
    featured: true,
    repo: "https://github.com/devxmoses/nuvita",
    role: "Sole engineer and technical support: domain modelling, API, web client, support desk, customer issues, tests and documentation",
    stack: [
      "TypeScript",
      "Next.js 16",
      "NestJS 11",
      "Customer support",
      "Ticket triage",
      "Root-cause analysis",
      "PostgreSQL 16",
      "Incident reports",
      "Runbooks",
      "Escalation",
      "React 19",
      "Prisma 7",
      "Redis",
      "BullMQ",
      "Stripe Connect",
      "Socket.IO",
      "S3 / R2 / MinIO",
      "Resend",
      "Sentry",
      "Tailwind CSS 4",
      "Jest",
      "Swagger",
    ],
    problem:
      "Marketplaces that serve people, pets and farms have awkward data. A salmon oil can suit both a dog and its owner, a single cart can contain products from five vendors who ship on their own schedules, and an order's history has to stay correct even after prices and addresses change. Most tutorials treat these as edge cases. Here they are the core of the domain.",
    contribution: [
      "Designed the domain model: users, vendors, products, variants, delivery zones, carts, split orders, payments, reviews and notifications.",
      "Built 19 domain modules and 5 infrastructure modules as a versioned REST API with OpenAPI documentation.",
      "Implemented JWT authentication with refresh-token rotation and reuse detection, role-based access and per-resource ownership guards.",
      "Built the Next.js 16 web client: storefront, customer account, vendor portal and admin console, behind a backend-for-frontend so the browser never holds a token.",
      "Paid vendors through Stripe Connect (Accounts v2) once each vendor order is delivered, with platform commission and vendor statements.",
      "Built a technical support desk: a ticket queue sorted by priority and first-response deadline, internal notes, canned replies, escalation to named teams, customer and order lookup, and a live system status page.",
      "Wrote the support practice behind it: priority from impact × urgency with response targets from 1 hour (P1) to 72 hours (P4), runbooks, escalation rules, house-style replies and root-cause write-ups of real incidents.",
      "Provided technical support: took customer reports from first symptom to root cause and fix, including an empty storefront after a release, pages that failed until reloaded, and a cart drawer that customers couldn't use to reach checkout.",
      "Wrote five incident reports, each with symptom, impact, root cause, fix, prevention and an observe → isolate → diagnose → resolve → prevent timeline.",
      "Wrote 601 unit tests and 107 end-to-end tests. The e2e suite boots the same app configuration as production.",
    ],
    metrics: [
      { value: "708", label: "automated tests", note: "601 unit · 107 end-to-end" },
      { value: "24", label: "NestJS modules", note: "19 domain · 5 infrastructure" },
      { value: "5", label: "incidents traced to root cause", note: "3 reported by customers" },
      { value: "1", label: "transaction per checkout", note: "split, price, decrement, write" },
    ],
    decisions: [
      {
        title: "Audience is a facet, not a parent category",
        body: "Category says what a product is (Dry Food, Supplements); a separate enum array of segments and a many-to-many to species say who it is for. This avoids cloning the same subtree under Pets, Livestock and People. The segment array uses a GIN index, because a B-tree cannot answer 'does this array contain PET'.",
      },
      {
        title: "One buyer order, one order per vendor",
        body: "Checkout groups the cart by vendor and writes a VendorOrder for each group. The buyer's Order status is derived from its children, never written directly, so it reads SHIPPED only once every live vendor has shipped. Vendor transitions are forward-only, so a delivered order cannot be walked back.",
      },
      {
        title: "Side effects run after the commit",
        body: "Notifications, emails and cache invalidation hang off domain events emitted once the transaction resolves. Each listener is guarded, so a failing email cannot fail or slow a checkout. Emails go through BullMQ with exponential backoff and deterministic job ids, so a repeated event cannot send the same email twice.",
      },
      {
        title: "Scoped reads instead of after-the-fact checks",
        body: "Ownership goes into the WHERE clause, so a query cannot return another user's row and forget to reject it. A foreign address returns 404, not 403, because a 403 would confirm the id exists.",
      },
      {
        title: "Every error carries a support reference",
        body: "Error pages and failed requests show the API's request id, which is on every log line for that request. Customers quote it in a ticket, or the error page opens one with it filled in, and an agent finds the exact request, status and error without asking the customer to reproduce anything.",
      },
      {
        title: "Priority comes from the customer's answer",
        body: "The new-ticket form asks how badly the problem affects them, and priority is set from impact × urgency. The queue sorts by priority, then by first-response deadline, with on track, at risk and overdue badges, so the most urgent ticket is always at the top.",
      },
      {
        title: "Snapshots over joins for history",
        body: "Product name, variant name, unit price and the full shipping address are frozen onto the order. Editing a product or an address later never rewrites a customer's order history.",
      },
    ],
    architecture: {
      caption: "Request path from client to storage.",
      layers: [
        {
          name: "Clients",
          nodes: [
            { label: "Next.js 16 web app", detail: "storefront · account" },
            { label: "Vendor & admin portals", detail: "orders · payouts · approvals" },
            { label: "Support desk", detail: "tickets · lookups · status" },
            { label: "Backend-for-frontend", detail: "httpOnly cookies" },
          ],
        },
        {
          name: "API",
          nodes: [
            { label: "NestJS 11 REST", detail: "/api/v1 · Swagger" },
            { label: "Guards & pipes", detail: "JWT · RBAC · validation" },
            { label: "Socket.IO", detail: "realtime notifications" },
          ],
        },
        {
          name: "After commit",
          nodes: [
            { label: "Domain events", detail: "emitted post-transaction" },
            { label: "BullMQ email", detail: "retries · idempotent ids" },
            { label: "Cache invalidation", detail: "versioned namespaces" },
          ],
        },
        {
          name: "Data & services",
          nodes: [
            { label: "PostgreSQL 16", detail: "Prisma 7 · pg adapter" },
            { label: "Redis", detail: "cache + queues" },
            { label: "Stripe", detail: "PaymentIntents · Connect payouts" },
            { label: "S3-compatible bucket", detail: "presigned uploads" },
          ],
        },
      ],
    },
    challenges: [
      {
        challenge:
          "A nullable column broke uniqueness. The same no-variant product could be added to a cart twice, because in PostgreSQL NULL is not equal to NULL, so a plain unique index on (cart, product, variant) lets both rows through.",
        solution:
          "Hand-wrote expression indexes using COALESCE in the migration SQL, since Prisma 7 cannot express NULLS NOT DISTINCT. Because Prisma cannot see those indexes, the services find-then-write and return a readable 409 instead of a raw constraint error.",
      },
      {
        challenge:
          "A database built with `prisma db push` silently lacked those hand-written indexes, so tests could pass against a schema production would never run.",
        solution:
          "The end-to-end suite uses `prisma migrate deploy`, so it tests exactly the schema production uses. The reason is documented in the design notes so nobody 'simplifies' it later.",
      },
      {
        challenge:
          "Customers reported product and category pages that failed until reloaded. The API log showed connection timeouts, all about 760 ms in, against the hosted database.",
        solution:
          "The database name resolves to six addresses and Node gave each only 250 ms. Each attempt now gets 3 seconds, a smaller keep-alive pool avoids opening many TLS connections at once, and the web app retries a failed read once, never a write. Logged as incident NUV-INC-03.",
      },
      {
        challenge: "Delivery prices could change between quoting a cart and writing the order.",
        solution:
          "Delivery-zone resolution accepts an optional transaction client, so checkout prices every vendor inside the same transaction that writes the order. If any vendor cannot deliver to the address, the whole checkout is refused with a 400.",
      },
      {
        challenge:
          "A cart could pair a cheap variant id with an expensive product, and stock could return to the wrong place after cancellation.",
        solution:
          "The cart verifies that a variant belongs to the named product. Stock is decremented and restocked wherever it actually lives: the variant when there is one, otherwise the product.",
      },
    ],
    screenshots: [
      {
        src: "/work/nuvita/storefront.png",
        alt: "Nuvita storefront home page with Food & Wellness, Pets and Livestock & Farm banners and a category strip",
        caption: "Storefront: shopping by market across verified vendors.",
        width: 1440,
        height: 900,
      },
      {
        src: "/work/nuvita/support-queue.png",
        alt: "Nuvita support desk ticket queue with priorities, statuses, first-response badges and median response time",
        caption: "Support desk: most urgent first, by priority and then by first-response deadline.",
        width: 1440,
        height: 900,
      },
      {
        src: "/work/nuvita/support-ticket.png",
        alt: "A P1 payment ticket in the Nuvita support desk showing the customer's error reference, reply and internal note tabs, and escalation options",
        caption:
          "Ticket: the customer's error reference, canned replies, internal notes and escalation to a named team.",
        width: 1440,
        height: 900,
      },
      {
        src: "/work/nuvita/checkout.png",
        alt: "Nuvita checkout splitting one cart into a shipment per vendor, each priced for the chosen delivery address",
        caption: "Checkout: one cart, a shipment per vendor, each checked against the delivery address.",
        width: 1440,
        height: 900,
      },
      {
        src: "/work/nuvita/vendor-portal.png",
        alt: "Nuvita vendor dashboard with revenue, orders, average order, rating, a revenue chart and the order pipeline",
        caption: "Vendor portal: revenue, order pipeline, best sellers and stock.",
        width: 1440,
        height: 900,
      },
      {
        src: "/work/nuvita/admin-console.png",
        alt: "Nuvita admin marketplace overview with gross sales, commission, items needing attention and vendor payouts",
        caption: "Admin console: sales, commission, approvals waiting and vendor payouts.",
        width: 1440,
        height: 900,
      },
    ],
    artifact: {
      title: "Two unique indexes Prisma cannot express",
      language: "sql",
      caption: "From the migration. COALESCE makes NULL variants collide, as they should.",
      code: `CREATE UNIQUE INDEX "CartItem_cart_product_variant_key"
  ON "CartItem"("cartId", "productId", COALESCE("variantId", ''));

CREATE UNIQUE INDEX "DeliveryZone_vendor_scope_key"
  ON "DeliveryZone"("vendorId", "country",
                    COALESCE("state", ''), COALESCE("city", ''));`,
    },
    next: [
      "Mobile app (Expo) with shared types",
      "Batch and expiry tracking for recalls",
      "Full-text product search with tsvector",
      "Returns and refunds",
    ],
  },
  {
    kind: "support",
    slug: "hercules-support",
    name: "Sales CRM on Hercules",
    tagline: "Technical support and product testing for an AI app builder, from first report to escalation",
    summary:
      "Technical support for Hercules, an AI app builder: six issues reproduced, triaged and escalated, with customer replies, a troubleshooting guide and a 29-case test plan. I found the issues by using it as a customer would, building a multi-tenant sales CRM.",
    period: "Dec 2026",
    status: "Complete",
    categories: ["Support"],
    featured: true,
    repo: "https://github.com/devxmoses/sales-crm-hercules-qa",
    live: "https://salesflow-crm-420359.onhercules.app/",
    report: { label: "Full report (PDF)", href: "/work/hercules-support/report.pdf" },
    role: "Technical support (EMEA focus): product testing, reproduction, triage, customer replies, help content and escalation",
    stack: ["Hercules", "Ticket triage", "Help-centre writing", "Escalation notes", "DevTools", "Firefox", "Opera GX"],
    problem:
      "AI app builders charge per prompt, so every stuck screen, generated bug or thin first draft costs the customer credits. Most of those customers aren't technical: when the preview hangs, they can't tell a broken app from a broken preview, and they pay the agent to fix an app that works. I used Hercules the way a customer would, then did the support work that follows: reproduce it, find the cause, rate how serious it is, reply in plain language and hand engineering a ticket they can act on.",
    contribution: [
      "Reproduced and triaged six issues, each with steps, expected and actual behaviour, likely cause, customer impact, severity, priority and a suggested fix.",
      "Mapped how each issue would arrive as a ticket, what the first response should be, and who it escalates to: engineering, product, sales, or trust and safety.",
      "Wrote five customer replies in plain language that tell the customer straight away whether their app is broken and point to the cheapest fix first, so they don't waste credits.",
      "Wrote a troubleshooting guide for non-technical customers: stuck previews, blank sections, errors, credits, design, publishing, domains, sign-in and paying from Europe (iDEAL, SEPA, VAT IDs).",
      "Wrote escalation notes for engineering and for trust and safety, and the issues as tracker-ready tickets.",
      "Product-tested across four builds in Firefox and Opera GX, and wrote a 29-case test plan covering sign-up, login and whether one company can see another company's data.",
    ],
    metrics: [
      { value: "6", label: "issues triaged and escalated", note: "one rated P1" },
      { value: "5", label: "customer replies", note: "plus 2 escalation notes" },
      { value: "12", label: "help-guide sections", note: "for non-technical customers" },
      { value: "29", label: "test cases", note: "no credits needed" },
    ],
    decisions: [
      {
        title: "One Gmail inbox can open unlimited accounts",
        body: "Sign-up treats name+1@gmail.com and dotted variants as new people, though Gmail delivers them all to one inbox. Every variant is another account with 50 free credits, in seconds. Rated P1: the fix is small (check duplicates against a normalised email) and it closes the cheapest route first, while plus addresses keep working for genuine users.",
      },
      {
        title: "Free credits are per email, not per person",
        body: "I opened four free accounts on the same device with different, real email addresses, and each got its own 50 free AI credits with no extra checks. That gets around the upgrade Hercules relies on and costs it AI and hosting money with no return. Escalated to trust and safety with step-up verification suggestions that respect GDPR.",
      },
      {
        title: "A stuck preview looks exactly like a failed build",
        body: "In one of four runs, the preview spun for five minutes on a finished app until I clicked refresh. A customer who doesn't know to refresh pays credits asking the agent to fix an app that isn't broken. The first support response is free: refresh, then restart the preview.",
      },
      {
        title: "Hidden content is the generated bug most likely to reach a live app",
        body: "Scroll animations kept sections invisible until a person scrolled to them, so they vanished from screenshots, search results and printouts. The agent's self-check caught it and a broken import, but the owner scrolling through the page would never notice the first one.",
      },
      {
        title: "The landing page is always thin",
        body: "Every run gave two or three sections, even when the prompt asked for a product comparable to professional CRMs. The eight CRM homepages I checked average about 18 and the smallest has 12. A generated page doesn't need that many, but six is a fair minimum.",
      },
    ],
    architecture: {
      caption:
        "Each issue went from a reproducible observation to a rated report, then to whoever needs it: the customer, engineering, product, or trust and safety.",
      layers: [
        {
          name: "Use",
          nodes: [
            { label: "Detailed prompt", detail: "150-line spec · 2 runs" },
            { label: "Short prompt", detail: "one line · 2 runs" },
            { label: "Browsers", detail: "Firefox · Opera GX" },
          ],
        },
        {
          name: "Observe",
          nodes: [
            { label: "Agent messages", detail: "errors and self-fixes" },
            { label: "Screenshots", detail: "evidence, circled" },
            { label: "Benchmark", detail: "8 CRM homepages" },
          ],
        },
        {
          name: "Triage",
          nodes: [
            { label: "Tickets", detail: "HRC-001 to HRC-006" },
            { label: "Severity & priority", detail: "1–4 · P1–P4" },
          ],
        },
        {
          name: "Hand off",
          nodes: [
            { label: "Customer replies", detail: "5 samples" },
            { label: "Troubleshooting guide", detail: "non-technical readers" },
            { label: "Escalations", detail: "engineering · product · trust & safety" },
          ],
        },
      ],
    },
    challenges: [
      {
        challenge:
          "The stuck preview happened once in four runs and cleared on refresh, so there was nothing to screenshot.",
        solution:
          "Logged it as intermittent with the real frequency, and gave engineering a way to catch it: ten fresh preview loads with DevTools open, recording the network and console tabs when it sticks.",
      },
      {
        challenge: "“The landing page looks thin” is an opinion until it's measured.",
        solution:
          "Counted the content sections on eight real CRM homepages, giving a range where a block could be counted either way, and asked for a floor of six rather than parity.",
      },
      {
        challenge: "Free credits ran out before roles, billing, pipelines and deals were built.",
        solution:
          "Scoped the report to what was built and checked by hand (sign-up, login, multi-tenant organisations), and wrote the test plan so it runs without spending more credits.",
      },
    ],
    issues: [
      {
        id: "HRC-001",
        title: "Preview didn't load until I clicked refresh",
        type: "Intermittent bug",
        severity: 3,
        priority: "P3",
        frequency: "1 of 4 runs",
      },
      {
        id: "HRC-002",
        title: "Default landing page has only two or three sections",
        type: "Enhancement",
        severity: 4,
        priority: "P2",
        frequency: "All 4 runs",
      },
      {
        id: "HRC-003",
        title: "Short prompts reuse the same layout and gradient with new colours, and some colour pairs clash",
        type: "Enhancement",
        severity: 4,
        priority: "P3",
        frequency: "Both short-prompt runs",
      },
      {
        id: "HRC-004",
        title: "Generated code hid content behind scroll animations, and had a broken import",
        type: "Confirmed bug",
        severity: 3,
        priority: "P3",
        frequency: "Original run and retests",
      },
      {
        id: "HRC-005",
        title: "Sign-up treats variants of the same Gmail address as different people",
        type: "Business logic",
        severity: 2,
        priority: "P1",
        frequency: "Every plus or dotted variant tried",
      },
      {
        id: "HRC-006",
        title: "One person can open several free accounts on one device, each with its own free credits",
        type: "Business logic",
        severity: 2,
        priority: "P2",
        frequency: "4 accounts, same device",
      },
    ],
    screenshots: [
      {
        src: "/work/hercules-support/salesflow-live.png",
        alt: "The published SalesFlow CRM landing page built on Hercules, with a headline, sign-up buttons and a pipeline board illustration",
        caption: "The SalesFlow CRM I built on Hercules, as published. The detailed prompt gave a polished result.",
        width: 1440,
        height: 900,
      },
      {
        src: "/work/hercules-support/designs-side-by-side.png",
        alt: "Two Hercules builds from the same short prompt side by side, with the same layout and the same top-right gradient in different colours",
        caption: "HRC-003: two builds from the one-line prompt. Same layout and gradient shape, new colours.",
        width: 2520,
        height: 893,
      },
      {
        src: "/work/hercules-support/landing-detailed-prompt.png",
        alt: "Full landing page of a SalesFlow CRM build from the detailed prompt, showing only a hero, a features grid and a sign-up banner",
        caption: "HRC-002: a detailed-prompt build. Polished, but only three sections.",
        width: 1800,
        height: 2082,
      },
      {
        src: "/work/hercules-support/hidden-content.png",
        alt: "The Hercules agent reporting feature cards hidden until scrolled to, and removing the starting opacity of zero, circled",
        caption: "HRC-004: the agent finds content hidden by a scroll animation and fixes it.",
        width: 1920,
        height: 848,
      },
      {
        src: "/work/hercules-support/import-error.png",
        alt: "The Hercules agent reporting a wrong import path during type checking and fixing it, circled",
        caption: "HRC-004: the agent catches a wrong import path while checking types.",
        width: 1920,
        height: 901,
      },
    ],
    next: [
      "Run the 29-case test plan against the published app",
      "Re-test the stuck preview with a DevTools recording for engineering",
    ],
  },
  {
    slug: "omniledger",
    name: "OmniLedger",
    tagline: "Double-entry payments ledger with invariants enforced twice",
    summary:
      "The first service of an event-driven payments platform: an append-only, multi-currency ledger where the service and the database both refuse unbalanced money.",
    period: "Oct 2026 – present",
    status: "Early stage",
    categories: ["Backend", "Data"],
    featured: true,
    repo: "https://github.com/devxmoses/omniledger",
    role: "Sole engineer: architecture, schema, domain logic, CI",
    stack: [
      "TypeScript",
      "Node.js 24",
      "NestJS",
      "PostgreSQL 17",
      "node-pg-migrate",
      "Raw SQL",
      "Nx",
      "Jest",
      "Docker Compose",
      "GitHub Actions",
    ],
    problem:
      "A ledger is the record of truth for money. If it can ever accept a transaction whose debits do not equal its credits, or let two concurrent requests overspend the same account, every report built on it is wrong. Application checks alone are not enough, because anything that bypasses the service bypasses the rules.",
    contribution: [
      "Designed the double-entry model: accounts, transactions, journal entries and reversals.",
      "Wrote the schema as five plain-SQL migrations, including triggers that enforce balance, single currency and append-only storage.",
      "Implemented LedgerService: post, reverse, balances, paginated statements, merchant balances and trial balance.",
      "Set up an Nx monorepo with one database per service and a CI pipeline (format, lint, test, build, typecheck, e2e).",
    ],
    metrics: [
      { value: "8", label: "ledger rules", note: "most enforced in service and database" },
      { value: "0", label: "floats", note: "amounts are bigint minor units" },
      { value: "5", label: "SQL migrations", note: "including invariant triggers" },
    ],
    decisions: [
      {
        title: "Defence in depth for money",
        body: "Every rule is checked in the service, which returns a typed error such as UNBALANCED_POSTING or INSUFFICIENT_FUNDS, and again in PostgreSQL through constraints and commit-time triggers. Bad data cannot get in even if something skips the service.",
      },
      {
        title: "Integers, never floats",
        body: "Amounts are stored in the currency's smallest unit (₦12.50 is 1250 kobo) and handled as bigint, so there are no rounding errors to reconcile later.",
      },
      {
        title: "Immutable history",
        body: "Journal entries can only be appended. Undoing a transaction posts a mirror-image transaction and marks the original reversed, which can happen only once. A database trigger enforces that the only permitted status change is posted → reversed.",
      },
      {
        title: "Idempotent posting",
        body: "A unique idempotency key means a retried request returns the original transaction instead of moving money twice.",
      },
    ],
    architecture: {
      caption: "Layered service: pure domain rules with no database code, run inside database transactions.",
      layers: [
        { name: "Interface", nodes: [{ label: "NestJS HTTP", detail: "REST endpoints next", planned: true }] },
        {
          name: "Application",
          nodes: [
            { label: "LedgerService", detail: "post · reverse · statements" },
            { label: "Transaction runner", detail: "row locks before debit" },
          ],
        },
        {
          name: "Domain",
          nodes: [
            { label: "Money & postings", detail: "pure, no I/O" },
            { label: "Typed errors", detail: "fixed error codes" },
          ],
        },
        {
          name: "Database",
          nodes: [
            { label: "PostgreSQL 17", detail: "one DB per service" },
            { label: "Invariant triggers", detail: "balance · currency · append-only" },
          ],
        },
      ],
    },
    challenges: [
      {
        challenge: "Two requests debiting the same account at the same moment could both see enough funds.",
        solution:
          "Accounts that cannot go negative are locked before the balance check, inside the transaction, so the second request waits and then sees the updated balance.",
      },
      {
        challenge:
          "Checking that debits equal credits row by row would reject a transaction that is only balanced once all its lines are written.",
        solution: "The balance check runs as a trigger at commit time, so it sees the complete transaction.",
      },
    ],
    screenshots: [],
    artifact: {
      title: "Rules the ledger enforces",
      language: "text",
      caption: "Excerpt from the service documentation.",
      code: `Rule                                         Checked in
───────────────────────────────────────────  ──────────────────────────
At least two lines per transaction           service
Every amount is positive                     service + database
Debits equal credits                         service + commit trigger
One currency, matching each account          service + trigger + FK
Non-negative accounts never overdrawn        service (accounts locked)
Journal entries are append-only              database triggers
Only posted → reversed is allowed            database trigger
Idempotency key never duplicates             unique constraint`,
    },
    next: ["REST endpoints for the ledger", "Identity, payouts and reconciliation services"],
  },
  {
    slug: "reventam",
    name: "Reventam",
    tagline: "Event and talent agency website with booking listings and reservations",
    summary:
      "A full-stack Next.js app for an event and talent agency: a searchable roster of talents, booking requests, and an events section where anyone can list an event with ticket tiers and guests reserve seats without the event ever being overbooked.",
    period: "Jun 2026 – present",
    status: "In active development",
    categories: ["Full-stack", "Backend"],
    featured: true,
    repo: "https://github.com/rxworkx/roctalents",
    role: "Sole developer: design, data model, API, pages and seed data",
    stack: ["TypeScript", "Next.js 14", "React 18", "Drizzle ORM", "Zod", "Sass", "Tailwind CSS"],
    problem:
      "A talent agency needed more than a brochure site. Clients book talent, organizers want to list their own events, and guests reserve seats at those events. That means a real database, search across talents and events, and seat counts that stay correct when two people reserve the last tickets at the same moment.",
    contribution: [
      "Built the marketing pages (home, about, bookings, brand partnership, contact) and the talent pages: categories, filtered listings and individual profiles, all rendered from the database.",
      "Designed the Drizzle schema: categories, talents, talent projects, bookings, contacts, events, ticket types, event line-ups and reservations, with SQL migrations.",
      "Built seat reservations per ticket tier, with live availability, per-order limits and a reference number for each reservation.",
      "Let anyone list an event with paid or free ticket tiers. Listings wait for approval (or publish instantly behind a setting), and each organizer gets a private dashboard link showing sales and every reservation.",
      "Built three search boxes with live suggestions on one shared component: events, talents, and a site-wide search with a full results page.",
      "Wrote a demo seed of fictional talents and events that is flagged in the database and can be removed with one command before launch.",
    ],
    metrics: [
      { value: "9", label: "database tables", note: "Drizzle ORM" },
      { value: "7", label: "API route groups", note: "booking · events · reservations · search …" },
      { value: "3", label: "search boxes", note: "events · talents · everything" },
    ],
    decisions: [
      {
        title: "Check and reserve in one transaction",
        body: "The reservation endpoint counts the seats already reserved for a ticket tier and inserts the new reservation inside one database transaction. The transaction runs synchronously and in sequence, so two requests can't both take the last seat.",
      },
      {
        title: "Short public codes for events",
        body: "Every event gets a code like EV-7K3PQ2, built without look-alike characters such as 0/O and 1/I. Search accepts it with or without the dash or prefix, and an exact match jumps straight to the event.",
      },
      {
        title: "A private link instead of an organizer account",
        body: "Listing an event returns a random dashboard token, so organizers can follow their sales without signing up. New listings stay pending until approved, unless instant publishing is switched on.",
      },
      {
        title: "Demo data you can remove in one step",
        body: "Demo talents and events are flagged in the database, so the whole demo roster and its reservations can be deleted before launch without touching real records. Demo faces are AI-generated people who don't exist, and the README says so.",
      },
    ],
    architecture: {
      caption: "One Next.js app serves the pages and the API over a single database.",
      layers: [
        {
          name: "Pages",
          nodes: [
            { label: "Marketing pages", detail: "home · about · bookings · contact" },
            { label: "Talents", detail: "categories · profiles" },
            { label: "Events", detail: "listings · tickets · organizer dashboard" },
            { label: "Search", detail: "live suggestions" },
          ],
        },
        {
          name: "API routes",
          nodes: [
            { label: "Reservations", detail: "transactional seat check" },
            { label: "Events", detail: "open listings · approval" },
            { label: "Booking & contact", detail: "Zod-validated" },
            { label: "Search", detail: "events · talents · all" },
          ],
        },
        {
          name: "Data",
          nodes: [
            { label: "Drizzle ORM", detail: "schema · migrations" },
            { label: "Database", detail: "transactional writes" },
            { label: "Seed scripts", detail: "categories · demo roster" },
          ],
        },
      ],
    },
    challenges: [
      {
        challenge: "Two guests could reserve the last seats in the same tier at the same time.",
        solution:
          "Moved the availability check and the insert into one synchronous transaction, which also rejects past events, unknown tiers and orders over the per-order limit.",
      },
      {
        challenge: "The site needed a believable roster for demos before any real talent had signed.",
        solution:
          "Seeded fictional talents and events flagged as demo data, with a single command that removes all of them, including their reservations.",
      },
    ],
    screenshots: [
      {
        src: "/work/reventam/home.png",
        alt: "Reventam home page with a site-wide search bar above the headline Events and talents for everyone and every stage, over a concert photo",
        caption: "Home: one search box across events, talents and event codes.",
        width: 1440,
        height: 900,
      },
      {
        src: "/work/reventam/talents.png",
        alt: "Reventam talents page with the headline Empowering voices across media, entertainment & sports and a talent search bar",
        caption: "Talents: search by name, discipline or city.",
        width: 1440,
        height: 900,
      },
      {
        src: "/work/reventam/event.png",
        alt: "Reventam event page for Midnight Sessions Live with event code, date, venue, ticket price and a Reserve your seats panel",
        caption: "Event page: public event code, details and seat reservation.",
        width: 1440,
        height: 900,
      },
    ],
    next: [
      "Online ticket payments",
      "Email confirmations for reservations and bookings",
      "Replace the demo roster with signed talent",
    ],
  },
  {
    slug: "sensedoc",
    name: "SenseDoc",
    tagline: "AI document extraction and question answering, with citations",
    summary:
      "Upload invoices, receipts, price lists and phone photos. SenseDoc extracts validated, structured data, sends only uncertain values to a human, and answers questions with the document and page cited.",
    period: "Oct 2026",
    status: "Working MVP",
    categories: ["AI & ML", "Backend", "Data"],
    featured: true,
    repo: "https://github.com/devxmoses/sensedoc",
    role: "Sole engineer: pipeline design, extraction, evaluation, API and UI",
    stack: [
      "Python",
      "FastAPI",
      "Pydantic",
      "LangChain",
      "Gemini",
      "pgvector",
      "PostgreSQL / SQLite",
      "Celery",
      "Redis",
      "PyMuPDF",
      "RapidOCR",
      "Streamlit",
      "Docker Compose",
      "pytest",
    ],
    problem:
      "Finance, operations and market-research teams still copy prices and totals by hand from PDFs, scans and photos. Generic OCR returns text, not fields, and it cannot tell Coke Zero 33cl from Coke Original 35cl. A useful tool has to be accurate, show where every value came from, and know when it is unsure.",
    contribution: [
      "Built the pipeline: multi-format ingestion, OCR with line positions, LLM extraction, validation, confidence scoring, a review queue and export.",
      "Turned user-defined templates into Pydantic models at runtime, so the LLM must return JSON matching the schema. Bad output is re-prompted, then retried on a stronger model.",
      "Built product and variant matching against a SKU catalogue, with reviewer choices saved as aliases.",
      "Built a retrieval-augmented knowledge assistant that cites document and page, and refuses when the answer is not in the files.",
      "Wrote an evaluation harness with labelled sets, cost and latency tracking, and route experiments.",
    ],
    metrics: [
      { value: "8.4 s", label: "median per document", note: "synthetic evaluation set" },
      { value: "$3.68", label: "per 1,000 pages", note: "measured, at stated token prices" },
      { value: "2 / 2", label: "ambiguous rows sent to review", note: "never guessed" },
    ],
    decisions: [
      {
        title: "Never guess a SKU",
        body: "Hard attributes such as size and pack count must agree. Flavours are compared by spelling first and by embedding similarity only when spelling cannot decide. If more than one SKU could fit, the row goes to review with the top candidates.",
      },
      {
        title: "Exact numbers come from validated data, not text",
        body: "Questions about totals across many files are answered from extracted and validated fields rather than raw retrieved chunks, because language models are unreliable at arithmetic over retrieved text.",
      },
      {
        title: "Measure the route, then choose it",
        body: "An experiment compared sending page images with sending OCR text for photos and scans. On the same 11 documents, OCR text ran in 2.1 s instead of 8.4 s and cost less, with 98% against 100% field accuracy. That tradeoff is now a setting: vision, ocr or hybrid.",
      },
      {
        title: "Cross-field validation",
        body: "Beyond type checks, line items must sum to the total and units are normalised (50cl → 500 ml). Low-confidence values are shown beside the source with the region highlighted.",
      },
    ],
    architecture: {
      caption: "One parse feeds both capabilities: extraction and the knowledge assistant.",
      layers: [
        {
          name: "Ingest",
          nodes: [
            { label: "Upload API", detail: "PDF · scans · XLSX · DOCX" },
            { label: "Celery workers", detail: "Redis broker" },
          ],
        },
        {
          name: "Read",
          nodes: [
            { label: "PyMuPDF", detail: "native text" },
            { label: "RapidOCR", detail: "ONNX, CPU only" },
            { label: "Vision model", detail: "layout-heavy pages" },
          ],
        },
        {
          name: "Understand",
          nodes: [
            { label: "LLM extraction", detail: "schema-bound JSON" },
            { label: "Validation", detail: "sums · units · confidence" },
            { label: "RAG assistant", detail: "cited answers" },
          ],
        },
        {
          name: "Store & act",
          nodes: [
            { label: "pgvector", detail: "HNSW index" },
            { label: "Review queue", detail: "human in the loop" },
            { label: "Export", detail: "CSV · Excel · JSON" },
          ],
        },
      ],
    },
    challenges: [
      {
        challenge: "LLMs sometimes return malformed or out-of-schema JSON.",
        solution:
          "Validation failures are re-prompted with the error, then retried on a stronger model. Cost is tracked on every call so retries stay visible.",
      },
      {
        challenge: "A perfect score on synthetic data is easy to misread.",
        solution:
          "The results page says so plainly: the synthetic set is too easy to prove accuracy. A labelling tool inside the app now builds a real-document evaluation set.",
      },
    ],
    screenshots: [
      {
        src: "/work/sensedoc/landing.png",
        alt: "SenseDoc landing page showing extracted product rows with auto-approved and needs-review states",
        caption: "Landing page: each extracted row is matched to a SKU or sent for review.",
        width: 1440,
        height: 900,
      },
    ],
    next: [
      "Label 150–200 real documents and publish real-world results",
      "Model routing for easy pages",
      "Hosted version",
    ],
  },
  {
    slug: "klick-autos",
    name: "Klick Autos",
    tagline: "Dealership website for a multi-brand car dealer in Lekki, Lagos",
    summary:
      "A fast, static multi-page site for Klick Autos: searchable inventory with filters, a pre-rendered SEO page for every vehicle, and WhatsApp, call and viewing-request paths on every car. Plain HTML, Tailwind CSS and vanilla JavaScript, with no framework runtime.",
    period: "Nov 2026",
    status: "Complete",
    categories: ["Frontend"],
    featured: false,
    sourceNote: "Client project: the source is private, and the site isn't live yet.",
    role: "Freelance web developer: design, build, content and SEO",
    stack: ["HTML", "Tailwind CSS", "JavaScript", "Node.js build script", "JSON-LD", "Simple Icons"],
    problem:
      "A Lagos dealer selling everything from family SUVs to Rolls-Royce needed a site buyers could search on a phone and act on straight away, usually over WhatsApp. It had to load quickly on mobile data, run on any host, and be simple to update whenever stock changes.",
    contribution: [
      "Built a nine-page site from shared partials with a Node build script and no framework runtime: home, inventory, luxury, brands, sell your car, about, contact and a 404 page.",
      "Built inventory search and filters (collection, make, model, type, year and price band) that keep their state in the URL, so a search can be shared.",
      "Generated a page for every vehicle with JSON-LD (AutoDealer, Car and Offer), plus the sitemap, from one data file.",
      "Loaded the client's real stock list of 19 vehicles, showing unknown details as “On request” rather than guessing them.",
      "Put WhatsApp, call and viewing-request options on every vehicle, with a floating WhatsApp button and validated enquiry forms.",
      "Kept the design strictly monochrome (black, white and off-white), as the client asked.",
    ],
    metrics: [
      { value: "9", label: "pages", note: "plus one per vehicle" },
      { value: "19", label: "real vehicles listed", note: "from the client's stock list" },
      { value: "0", label: "framework runtime", note: "plain HTML, CSS and JS" },
    ],
    decisions: [
      {
        title: "Static output, no framework",
        body: "The build assembles pages from partials and writes plain files, so the site runs on any host (Netlify, Vercel, Cloudflare Pages or cPanel) and loads quickly on mobile data. URLs are relative, so it also works from a sub-folder.",
      },
      {
        title: "One data file drives everything",
        body: "Adding a car to the data file puts it in search and filters, gives it its own page and adds it to the sitemap. The About page's stock and brand counts are calculated from it, so they never go stale.",
      },
      {
        title: "Never guess a spec or a price",
        body: "A missing year, mileage or colour shows “On request”. One listed price looked like a typo, so it shows “Price on request” until the client confirms it, rather than being published wrong.",
      },
      {
        title: "Credit photos honestly",
        body: "Until photos of the actual cars arrive, vehicles use representative photos from Wikimedia Commons. Each page credits the photographer and licence, as the licences require, and says the photo is representative.",
      },
    ],
    architecture: {
      caption: "One data file and a build script produce a static site that runs on any host.",
      layers: [
        {
          name: "Source",
          nodes: [
            { label: "Pages & partials", detail: "header · footer · layout" },
            { label: "data.js", detail: "vehicles · brands · price bands" },
            { label: "config.js", detail: "phone · WhatsApp · form endpoint" },
          ],
        },
        {
          name: "Build",
          nodes: [
            { label: "build.mjs", detail: "includes · pre-rendering" },
            { label: "Vehicle pages", detail: "one per car" },
            { label: "SEO", detail: "sitemap · JSON-LD" },
            { label: "Tailwind CSS", detail: "minified" },
          ],
        },
        {
          name: "Browser",
          nodes: [
            { label: "Inventory filters", detail: "state in the URL" },
            { label: "Enquiry forms", detail: "validated" },
            { label: "WhatsApp & call", detail: "one tap" },
          ],
        },
      ],
    },
    challenges: [
      {
        challenge:
          "The client's stock list had gaps: no price, mileage or year on several cars, and one price that looked like a typo.",
        solution:
          "Made every spec field optional and shown as “On request”, held back the doubtful price until confirmed, and listed exactly what's missing for the client in the README.",
      },
      {
        challenge: "An earlier version used a gold accent, and the client wanted no colour at all.",
        solution:
          "Replaced the accent with tokens that switch between black on light sections and off-white on dark ones, down to the WhatsApp button.",
      },
    ],
    screenshots: [
      {
        src: "/work/klick-autos/home.png",
        alt: "Klick Autos home page with the headline Drive Your Dream over a dark photo of a sports car, and a vehicle search bar",
        caption: "Home: a monochrome hero with a quick search across the stock.",
        width: 1440,
        height: 900,
      },
      {
        src: "/work/klick-autos/inventory.png",
        alt: "Klick Autos inventory page with collection, make, model, type and year filters beside vehicle cards",
        caption: "Inventory: filters that keep their state in the URL.",
        width: 1440,
        height: 900,
      },
      {
        src: "/work/klick-autos/vehicle.png",
        alt: "Klick Autos vehicle page for a Rolls-Royce Cullinan Series II with price, WhatsApp and call buttons and a viewing form",
        caption: "Vehicle page: WhatsApp, call and a viewing request, one tap away.",
        width: 1440,
        height: 900,
      },
    ],
    next: ["Launch on the client's domain", "Photos of the actual cars", "Connect the enquiry forms to email"],
  },
  {
    slug: "skinrx",
    name: "SkinRx",
    tagline: "Skincare e-commerce store for Nigerian shoppers",
    summary:
      "A Next.js 16 storefront on Supabase Postgres with product search, a cart that works for guests and carries over on sign-in, checkout with bank transfer or pay on delivery, and customer accounts with saved items, addresses, reviews and a skin profile.",
    period: "Jun 2026",
    status: "Working MVP",
    categories: ["Full-stack", "Frontend"],
    featured: false,
    repo: "https://github.com/devxmoses/skinrx",
    role: "Sole developer: design, data model, auth, storefront and account area",
    stack: [
      "TypeScript",
      "Next.js 16",
      "React 19",
      "Server Actions",
      "Drizzle ORM",
      "PostgreSQL (Supabase)",
      "jose (JWT)",
      "bcrypt",
      "Zod",
      "Tailwind CSS 4",
    ],
    problem:
      "A Nigerian skincare seller needed an online store where customers could browse by category, buy without being forced to sign up, and pay the way most local shoppers do: by bank transfer or on delivery. Returning customers needed an account to keep addresses, saved products and their skin type.",
    contribution: [
      "Built the storefront: home, product listing with search, category filter, sorting and pagination, product pages with reviews and sharing, categories, a skin guide and an about page.",
      "Built cookie-based authentication with JWT sessions in an httpOnly cookie, bcrypt password hashing, and a proxy that sends signed-out visitors from the account area to the login page.",
      "Built a cart that works for guests and is merged into the customer's cart when they sign in.",
      "Built checkout with Zod-validated delivery details, bank transfer or pay on delivery, free delivery above a set order value, and an option to save the address.",
      "Built the account area: profile, password change, saved addresses, saved products, reviews and a skin profile (skin type and concerns).",
      "Designed the Drizzle schema and seed data, and moved the database from SQLite to Supabase Postgres.",
    ],
    metrics: [
      { value: "12", label: "database tables", note: "Drizzle ORM · Postgres" },
      { value: "2", label: "payment options", note: "bank transfer · pay on delivery" },
      { value: "6", label: "account sections", note: "profile · security · addresses · saved · reviews · skin" },
    ],
    decisions: [
      {
        title: "Guests can buy without an account",
        body: "A guest cart lives behind a cookie, and guest orders store the buyer's name and email. When a guest signs in, their cart is merged into their account cart instead of being lost.",
      },
      {
        title: "Payment methods that suit the market",
        body: "Checkout offers bank transfer and pay on delivery rather than card payments, matching how many Nigerian shoppers prefer to pay for an order from a new store.",
      },
      {
        title: "Orders keep a snapshot of what was bought",
        body: "Each order item stores the product's name and price at the time of purchase, and the order stores the delivery address, so later price or address changes don't rewrite past orders.",
      },
      {
        title: "Server Actions instead of a separate API",
        body: "Cart, checkout, reviews, addresses and profile changes are Server Actions validated with Zod, so forms post straight to the server without a hand-written REST layer.",
      },
    ],
    architecture: {
      caption: "A single Next.js app: pages and Server Actions over Postgres.",
      layers: [
        {
          name: "Storefront",
          nodes: [
            { label: "Catalogue", detail: "search · filter · sort · paginate" },
            { label: "Cart & checkout", detail: "guest or signed in" },
            { label: "Account", detail: "profile · addresses · skin profile" },
          ],
        },
        {
          name: "Server",
          nodes: [
            { label: "Server Actions", detail: "Zod-validated" },
            { label: "Auth", detail: "JWT cookie · bcrypt" },
            { label: "Proxy", detail: "protects /account" },
          ],
        },
        {
          name: "Data",
          nodes: [
            { label: "Drizzle ORM", detail: "schema · seed" },
            { label: "Supabase Postgres", detail: "postgres.js" },
          ],
        },
      ],
    },
    challenges: [
      {
        challenge: "Shoppers who added items as guests and then signed in would lose their cart.",
        solution: "Merged the guest cart into the account cart on sign-in, combining quantities for products in both.",
      },
      {
        challenge: "The first version ran on SQLite, which doesn't suit a hosted deployment.",
        solution: "Moved the schema to Postgres on Supabase with Drizzle, and reseeded the products and prices.",
      },
    ],
    screenshots: [
      {
        src: "/work/skinrx/home.png",
        alt: "SkinRx home page with the headline Your Skin Deserves The Best, Shop Now and View Collections buttons, and a product card priced in naira",
        caption: "Home: hero with a quick add-to-cart product card.",
        width: 1855,
        height: 930,
      },
      {
        src: "/work/skinrx/featured-product.png",
        alt: "SkinRx featured product section for Estelin Rosehip Niacinamide Serum with an add to cart button priced at 5,000 naira",
        caption: "Featured product with add to cart in one tap.",
        width: 1851,
        height: 830,
      },
      {
        src: "/work/skinrx/login.png",
        alt: "SkinRx login page with email and password fields, a Sign In button and a Continue as Guest option",
        caption: "Sign in, or continue as a guest.",
        width: 1852,
        height: 935,
      },
    ],
    next: ["Online card payments", "Order confirmation emails", "Admin area for products and orders"],
  },
  {
    slug: "ai-agent-rag-service",
    name: "Agent & RAG Service",
    tagline: "FastAPI service combining retrieval with tool-calling and streamed answers",
    summary:
      "A compact reference service. Upload a text knowledge base, ask questions, and let the model choose between answering from retrieved context or calling a typed backend function.",
    period: "Oct 2026",
    status: "Complete",
    categories: ["AI & ML", "Backend"],
    featured: false,
    repo: "https://github.com/devxmoses/ai-agent-rag-service-fastapi",
    role: "Sole engineer",
    stack: ["Python", "FastAPI", "OpenAI API", "Embeddings", "Pydantic", "Streaming responses"],
    problem:
      "Support questions mix two needs: knowledge ('what is the returns policy?') and live data ('where is order 98721?'). One assistant should handle both without inventing order details.",
    contribution: [
      "Built an upload endpoint that chunks text and embeds it with text-embedding-3-small.",
      "Implemented cosine-similarity retrieval of the top-k chunks.",
      "Defined a typed tool for order lookup that the model can call, backed by a stand-in data source.",
      "Streamed tokens to a static client over HTTP.",
    ],
    metrics: [
      { value: "async", label: "non-blocking I/O", note: "AsyncOpenAI client" },
      { value: "top-3", label: "retrieval", note: "cosine similarity" },
    ],
    decisions: [
      {
        title: "Tools for facts, retrieval for knowledge",
        body: "Order status comes only from the tool's response, never from the model's memory, so the assistant cannot make up a tracking state.",
      },
      {
        title: "Kept deliberately small",
        body: "Vectors are held in memory and the order store is a stand-in. The point is the control flow: retrieval, tool selection and streaming. Production concerns live in SenseDoc.",
      },
    ],
    architecture: {
      caption: "Single service, two paths chosen by the model.",
      layers: [
        { name: "Client", nodes: [{ label: "Static HTML", detail: "streamed tokens" }] },
        { name: "API", nodes: [{ label: "FastAPI", detail: "/api/upload · chat" }] },
        {
          name: "Reasoning",
          nodes: [
            { label: "Retrieval", detail: "embeddings · top-k" },
            { label: "Tool call", detail: "get_order(order_id)" },
          ],
        },
        { name: "Model", nodes: [{ label: "OpenAI", detail: "chat + embeddings" }] },
      ],
    },
    challenges: [
      {
        challenge: "Combining a tool round-trip with a streamed final answer.",
        solution:
          "The service resolves any tool calls first, appends the tool results to the conversation, then streams the final completion to the client.",
      },
    ],
    screenshots: [],
  },
  {
    slug: "domain-classifier",
    name: "Fine-Tuned Domain Classifier",
    tagline: "Fine-tuning DistilBERT to classify text by domain, with honest evaluation",
    summary:
      "A configurable training pipeline on Hugging Face Transformers: train on a Hub dataset or your own CSV, evaluate thoroughly, publish to the Hub with a model card, and demo it in Gradio.",
    period: "Oct 2026",
    status: "Complete",
    categories: ["AI & ML"],
    featured: false,
    repo: "https://github.com/devxmoses/fine-tuned-domain-classifier",
    role: "Sole engineer",
    stack: ["Python", "PyTorch", "Hugging Face Transformers", "Datasets", "Gradio", "YAML configs", "pytest"],
    problem:
      "Teams often need to route text (tickets, articles, documents) into categories they define. A fine-tuned small transformer is cheaper and more predictable than prompting a large model for every item.",
    contribution: [
      "Built YAML-driven training with typed config dataclasses.",
      "Used Trainer with early stopping, best-checkpoint selection and macro-F1 tracking.",
      "Wrote evaluation that outputs a per-class report, a confusion matrix and the misclassified examples.",
      "Added Hub publishing with a generated model card, plus a Gradio demo.",
    ],
    metrics: [
      { value: "macro-F1", label: "selection metric", note: "fair across classes" },
      { value: "CSV / Hub", label: "data sources", note: "stratified splits" },
    ],
    decisions: [
      {
        title: "Macro-F1 over accuracy",
        body: "On imbalanced label sets, accuracy flatters a model that ignores small classes. Selecting checkpoints on macro-F1 keeps every class honest.",
      },
      {
        title: "Inspect the misses",
        body: "Evaluation writes out every misclassified example, because the errors usually reveal label noise or overlapping classes.",
      },
    ],
    architecture: {
      caption: "Config in, model and report out.",
      layers: [
        { name: "Config", nodes: [{ label: "YAML experiment", detail: "typed dataclasses" }] },
        { name: "Data", nodes: [{ label: "Hub dataset / CSV", detail: "normalise · split · tokenise" }] },
        { name: "Train", nodes: [{ label: "Trainer", detail: "early stopping · best ckpt" }] },
        {
          name: "Ship",
          nodes: [
            { label: "Evaluation report", detail: "confusion matrix" },
            { label: "Hub + Gradio", detail: "model card · demo" },
          ],
        },
      ],
    },
    challenges: [
      {
        challenge: "Custom CSVs often arrive with only a training file.",
        solution:
          "Validation and test splits are carved out automatically and stratified by label, so small classes still appear in every split.",
      },
    ],
    screenshots: [],
  },
];

export const projectCategories: ProjectCategory[] = ["Backend", "Full-stack", "Frontend", "AI & ML", "Data", "Support"];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? projects[i - 1] : undefined,
    next: i >= 0 && i < projects.length - 1 ? projects[i + 1] : undefined,
  };
}
