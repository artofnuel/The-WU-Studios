export interface Service {
  station: string;
  name: string;
  description: string;
  deliverables: string[];
  goodFor: string;
}

export interface ServicePackage {
  slug: "ideation" | "web" | "marketing";
  number: string;
  name: string;
  display: [string, string];
  forWhom: string;
  includes: string[];
  timeline: string;
  shape: string;
  services: Service[];
}

export const servicePackages: ServicePackage[] = [
  {
    slug: "ideation",
    number: "01",
    name: "Ideation & Consultation",
    display: ["Ideation", "& Consultation."],
    forWhom: "You have an idea, or a site that has stopped working for you — and you're not sure what to fix first.",
    includes: [
      "Discovery and strategy session",
      "Positioning, messaging and audience",
      "Website / store teardown and audit",
      "Sitemap, scope and user journey",
      "Brand basics: logo, type, colour, rules",
      "A written roadmap you can keep and action",
    ],
    timeline: "1–3 weeks",
    shape: "Fixed engagement",
    services: [
      {
        station: "Start",
        name: "Strategy & positioning",
        description:
          "Who you're for, what you sell, why anyone should care — decided before a pixel is drawn. We turn a fuzzy idea into a clear position, a short message and a scope you can quote against.",
        deliverables: [
          "Discovery workshop and audience notes",
          "Positioning statement and messaging hierarchy",
          "Competitor and market review",
          "Sitemap, user journey and scope",
          "A written digital roadmap",
        ],
        goodFor: "You have an idea, a pivot, or a site that no longer says the right thing.",
      },
      {
        station: "Define",
        name: "Brand & identity",
        description:
          "The visual rules that make you recognisable everywhere — not just a logo file. Type, colour, spacing, photography direction and the guardrails that keep it consistent as you grow.",
        deliverables: [
          "Logo and core marks",
          "Type and colour system",
          "Usage rules and templates",
          "Social and document basics",
        ],
        goodFor: "You look like everyone else — or nothing like yourself yet.",
      },
    ],
  },
  {
    slug: "web",
    number: "02",
    name: "Web Building & Management",
    display: ["Web Building", "& Management."],
    forWhom: "You need a site or store that works — and someone to keep it working after launch.",
    includes: [
      "Design and build: 3–10 pages or a store",
      "Copy guidance and content structure",
      "Next.js, Shopify or WooCommerce",
      "Payments, CRM and email integrations",
      "Launch SEO, analytics and QA",
      "Optional management: hosting, updates, backups, edits, support",
    ],
    timeline: "3–8 weeks, then optional monthly management",
    shape: "Fixed project + retainer",
    services: [
      {
        station: "Build",
        name: "Website design & build",
        description:
          "Fast, responsive sites designed around one job: turning a visitor into an enquiry. Designed in the browser, built in Next.js, handed over with a system you can keep growing.",
        deliverables: [
          "Design system and page designs",
          "Responsive Next.js build",
          "Copy guidance and content migration",
          "Launch SEO, analytics and accessibility pass",
          "Handover and training",
        ],
        goodFor: "You need a site you're proud to send — and that loads before people leave.",
      },
      {
        station: "Sell",
        name: "Ecommerce",
        description:
          "Store builds and migrations where the product page and checkout get the same attention as the homepage. Shopify, WooCommerce or Next.js commerce, wired to the payments people actually use.",
        deliverables: [
          "Store build or migration",
          "Product, collection and checkout design",
          "Payments and shipping setup",
          "Email flows: welcome, abandoned cart, post-purchase",
          "Launch QA and analytics",
        ],
        goodFor: "You sell — or want to — and the current checkout is losing the sale.",
      },
      {
        station: "Manage",
        name: "Management & care",
        description:
          "The quiet work that keeps a live site alive: updates, backups, uptime monitoring, security, content edits and a monthly health report. No ticket queue that swallows requests.",
        deliverables: [
          "Hosting, DNS and uptime monitoring",
          "Updates, backups and security",
          "Content edits and new pages",
          "Monthly health and analytics report",
          "Priority support window",
        ],
        goodFor: "You're live, but nobody is watching the shop.",
      },
    ],
  },
  {
    slug: "marketing",
    number: "03",
    name: "Digital Marketing & Growth",
    display: ["Digital Marketing", "& Growth."],
    forWhom: "It's live — now you need people to find it, trust it and buy from it.",
    includes: [
      "Technical and local SEO",
      "Content plan and production",
      "Email flows and campaigns",
      "Social templates and scheduling",
      "CRO tests and landing pages",
      "Analytics and a monthly report",
    ],
    timeline: "Monthly retainer, 3-month minimum",
    shape: "Monthly partnership",
    services: [
      {
        station: "Tell",
        name: "Content & social",
        description:
          "Words and images that sound like you and do a job: explain the offer, answer the objection, show the proof. Copy, content calendars, email flows and social templates your team can actually keep up with.",
        deliverables: [
          "Content plan and calendar",
          "Website and campaign copy",
          "Email flows and newsletters",
          "Social templates and scheduling",
          "Photography / art direction",
        ],
        goodFor: "You're live but quiet — or posting without a plan.",
      },
      {
        station: "Grow",
        name: "SEO & growth",
        description:
          "The compounding work: technical SEO, speed, on-page and local search, then conversion tests backed by analytics. We measure what we ship and report it in plain language.",
        deliverables: [
          "Technical SEO and speed fixes",
          "Keyword and on-page work",
          "Local SEO and Google Business Profile",
          "CRO audits and A/B tests",
          "GA4, Search Console and monthly reporting",
        ],
        goodFor: "The site works, but the graph is flat.",
      },
    ],
  },
];

export const quoteFactors = [
  ["Scope", "How many pages, products or flows — and how much has to be invented versus adapted."],
  ["Integrations", "Payments, CRM, email, booking or inventory systems that need to talk to each other."],
  ["Content readiness", "Do you have copy, photography and product data — or are we starting from a blank page?"],
  ["Timeline", "A standard build runs 3–8 weeks. Shorter timelines change the plan, not just the pace."],
  ["After launch", "One-off project, or a monthly management and growth partnership?"],
] as const;

export const serviceFaqs = [
  {
    q: "Do you work with pre-revenue startups?",
    a: "Yes — that's often where Ideation & Consultation earns its keep. We'll tell you honestly if a full build is premature and what to do first instead.",
  },
  {
    q: "Can you fix my existing site instead of rebuilding it?",
    a: "Usually. We start with a teardown: speed, checkout, homepage, SEO basics. If a fix sprint gets you further than a rebuild, that's what we'll quote.",
  },
  {
    q: "Do you use templates?",
    a: "No page-builder templates. We build on a consistent design system and a modern stack (Next.js, Shopify or WooCommerce) so the site is fast and yours to keep.",
  },
  {
    q: "What do you need from me?",
    a: "A decision-maker, access to your current site and analytics, your content or the willingness to create it, and one point of contact. We'll handle the rest of the process.",
  },
  {
    q: "How long does a build take?",
    a: "Ideation runs 1–3 weeks. A typical site build runs 3–8 weeks, depending on scope, integrations and how ready your content is. You get a dated plan before we start.",
  },
  {
    q: "How do payment terms work?",
    a: "Fixed projects are 50% to book and 50% at launch. Retainers are monthly with a 3-month minimum. Every quote is valid for 14 days and scoped in writing.",
  },
  {
    q: "Can I share the brief with a partner or investor?",
    a: "Yes. Every brief gets a private share link and a PDF the moment it's sent — pass it to whoever needs to see it.",
  },
];
