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
      "From a fast marketing site to a full web application built on Next.js and React, one team handles the range, so you're not managing multiple vendors as your needs grow.",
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
      "Storefronts wired to Stripe for payments with a real product catalog and checkout flow, not page builders you'll outgrow in a year.",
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
      "Multi-tenant products with Stripe subscription billing and secure account architecture built in from day one, not bolted on after launch.",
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
      "Interface design grounded in how the product actually works, from UX flows and wireframes through to a shippable design system.",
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
      "Technical SEO, structured data, and Core Web Vitals performance work that turn traffic into revenue, not just rankings for their own sake.",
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
      "Retained engineering, from bug fixes and monitoring to new features, for teams who shipped with us and need the product to keep improving.",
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
    id: "skin-rx",
    category: "E-commerce",
    title: "Skin Rx",
    description:
      "A skincare e-commerce concept built around routine-based product bundles and a quiz-driven, personalized shopping flow.",
    stack: ["Next.js", "Stripe", "Sanity"],
    accent: "from-[#8B6BFF] to-[#5170FF]",
    role: "E-commerce design & build",
    timeline: "6 weeks, concept build",
    problem:
      "A direct-to-consumer skincare brand's routine was scattered across generic product pages, with no guidance for customers who didn't know which combination of products actually suited their skin.",
    approach: [
      "Built a short skin-type quiz that routes customers straight to a matched product bundle instead of a generic catalog grid.",
      "Modeled routines and bundles as structured content, so a morning routine or acne routine sells as one product with its own price and page.",
      "Wired checkout to Stripe with subscription support for repeat-purchase products customers reorder monthly.",
      "Designed product pages around ingredients and usage, the two things skincare shoppers actually decide on.",
    ],
    outcome:
      "The concept shows a storefront that sells routines, not just individual products, guiding first-time visitors to the right bundle instead of leaving them to guess.",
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
  {
    id: "byt-trading",
    category: "Marketing Site",
    title: "BYT Trading",
    description:
      "A business site concept for a trading and import-export company, built to read as established and make direct inquiry easy.",
    stack: ["Next.js", "CMS", "SEO"],
    accent: "from-[#5170FF] to-[#8DA0FF]",
    role: "Marketing site design & build",
    timeline: "3 weeks, concept build",
    problem:
      "A trading company's only online presence was a single static page with a phone number, giving prospective partners no way to see what they trade, where they operate, or why they should be trusted with a shipment.",
    approach: [
      "Structured the site around what a prospective buyer or partner actually needs first: product categories, regions served, and how to start an inquiry.",
      "Built a categorized catalog of trade goods with clear specifications instead of a single long page.",
      "Added a direct inquiry flow that routes by product category, so a request reaches the right contact immediately.",
      "Rebuilt on Next.js with fast, indexable pages so the company shows up when buyers search for what they trade.",
    ],
    outcome:
      "The concept shows a business site that reads as an established trading operation, with clear categories and a direct inquiry path instead of a single page and a phone number.",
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
];

export const differentiators = [
  {
    title: "You talk to the person building it",
    description:
      "You work directly with the developer or designer on your project, from kickoff to launch, not an account manager relaying messages in between.",
  },
  {
    title: "Fixed scope, fixed price",
    description:
      "You get a written scope and a number before work starts, not an hourly clock that runs longer than expected.",
  },
  {
    title: "We recommend what you actually need",
    description:
      "No upsold features or trend-chasing tech you'll never use. We scope for what will actually grow your business, and say so plainly if something isn't worth building yet.",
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
