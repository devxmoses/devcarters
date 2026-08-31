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
    id: "web-apps",
    index: "01",
    title: "Web Applications",
    summary:
      "Full-stack products built on Next.js and React — dashboards, internal tools, and customer-facing platforms that hold up under real usage.",
    points: [
      "React / Next.js architecture",
      "Authentication & role-based access",
      "Database design & API integration",
      "Admin panels & internal tooling",
    ],
  },
  {
    id: "marketing-sites",
    index: "02",
    title: "Marketing Sites",
    summary:
      "Fast, conversion-focused websites that make a small business look, and function, like a well-funded one.",
    points: [
      "Landing pages & multi-page sites",
      "Copy-ready CMS integration",
      "SEO-correct markup & performance",
      "Analytics & conversion tracking",
    ],
  },
  {
    id: "ecommerce",
    index: "03",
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
    id: "product-design",
    index: "04",
    title: "Product Design",
    summary:
      "Interface design grounded in how the product actually works — wireframes through to a shippable design system.",
    points: [
      "UX flows & wireframing",
      "Design systems & component libraries",
      "Brand-consistent UI design",
      "Prototyping & handoff",
    ],
  },
  {
    id: "maintenance",
    index: "05",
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
  {
    id: "consulting",
    index: "06",
    title: "Technical Consulting",
    summary:
      "An outside read on your stack, architecture, or a build already in progress — before it becomes expensive to fix.",
    points: [
      "Architecture review",
      "Stack & vendor selection",
      "Codebase audits",
      "Scoping & estimation",
    ],
  },
];

export const process = [
  {
    index: "01",
    title: "Discover",
    description:
      "We start with your business, not a template — what the product needs to do, for whom, and what success looks like in three months.",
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
      "Development happens in the open — a staging link updates as we go, so you're seeing progress in weeks, not finding out at the deadline.",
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
      "A finance operations dashboard concept for tracking multi-account cash flow — designed for a small ops team replacing a spreadsheet workflow.",
    stack: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    accent: "from-[#3D5AF6] to-[#6C7BFF]",
  },
  {
    id: "harbor-goods",
    category: "E-commerce",
    title: "Harbor Goods",
    description:
      "A direct-to-consumer storefront concept with custom product configuration, designed to replace a page builder that couldn't handle the catalog.",
    stack: ["Next.js", "Stripe", "Sanity"],
    accent: "from-[#8B6BFF] to-[#3D5AF6]",
  },
  {
    id: "fielder",
    category: "Product Design + Build",
    title: "Fielder",
    description:
      "Scheduling software concept for field service teams — from UX flows through to a working prototype for dispatchers and technicians.",
    stack: ["React", "Node.js", "Figma"],
    accent: "from-[#6C7BFF] to-[#8B6BFF]",
  },
  {
    id: "atlas-clinic",
    category: "Marketing Site",
    title: "Atlas Clinic",
    description:
      "A conversion-focused site concept for a multi-location healthcare practice — built for speed, clarity, and appointment bookings.",
    stack: ["Next.js", "CMS", "SEO"],
    accent: "from-[#3D5AF6] to-[#8B6BFF]",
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
      "You get a written scope and a number before work starts — not an hourly clock that runs longer than expected.",
  },
  {
    title: "Code you actually own",
    description:
      "Standard, documented Next.js and React — no proprietary platform lock-in. You can hand it to another team at any time.",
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
      "It depends on scope — a marketing site and a multi-role web application are very different builds. After an initial call we send a fixed-price quote based on a written scope, so you know the number before anything starts.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Marketing sites typically run 2–4 weeks. Web applications and e-commerce builds run 4–10 weeks depending on scope. You'll get a realistic timeline as part of the proposal, not an optimistic one.",
  },
  {
    question: "Do you work with businesses outside tech?",
    answer:
      "Most of our clients aren't software companies — they're service businesses, retailers, clinics, and small teams that need a product to run part of their business. We handle the technical side end to end.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You own the code and can walk away with it. Most clients stay on a support arrangement for fixes, monitoring, and new features — but it's never required.",
  },
  {
    question: "What's your tech stack?",
    answer:
      "Next.js and React on the frontend, Node.js on the backend, PostgreSQL for data, and Tailwind CSS for styling — a stack chosen for being fast, well-documented, and easy for another team to pick up later.",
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
