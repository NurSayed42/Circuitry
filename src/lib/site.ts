export const site = {
  name: "Circuitry Labs",
  tagline: "Web, mobile & AI systems — designed, built, and shipped.",
  email: "hello@circuitrylabs.com",
  location: "Dhaka, Bangladesh",
};

// `stack[].icon` keys into the lookup table in `@/lib/techIcons`.
// `idealFor` — the audience tag shown on the card ("Perfect For").
// `capabilities` — concrete things we build under this service, shown as a
// chip list on the card (buyers scan this before they read prose).
// `cases` — 2 real client pain points this service solves, shown in the
// modal opened from the card's CTA. Each case is a mini case study:
// problem → solution → business outcome → typical timeline → best-fit industries.
export const services = [
  {
    key: "web",
    title: "Custom Web Applications",
    description:
      "We build custom web applications that help businesses automate operations, manage customers, and deliver better digital experiences.",
    idealFor: ["Startups", "Growing Businesses", "SMEs"],
    capabilities: [
      { group: "Business Systems", items: ["ERP", "CRM"] },
      { group: "Customer Experience", items: ["Customer Portals", "Marketplaces", "Booking Systems"] },
      { group: "Internal Operations", items: ["Internal Dashboards", "Admin Panels"] },
    ],
    stack: [
      { name: "Next.js", icon: "nextjs" },
      { name: "React", icon: "react" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Spring Boot", icon: "springboot" },
      { name: "MySQL", icon: "mysql" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
    cases: [
      {
        problem: "Our website is slow and looks outdated — visitors bounce before they even see what we offer.",
        solution: "We rebuild it on Next.js with edge rendering, so pages load noticeably faster even on mobile networks.",
        outcome: "Faster pages, a lower bounce rate, and more visitors who stick around long enough to convert.",
        timeline: "3–5 Weeks",
        bestFor: "E-commerce, Marketing Sites, SMEs",
      },
      {
        problem: "We need a client/B2B portal, but our current stack chokes when too many people log in at once.",
        solution: "We design the backend for concurrent load from day one — proper caching, connection pooling, and APIs built to scale.",
        outcome: "A portal that stays reliable as login traffic grows, instead of falling over at the worst possible time.",
        timeline: "6–10 Weeks",
        bestFor: "B2B SaaS, Growing Startups, Software Companies",
      },
    ],
  },
  {
    key: "mobile",
    title: "Mobile App Development",
    description:
      "We build cross-platform mobile apps for customers, field teams, and internal operations — one codebase, real-time sync, every store.",
    idealFor: ["Startups Launching a Mobile Product", "Field-Service Businesses", "Consumer Apps"],
    capabilities: [
      { group: "Customer-Facing", items: ["Customer Apps", "Delivery Apps"] },
      { group: "Field & Operations", items: ["Field Workforce Apps", "Internal Apps"] },
      { group: "Industry-Specific", items: ["Healthcare Apps"] },
    ],
    stack: [
      { name: "React Native", icon: "reactnative" },
      { name: "Flutter", icon: "flutter" },
      { name: "Firebase", icon: "firebase" },
      { name: "Node.js APIs", icon: "nodejs" },
    ],
    cases: [
      {
        problem: "We need an app on both iOS and Android, but building two separate native apps doubles our budget.",
        solution: "We build one React Native / Flutter codebase that ships to both stores, cutting dev time and long-term maintenance in half.",
        outcome: "One app store submission process, one codebase to maintain, and a materially smaller engineering bill.",
        timeline: "6–10 Weeks",
        bestFor: "Startups, Consumer Apps, SMEs",
      },
      {
        problem: "Our field staff work in areas with no signal, and the app just breaks when they lose connection.",
        solution: "We design offline-first, so the app keeps working locally and syncs automatically the moment connection returns.",
        outcome: "Field staff keep working through dead zones instead of losing data or standing around waiting for bars.",
        timeline: "8–12 Weeks",
        bestFor: "Logistics, Field Service, Healthcare",
      },
    ],
  },
  {
    key: "ai",
    title: "AI Solutions & Business Automation",
    description:
      "We build AI assistants, document automation, and workflow automation that remove repetitive manual work from your team.",
    idealFor: ["Support Teams Drowning in Tickets", "Teams Doing Manual Data Entry", "Businesses New to AI"],
    capabilities: [
      { group: "Assistants & Chat", items: ["AI Assistants", "Chatbots"] },
      { group: "Knowledge & Documents", items: ["Knowledge Base AI", "Document AI"] },
      { group: "Automation & Insights", items: ["Automation", "Reporting"] },
    ],
    stack: [
      { name: "OpenAI", icon: "openai" },
      { name: "Anthropic Claude", icon: "claude" },
      { name: "DeepSeek", icon: "deepseek" },
      { name: "Llama 3", icon: "llama" },
      { name: "LangChain", icon: "langchain" },
      { name: "Pinecone", icon: "pinecone" },
      { name: "Python", icon: "python" },
    ],
    cases: [
      {
        problem: "Our support team spends hours answering the same questions every day.",
        solution: "We build an AI assistant trained on your own documentation, policies, and knowledge base.",
        outcome: "Reduce repetitive support work while providing faster responses to employees and customers.",
        timeline: "3–6 Weeks",
        bestFor: "Healthcare, Finance, SaaS, Internal Teams",
      },
      {
        problem: "We tried a chatbot before, but it confidently made up wrong answers.",
        solution: "We ground every response in vector search over your real data, so answers are traceable to a source instead of guessed.",
        outcome: "Answers your team can actually trust, each one traceable back to a real document instead of a guess.",
        timeline: "4–8 Weeks",
        bestFor: "SaaS, Finance, Customer Support Teams",
      },
    ],
  },
  {
    key: "architecture",
    title: "Backend Engineering & Cloud Infrastructure",
    description:
      "We build backend systems, APIs, and cloud deployments engineered for dependable uptime as you grow.",
    idealFor: ["Businesses Outgrowing Their Backend", "Teams Needing Dependable APIs", "Software Companies"],
    capabilities: [
      { group: "Core Backend", items: ["API Development", "Authentication", "Database Design"] },
      { group: "Integration", items: ["Integrations"] },
      { group: "Cloud & Ops", items: ["Cloud Deployment", "Monitoring", "Deployment"] },
    ],
    stack: [
      { name: "Spring Boot", icon: "springboot" },
      { name: "Microservices", icon: "microservices" },
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Docker", icon: "docker" },
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "AWS", icon: "aws" },
      { name: "GCP", icon: "gcp" },
    ],
    cases: [
      {
        problem: "Our system goes down during peak traffic — exactly when customers actually need it.",
        solution: "We design load-tested backend systems built for dependable uptime, not bolted on after launch.",
        outcome: "The system stays up through the traffic spikes that used to take it down.",
        timeline: "6–10 Weeks",
        bestFor: "E-commerce, SaaS, High-Traffic Platforms",
      },
      {
        problem: "We failed a security audit and don't know where to even start fixing it.",
        solution: "We implement security best practices across the stack and document them, so the next audit is a formality, not a scramble.",
        outcome: "A documented security posture that turns the next audit into a formality instead of a scramble.",
        timeline: "4–8 Weeks",
        bestFor: "Finance, Healthcare, B2B SaaS",
      },
    ],
  },
] as const;

export const faqs = [
  {
    question: "Can we build just a web app or mobile app first without the whole system?",
    answer:
      "Yes. Start with any single piece — web, mobile, or an AI workflow — built to expand later without a rebuild.",
  },
  {
    question: "What's the estimated timeline for a full system?",
    answer: "MVPs take 4–6 weeks; full platforms take 8–12 weeks. Milestones are fixed before we write any code.",
  },
  {
    question: "Who owns the source code once the project is done?",
    answer: "You do — 100%, from day one. No license fees, no retained rights, no vendor lock-in.",
  },
  {
    question: "Can we sign an NDA before sharing project details?",
    answer: "Yes — just mention it when you reach out and we'll sign before any detailed scoping call.",
  },
  {
    question: "How do payments and milestones work?",
    answer:
      "Fixed milestones agreed upfront, with payment tied to each one. No hourly billing, no surprise invoices.",
  },
  {
    question: "Do you provide maintenance?",
    answer:
      "Yes. Every project includes a post-launch support window, plus optional ongoing maintenance plans after that.",
  },
  {
    question: "How do you communicate during development, and what happens after launch?",
    answer:
      "You talk directly with the engineers building your system — no sales reps, no middlemen — via a dedicated channel and regular demos. After launch you get full source code, docs, and a support window.",
  },
] as const;