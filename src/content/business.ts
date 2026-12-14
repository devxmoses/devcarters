/**
 * Business page content: services for businesses, why hire me, how a project runs, terms
 * and the referral partnership. Client work lives in projects.ts and is only linked here.
 * Every claim below comes from the CVs or the case studies on this site.
 */

/** Illustrative proposal shown in the hero. Not a real client. */
export const sampleProposal = {
  title: "Online store with delivery",
  scope: ["Product catalogue and search", "Checkout with Paystack", "Order tracking and emails", "Admin dashboard"],
  price: "Fixed, agreed before work starts",
  timeline: "5 weeks",
  handover: ["Source code", "Domain and hosting", "Documentation"],
};

/** Why a business needs a website at all: the customer's path without one and with one. */
export const whyOnline = {
  headline: "Your website should be doing more of the selling.",
  body: [
    "Customers stay with businesses that make it easy to get what they want. If the only way to find you is to walk or drive around, or to message you on social media and wait for a reply, they'll buy from someone they can order from anywhere, at any time.",
    "A website puts you in that comparison. Anyone can search for what you do, see your products, services and prices, and reach you or place an order before they've left the house.",
  ],
  without: [
    "Hears about you from a friend",
    "Searches your name and finds nothing, or an old social page",
    "Sends a message and waits for a reply",
    "Buys from a business that answered first",
  ],
  with: [
    "Searches for what you sell",
    "Finds your site with your products and prices",
    "Checks reviews and delivery details",
    "Orders or books in minutes, at any hour",
  ],
};

export const proof = [
  { value: "5+", label: "years building production software" },
  { value: "10+", label: "production apps shipped for a software company" },
  { value: "94%", label: "customer satisfaction in technical support" },
  { value: "1", label: "person from first call to long-term support" },
];

export const services = [
  {
    icon: "web",
    title: "Websites and web apps",
    summary:
      "From a fast marketing site to a full web application, so you aren't managing several vendors as you grow.",
    points: ["Marketing sites and landing pages", "Dashboards and internal tools", "Databases and API integrations"],
  },
  {
    icon: "store",
    title: "E-commerce",
    summary:
      "A real catalogue, checkout and order flow with Paystack or Stripe, not a page builder you'll outgrow in a year.",
    points: ["Product catalogue and checkout", "Order and inventory logic", "Paystack and Stripe payments"],
  },
  {
    icon: "saas",
    title: "SaaS products",
    summary: "Accounts, separate data for each customer and subscription billing, built in from day one.",
    points: ["Subscription billing and plans", "Multi-tenant accounts and sign-in", "Onboarding and admin dashboards"],
  },
  {
    icon: "design",
    title: "Product design",
    summary: "Screens designed around how the product actually works, reviewed with you before any code is written.",
    points: ["User flows and wireframes", "Design systems", "Clickable prototypes"],
  },
  {
    icon: "growth",
    title: "SEO and performance",
    summary: "Technical SEO and fast pages that turn visitors into customers, not rankings for their own sake.",
    points: ["Technical SEO and structured data", "Core Web Vitals", "Analytics and conversion tracking"],
  },
  {
    icon: "support",
    title: "Ongoing support",
    summary: "Fixes, monitoring and new features after launch, from the person who built it.",
    points: ["Bug fixes and monitoring", "New features", "Security and performance checks", "Hosting"],
  },
] as const;

export const process = [
  {
    step: "Discover",
    body: "What the product must do, for whom, and what success looks like in three months. You get a written scope and a fixed price.",
  },
  {
    step: "Design",
    body: "Screens shaped around your real content and flows. You review them before any code is written.",
  },
  {
    step: "Build",
    body: "A staging link updates as I build, so you see progress every week instead of at the deadline.",
  },
  {
    step: "Launch and support",
    body: "Deployment, domain and monitoring handled. Then I stay on to fix, extend and improve it.",
  },
];

export const terms = [
  {
    title: "You talk to the person building it",
    body: "No account manager in between. Questions get answered in hours.",
  },
  {
    title: "Fixed scope, fixed price",
    body: "A written scope and a price before work starts, not an hourly clock that keeps running.",
  },
  { title: "Only what you need", body: "No upsold features. If something isn't worth building yet, I'll say so." },
  {
    title: "You own everything",
    body: "Your code, domain and data, plus deployment access and documentation another developer could pick up.",
  },
];

export const fit = {
  good: [
    "You need a working product: a storefront, a dashboard or a booking flow.",
    "You can describe what the business needs, even roughly. I'll help turn it into a scope.",
    "You want to own the result, with nothing locked into a platform.",
  ],
  notYet: [
    "You need it live tomorrow. Scoping and building properly take time.",
    "You want a template with your logo dropped in.",
    "You're not sure you need a website or app yet. Happy to talk that through first.",
  ],
};

export const faqs = [
  {
    q: "What does a project cost?",
    a: "Most start from ₦500,000; smaller builds can cost less. After your first message I send a fixed-price quote based on a written scope, so you know the price before anything starts.",
  },
  {
    q: "How long does it take?",
    a: "Marketing sites usually take 1 to 3 weeks. Web applications and online stores take 3 to 7 weeks, depending on scope. The proposal gives a realistic timeline.",
  },
  {
    q: "Do you work with businesses outside tech?",
    a: "Mostly. Service businesses, retailers, clinics and small teams that need software to run part of the business. I handle the technical side end to end.",
  },
  {
    q: "What happens after launch?",
    a: "You own the code and can take it anywhere. Most clients keep a support arrangement for fixes, monitoring and new features, but it's never required.",
  },
];

export const partnership = {
  pitch: "That conversation you keep having is worth money now.",
  intro:
    "A business owner mentions they need a website, or that their current one embarrasses them. Introduce us, and if it becomes a paid project you earn a real commission: not points or a discount, actual money. I handle everything from proposal to delivery, so all it costs you is the introduction.",
  steps: [
    {
      step: "Make the introduction",
      body: "Send me the business's name and contact, or add me to a chat you're already in. It takes two minutes.",
    },
    {
      step: "I run the project",
      body: "I scope, quote and deliver directly with the client. You don't explain code, negotiate price or manage timelines.",
    },
    {
      step: "You get paid",
      body: "Once the client pays the first invoice on a signed proposal, your commission is sent by bank transfer within five business days.",
    },
  ],
  rates: [
    { value: "10%", label: "of every project you refer" },
    { value: "5%", label: "of retainer payments, for as long as the client stays" },
    { value: "No cap", label: "on referrals or earnings" },
  ],
  audiences: [
    "Freelancers and consultants",
    "Agency owners",
    "Business coaches and mentors",
    "Marketers and social media managers",
    "Real estate and hospitality professionals",
    "Anyone who knows business owners",
  ],
  note: "Commission is paid on projects that close and make a first payment. Ask the business to mention your name, or send the introduction yourself, so the referral is credited to you.",
};
