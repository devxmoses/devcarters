export const siteConfig = {
  name: "DevCarters",
  tagline: "Building apps and websites to expand your business",
  url: "https://www.devcarters.com",
  email: "mosesoparah@gmail.com",
  description:
    "DevCarters designs and builds web applications, e-commerce platforms, and marketing sites for businesses that need to move fast without breaking their design.",
};

export const navLinks = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const services = [
  {
    id: "web-development",
    index: "01",
    title: "Websites & Web Apps",
    summary:
      "From a fast marketing site to a full web application, one team handles the range, so you're not managing multiple vendors as your needs grow.",
    points: [
      "Marketing sites & landing pages",
      "Next.js / React architecture",
      "Dashboards & internal tools",
      "Database design & API integration",
    ],
  },
  {
    id: "ecommerce",
    index: "02",
    title: "E-commerce",
    summary:
      "Storefronts wired to real payment and inventory systems, not page builders you'll outgrow in a year.",
    points: [
      "Stripe / payment integration",
      "Product catalogs & checkout flow",
      "Order & inventory logic",
      "Custom storefront design",
    ],
  },
  {
    id: "saas",
    index: "03",
    title: "SaaS Products",
    summary:
      "Multi-tenant products built to onboard, bill, and retain users from day one, not bolted on after launch.",
    points: [
      "Subscription billing & plans (Stripe)",
      "Multi-tenant architecture & auth",
      "Onboarding & activation flows",
      "Usage analytics & admin dashboards",
    ],
  },
  {
    id: "product-design",
    index: "04",
    title: "Product Design",
    summary:
      "Interface design grounded in how the product actually works, from wireframes through to a shippable design system.",
    points: [
      "UX flows & wireframing",
      "Design systems & component libraries",
      "Brand-consistent UI design",
      "Prototyping & handoff",
    ],
  },
  {
    id: "seo-growth",
    index: "05",
    title: "SEO & Growth",
    summary:
      "Technical SEO, performance, and conversion fundamentals that turn traffic into revenue, not just rankings for their own sake.",
    points: [
      "Technical SEO & structured data",
      "Core Web Vitals / performance tuning",
      "Conversion-focused layout & copy",
      "Analytics & goal tracking",
    ],
  },
  {
    id: "maintenance",
    index: "06",
    title: "Ongoing Support",
    summary:
      "Retained engineering for teams who shipped with us and need the product to keep improving.",
    points: [
      "Bug fixes & monitoring",
      "Feature iteration",
      "Performance & security audits",
      "Hosting & infrastructure",
    ],
  },
];

export const process = [
  {
    index: "01",
    title: "Discover",
    description:
      "We start with your business, not a template: what the product needs to do, for whom, and what success looks like in three months.",
  },
  {
    index: "02",
    title: "Design",
    description:
      "Wireframes and interface design get shaped around real content and real flows, reviewed with you before a line of code is committed.",
  },
  {
    index: "03",
    title: "Build",
    description:
      "Development happens in the open: a staging link updates as we go, so you're seeing progress in weeks, not finding out at the deadline.",
  },
  {
    index: "04",
    title: "Launch & Support",
    description:
      "We handle deployment, domain, and monitoring, then stay on to fix, extend, and improve the product as your business changes.",
  },
];

// Illustrative concept builds used to demonstrate range and approach —
// not completed client engagements. Clearly labeled as "Concept" in the UI.
export const workItems = [
  {
    id: "north-ledger",
    category: "Web Application",
    title: "North Ledger",
    description:
      "A finance operations dashboard concept for tracking multi-account cash flow, designed for a small ops team replacing a spreadsheet workflow.",
    stack: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    accent: "from-[#5170FF] to-[#8DA0FF]",
    role: "Web application design & build",
    timeline: "7 weeks, concept build",
    problem:
      "A small operations team was tracking cash flow across six bank accounts in a shared spreadsheet that broke every time two people edited it at once. Nobody had a single view of where money actually stood.",
    approach: [
      "Mapped the existing spreadsheet's logic first, so the new tool matched how the team already thought about the numbers instead of forcing a new mental model.",
      "Designed a single dashboard view with per-account balances, a consolidated cash position, and a transaction log, replacing four separate spreadsheet tabs.",
      "Built the data layer on PostgreSQL with a reconciliation flag on every transaction, so discrepancies surface immediately instead of at month-end.",
      "Added role-based access so the finance lead can approve entries that a bookkeeper submits, mirroring the sign-off process they already used.",
    ],
    outcome:
      "The concept demonstrates a workflow where closing the books moves from a days-long, error-prone spreadsheet exercise to a same-day review, the kind of internal tool a growing operations team eventually needs but rarely gets time to build properly.",
  },
  {
    id: "harbor-goods",
    category: "E-commerce",
    title: "Harbor Goods",
    description:
      "A direct-to-consumer storefront concept with custom product configuration, designed to replace a page builder that couldn't handle the catalog.",
    stack: ["Next.js", "Stripe", "Sanity"],
    accent: "from-[#8B6BFF] to-[#5170FF]",
    role: "E-commerce design & build",
    timeline: "6 weeks, concept build",
    problem:
      "A direct-to-consumer brand had outgrown their page-builder storefront: every new product variant meant manually duplicating pages, and checkout couldn't handle configurable products at all.",
    approach: [
      "Modeled the product catalog in Sanity so variants, bundles, and configuration options are structured data instead of one-off pages.",
      "Built a configurator flow where customers build a product through a few guided steps, with the price and preview updating live.",
      "Wired checkout directly to Stripe, including saved payment methods and configuration data passed straight through to fulfillment.",
      "Rebuilt the storefront on Next.js for server-rendered product pages, for a faster first load and clean indexing for search.",
    ],
    outcome:
      "The concept shows a storefront that can add a new product line by editing structured content, not rebuilding pages, with a checkout flow built for the actual product, not bent around a template's limitations.",
  },
  {
    id: "fielder",
    category: "Product Design + Build",
    title: "Fielder",
    description:
      "Scheduling software concept for field service teams, from UX flows through to a working prototype for dispatchers and technicians.",
    stack: ["React", "Node.js", "Figma"],
    accent: "from-[#8DA0FF] to-[#8B6BFF]",
    role: "Product design & prototype build",
    timeline: "8 weeks, concept build",
    problem:
      "Field service dispatchers were assigning jobs over group texts and a whiteboard, with technicians finding out about schedule changes only when they called in.",
    approach: [
      "Ran the design phase around two roles with opposite needs: a dispatcher's day view for assigning and rearranging jobs, and a technician's simple mobile queue for what's next.",
      "Wireframed and prototyped in Figma first, testing the drag-to-reassign flow before writing a line of application code.",
      "Built the working prototype in React with a Node.js backend, focused on the assignment and status-update flows rather than every peripheral feature.",
      "Designed status changes to sync in near real time, so a technician marking a job complete updates the dispatcher's board immediately.",
    ],
    outcome:
      "The prototype demonstrates a scheduling flow that removes the group-text back-and-forth entirely: dispatchers assign from one board, technicians see their queue update live.",
  },
  {
    id: "atlas-clinic",
    category: "Marketing Site",
    title: "Atlas Clinic",
    description:
      "A conversion-focused site concept for a multi-location healthcare practice, built for speed, clarity, and appointment bookings.",
    stack: ["Next.js", "CMS", "SEO"],
    accent: "from-[#5170FF] to-[#8B6BFF]",
    role: "Marketing site design & build",
    timeline: "3 weeks, concept build",
    problem:
      "A multi-location practice's site loaded slowly, buried its booking link three clicks deep, and gave every location the same generic page regardless of what patients there searched for.",
    approach: [
      "Restructured the site around one job: get a visitor to a booking action fast, with location-specific pages instead of one generic 'Locations' list.",
      "Moved content into a CMS so non-technical staff can update hours, providers, and services per location without a developer.",
      "Rebuilt on Next.js with static generation for the marketing pages, cutting load time significantly versus the previous build.",
      "Corrected on-page SEO fundamentals: proper headings, schema markup for each location, and meta data that actually described the page.",
    ],
    outcome:
      "The concept shows a structure where each location page is built to rank and convert on its own, with the booking action never more than one click away.",
  },
];

export const differentiators = [
  {
    title: "You talk to the person building it",
    description:
      "No account managers relaying messages. You work directly with the developer or designer on your project, from kickoff to launch.",
  },
  {
    title: "Fixed scope, fixed price",
    description:
      "You get a written scope and a number before work starts, not an hourly clock that runs longer than expected.",
  },
  {
    title: "Code you actually own",
    description:
      "Standard, documented Next.js and React, with no proprietary platform lock-in. You can hand it to another team at any time.",
  },
  {
    title: "Built to be maintained",
    description:
      "Clean architecture and sane defaults, so the site or app is still easy to extend a year from now, not just at launch.",
  },
];

export const faqs = [
  {
    question: "What does a typical project cost?",
    answer:
      "It depends on scope: a marketing site and a multi-role web application are very different builds. After an initial call we send a fixed-price quote based on a written scope, so you know the number before anything starts.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Marketing sites typically run 2 to 4 weeks. Web applications and e-commerce builds run 4 to 10 weeks depending on scope. You'll get a realistic timeline as part of the proposal, not an optimistic one.",
  },
  {
    question: "Do you work with businesses outside tech?",
    answer:
      "Most of our clients aren't software companies. They're service businesses, retailers, clinics, and small teams that need a product to run part of their business. We handle the technical side end to end.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You own the code and can walk away with it. Most clients stay on a support arrangement for fixes, monitoring, and new features, but it's never required.",
  },
  {
    question: "What's your tech stack?",
    answer:
      "Next.js and React on the frontend, Node.js on the backend, PostgreSQL for data, and Tailwind CSS for styling: a stack chosen for being fast, well-documented, and easy for another team to pick up later.",
  },
];

export const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Stripe",
  "Figma",
  "Vercel",
  "GraphQL",
];
