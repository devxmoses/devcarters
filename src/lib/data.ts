export const siteConfig = {
  name: "DevCarters",
  tagline: "Building apps and websites to expand your business",
  url: "https://www.devcarters.com",
  email: "emoparah@outlook.com",
  // Where the "email us instead" fallback on the contact form actually
  // sends to. Kept separate from the public-facing email above.
  formNotifyEmail: "emoparah@outlook.com",
  description:
    "DevCarters designs and builds web applications, e-commerce platforms, and marketing sites for businesses that need to move fast without breaking their design.",
};

export const navLinks = [
  { label: "Works", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

export const services = [
  {
    id: "web-development",
    index: "01",
    title: "Apps and Web Services",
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

// A mix of live client work (marked with a liveUrl) and illustrative
// concept builds used to demonstrate range and approach. Concepts are
// clearly labeled "Concept" in the UI; live work links to the real site.
type WorkItem = {
  id: string;
  category: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  images?: string[];
  liveUrl?: string;
  accent?: string;
  role: string;
  timeline: string;
  problem: string;
  approach: string[];
  outcome: string;
};

const skinRxGallery = Array.from(
  { length: 9 },
  (_, i) => `/work/skin-rx/${String(i + 1).padStart(2, "0")}.png`
);

const bytTradingGallery = Array.from(
  { length: 18 },
  (_, i) => `/work/byt-trading/${String(i + 1).padStart(2, "0")}.png`
);

const roctalentsGallery = Array.from(
  { length: 4 },
  (_, i) => `/work/roctalents/${String(i + 1).padStart(2, "0")}.png`
);

// The first four items here are what the homepage features (see
// WorkSection's slice(0, 4)); the rest still show up on the /work page.
export const workItems: WorkItem[] = [
  {
    id: "skin-rx",
    category: "Beauty & Skincare",
    title: "Skin Rx",
    description:
      "A skincare e-commerce storefront for the Nigerian market, from product catalog and checkout through to order tracking.",
    stack: ["Next.js", "Paystack", "PostgreSQL"],
    image: skinRxGallery[0],
    images: skinRxGallery,
    liveUrl: "https://skinrx-six.vercel.app",
    role: "E-commerce design & build",
    timeline: "4 weeks",
    problem:
      "SkinRx needed an online storefront Nigerian customers could browse and check out from directly, with real product photography, local pricing, and delivery details, not a third-party marketplace listing.",
    approach: [
      "Built a full product catalog with categories, bestsellers, and a featured-product section, backed by real product photography.",
      "Designed a checkout flow that collects delivery address and phone number and shows order totals in Naira with no hidden steps.",
      "Added customer accounts with a guest checkout fallback, so first-time buyers aren't forced to register before they can order.",
      "Built in social proof: customer ratings, review quotes, and trust indicators surfaced right on the homepage.",
    ],
    outcome:
      "SkinRx now runs as a fully self-served storefront that customers browse, buy from, and check out on directly, live at skinrx-six.vercel.app.",
  },
  {
    id: "roctalents",
    category: "Talent & Entertainment",
    title: "Roctalents",
    description:
      "A global talent and entertainment agency site, covering artist rosters, brand marketing, and project collaboration across sports, music, and comedy.",
    stack: ["Next.js", "CMS", "SEO"],
    image: roctalentsGallery[0],
    images: roctalentsGallery,
    role: "Marketing site design & build",
    timeline: "5 weeks",
    problem:
      "Roctalents needed a site that read as an established global agency, showcasing represented talent across acting, music, sports, and comedy, alongside its own booking and sign-in flow for clients.",
    approach: [
      "Built a bold, editorial homepage anchored by talent photography instead of stock imagery or generic hero graphics.",
      "Organized the agency's services (connecting talent, brand marketing, project collaboration) as a clear three-part breakdown on the homepage.",
      "Structured a talent directory by category, actors, music, sports, comedy touring, so visitors can browse by the kind of work they need.",
      "Added authenticated sign-in and booking flows so returning clients and represented talent have their own access points.",
    ],
    outcome:
      "The result is a site that reads like the global agency Roctalents actually is, with talent, services, and booking all reachable from a single, confident homepage.",
  },
  {
    id: "byt-trading",
    category: "Finance",
    title: "BYT Trading",
    description:
      "A full-fledged algorithmic trading platform, with a marketing site and a client dashboard for live balances, trade volume, and bot performance.",
    stack: ["Next.js", "FastAPI", "PostgreSQL"],
    image: bytTradingGallery[0],
    images: bytTradingGallery,
    liveUrl: "https://byttrading.com",
    role: "Product design & full-stack build",
    timeline: "6 weeks",
    problem:
      "BYT Trading needed a public site that explained its fixed-cycle trading bots in plain terms, alongside a client dashboard where subscribers could track balances, trade volume, and cycle performance without waiting on a support message.",
    approach: [
      "Designed a marketing site structured around the three bot tiers, each with its own risk profile, target rate, and payout frequency stated up front.",
      "Built a full client dashboard, not just a preview, with real-time balance, trade volume, and weekly profit, so subscribers can check performance without contacting support.",
      "Built the trading and cycle logic in Python with FastAPI, with Next.js handling the marketing site and dashboard frontend.",
      "Added a transparency panel that surfaces published target rates and cycle length before a visitor ever signs up.",
    ],
    outcome:
      "The result is a full platform, marketing site plus dashboard, where the pitch (published rates, fixed cycles) and the product (a live dashboard showing exactly that) match, live at byttrading.com.",
  },
  {
    id: "fielder",
    category: "Field Service",
    title: "Fielder",
    description:
      "Scheduling software concept for field service teams, from UX flows through to a working prototype for dispatchers and technicians.",
    stack: ["React", "Node.js", "Figma"],
    image: "/work/fielder.jpg",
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
    category: "Health",
    title: "Atlas Clinic",
    description:
      "A conversion-focused site concept for a multi-location healthcare practice, built for speed, clarity, and appointment bookings.",
    stack: ["Next.js", "CMS", "SEO"],
    image: "/work/atlas-clinic.jpg",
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
    id: "haven-suites",
    category: "Hospitality",
    title: "Haven Suites",
    description:
      "A boutique hotel booking site concept, built around direct reservations and a photography-first presentation of rooms and amenities.",
    stack: ["Next.js", "CMS", "Stripe"],
    image: "/work/haven-suites.jpg",
    accent: "from-[#8B6BFF] to-[#5170FF]",
    role: "Marketing site design & build",
    timeline: "4 weeks, concept build",
    problem:
      "A boutique hotel relied entirely on third-party booking platforms that took a commission on every reservation and buried the property among dozens of similar listings.",
    approach: [
      "Built a direct booking flow with live room availability and pricing, so guests can reserve without going through a commission-charging platform.",
      "Designed room and amenity pages around real photography, letting the property's actual character carry the page instead of generic icons and bullet points.",
      "Added a rate calendar showing price by date, so guests can see cost differences before picking dates instead of discovering them at checkout.",
      "Wired payments to Stripe with a deposit-based booking flow matching how the property actually takes reservations.",
    ],
    outcome:
      "The concept shows a booking experience that keeps guests, and the margin third-party platforms would have taken, directly with the property.",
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
      "It starts from ₦500k+, though a smaller scope build can come in lower than that. A marketing site and a multi-role web application with multiple pages and dashboards are very different builds. After an initial message, we send a fixed-price quote based on a written scope, so you know the number before anything starts.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Marketing sites typically run 1 to 3 weeks . Web applications and e-commerce builds run 3 to 7 weeks depending on scope. You'll get a realistic timeline as part of the proposal, not an optimistic one.",
  },
  {
    question: "Do you work with businesses outside tech?",
    answer:
      "Most of our clients are not software companies. They are service businesses, retailers, clinics, and small teams that need a product to run part of their business. We handle the technical side end to end.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You own the code and can walk away with it. Most clients stay on a support arrangement for fixes, monitoring, and new features, but it's never required.",
  },
  {
    question: "What's your tech stack?",
    answer:
      "Next.js and React on the frontend, Node.js or Python (FastAPI) on the backend, PostgreSQL for data, and Tailwind CSS for styling: a stack chosen for being fast, well-documented, and easy for another team to pick up later.",
  },
];

// Partnership Program content — everyone who refers a business that
// becomes a paying client earns a commission. See src/app/partners.
export const partnerSteps = [
  {
    index: "01",
    title: "Send the intro",
    description:
      "Message us the business's name and contact, or loop us into a call or chat you're already on. It takes two minutes and nothing else is asked of you yet.",
  },
  {
    index: "02",
    title: "We run the whole project",
    description:
      "We scope, quote, and deliver directly with the client. You're not explaining code, negotiating price, or managing timelines, that part was never yours.",
  },
  {
    index: "03",
    title: "You get paid",
    description:
      "Once the client makes their first payment on a signed proposal, your commission goes out by bank transfer within five business days. No invoices, no chasing.",
  },
];

export const partnerTiers = [
  {
    range: "Under ₦1,500,000",
    commission: "10%",
    note: "Marketing sites, landing pages, and smaller builds.",
  },
  {
    range: "₦1,500,000 – ₦5,000,000",
    commission: "10%",
    note: "E-commerce stores, booking systems, most web applications.",
  },
  {
    range: "₦5,000,000+",
    commission: "10%",
    note: "SaaS products, multi-role platforms, larger custom builds.",
  },
];

// Icons for each entry are mapped by position in the section component
// that renders this (see PartnerWhoSection), matching the pattern used
// by WhySection with `differentiators`.
export const partnerAudiences = [
  {
    label: "Freelancers & consultants",
    description:
      "You already talk to business owners about branding, marketing, or operations. This is one more thing worth mentioning.",
  },
  {
    label: "Agency owners",
    description:
      "Work outside your team's scope, dev, e-commerce, custom builds, doesn't have to become a client you turn away.",
  },
  {
    label: "Business coaches & mentors",
    description:
      "You're often the one telling a client they need to get online. Now that advice can pay you back.",
  },
  {
    label: "Marketers & social managers",
    description:
      "You already know exactly which of your clients has a site that's holding their brand back.",
  },
  {
    label: "Real estate & hospitality pros",
    description:
      "Property owners, landlords, and hotel operators you deal with regularly are exactly who we build for.",
  },
  {
    label: "Anyone with a network",
    description:
      "You don't need to be in tech. If you know people running a business, you already qualify.",
  },
];

export const partnerBenefits = [
  {
    title: "No ceiling on what you earn",
    description:
      "Commission stacks across every business you refer, with no monthly cap and no limit on how many introductions you make.",
  },
  {
    title: "Paid on retainers too",
    description:
      "Clients who stay on for ongoing support keep paying us, and we keep paying you 5% of every retainer payment for as long as they stay.",
  },
  {
    title: "You stay hands-off",
    description:
      "We run the scoping calls, write the proposal, and deliver the project. Your part ends at the introduction.",
  },
  {
    title: "A portfolio you can point to",
    description:
      "Real, live client work, not vague claims, so you're recommending something you can actually show the business owner.",
  },
];

export const partnerFaqs = [
  {
    question: "How much can I actually earn?",
    answer:
      "It depends on the project's size, its commission tier, and how many businesses you refer, there's no cap either way. Check the tiers above for exact numbers: a single mid-sized referral (₦1.5M–₦5M) alone can be worth ₦150,000–₦500,000 at current rates.",
  },
  {
    question: "When do I get paid?",
    answer:
      "Once the client makes their first payment on a signed proposal, your commission is sent by bank transfer within five business days.",
  },
  {
    question: "Do I need to know anything about web development?",
    answer:
      "No. You're not scoping or building anything. If you can say \"they need a website\" or \"their site is outdated,\" that's enough to send them our way.",
  },
  {
    question: "Is there a limit to how many businesses I can refer?",
    answer:
      "None. Refer one business or fifty. Every one that becomes a paying client earns you a commission.",
  },
  {
    question: "What if the business doesn't move forward?",
    answer:
      "No introduction is wasted, but commission is only paid on projects that close and get their first payment. We'll always tell you honestly where things stand.",
  },
  {
    question: "How do you make sure I get credit for my referral?",
    answer:
      "Every application asks who referred them, so have your contact mention your name, or send the introduction to us directly, and it's tied to you from the first conversation.",
  },
];

export const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Tailwind CSS",
  "Stripe",
  "Figma",
  "Vercel",
  "GraphQL",
];
