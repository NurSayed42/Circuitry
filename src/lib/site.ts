export const site = {
  name: "SyntaxHubIT",
  tagline: "Web, mobile & AI systems — designed, built, and shipped.",
  email: "hello@syntaxhubit.com",
  location: "Dhaka, Bangladesh",
};

// `stack[].icon` keys into the lookup table in `@/lib/techIcons`.
// `idealFor` — short "Best For" tags shown on the Services page discovery card.
// `whatWeBuild` — a flat list of concrete things we build under this solution.
// `commonUseCases` — industries/contexts this solution shows up in most,
// derived from the real `cases[].bestFor` data below (never invented).
// `cases` — 2 real business pain points this solution solves, shown in the
// "Typical Business Scenarios" accordion: problem → solution → business
// outcome → typical delivery range → common use cases.
export const services = [
  {
    key: "enterprise",
    title: "Enterprise Software",
    description:
      "Internal systems and business platforms built around how your team actually works — not off-the-shelf software you have to work around.",
    idealFor: ["Growing Businesses", "B2B SaaS", "High-Traffic Platforms"],
    whatWeBuild: ["ERP", "CRM", "Internal Dashboards", "Admin Panels"],
    commonUseCases: ["E-commerce", "SaaS", "High-Traffic Platforms", "Finance", "Healthcare", "B2B SaaS"],
    stack: [
      { name: "Spring Boot", icon: "springboot" },
      { name: "Microservices", icon: "microservices" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Docker", icon: "docker" },
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "AWS", icon: "aws" },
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
  {
    key: "web",
    title: "Web Applications",
    description:
      "Fast, reliable web platforms and customer portals that scale with your traffic — built to convert visitors, not just look good.",
    idealFor: ["Startups", "E-commerce", "SMEs"],
    whatWeBuild: ["Customer Portals", "Marketplaces", "Booking Systems", "Marketing Sites"],
    commonUseCases: ["E-commerce", "Marketing Sites", "B2B SaaS", "Growing Startups", "SMEs"],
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
    title: "Mobile Applications",
    description:
      "iOS and Android apps built on one codebase, synced with your backend in real time — for customers and field teams alike.",
    idealFor: ["Startups", "Field-Service Businesses", "Consumer Apps"],
    whatWeBuild: ["Customer Apps", "Delivery Apps", "Field Workforce Apps", "Internal Apps"],
    commonUseCases: ["Startups", "Consumer Apps", "Logistics", "Field Service", "Healthcare"],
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
    title: "AI Solutions",
    description:
      "Assistants and workflow automation that take repetitive manual work off your team's plate — grounded in your own data, not guesses.",
    idealFor: ["Support Teams", "Operations Teams", "Businesses New to AI"],
    whatWeBuild: ["AI Assistants", "Chatbots", "Knowledge Base AI", "Document AI"],
    commonUseCases: ["Healthcare", "Finance", "SaaS", "Internal Teams", "Customer Support Teams"],
    stack: [
      { name: "OpenAI", icon: "openai" },
      { name: "Anthropic Claude", icon: "claude" },
      { name: "LangChain", icon: "langchain" },
      { name: "Pinecone", icon: "pinecone" },
      { name: "Python", icon: "python" },
      { name: "DeepSeek", icon: "deepseek" },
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
] as const;

// "Included In Every Project" — identical across all four solutions, shown
// once per solution block on the Services page.
export const projectDeliverables = [
  "Source Code Ownership",
  "Technical Documentation",
  "Deployment Assistance",
  "Knowledge Transfer",
  "Warranty",
  "Post-launch Support",
] as const;

// Services-page FAQ — mostly the same topics as the homepage's `faqs`
// (reworded slightly for this page's context), swapping the payments
// question for one about working with an existing internal team, since
// that's a more common objection from a buyer evaluating a vendor.
export const servicesFaqs = [
  {
    question: "Who owns the source code?",
    answer: "You do — 100%, from day one. No license fees, no retained rights, no vendor lock-in.",
  },
  {
    question: "Can you work with our internal team?",
    answer:
      "Yes — we regularly work alongside in-house engineers, either as a dedicated build team or as an extension of yours, with direct communication throughout.",
  },
  {
    question: "Can you sign an NDA?",
    answer: "Yes — just mention it when you reach out and we'll sign before any detailed scoping call.",
  },
  {
    question: "Do you support existing systems?",
    answer:
      "Yes — we regularly integrate with and modernize existing systems. We start by auditing what you already have before recommending a full rebuild or incremental modernization.",
  },
  {
    question: "How long does a typical project take?",
    answer: "MVPs take 4–6 weeks; full platforms take 8–12 weeks. Milestones are fixed before we write any code.",
  },
  {
    question: "Do you provide post-launch maintenance?",
    answer:
      "Yes. Every project includes a post-launch support window, plus optional ongoing maintenance plans after that.",
  },
] as const;

export const faqs = [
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
    question: "Can you work with our existing systems, or do we need to start from scratch?",
    answer:
      "Yes — we regularly integrate with and modernize existing systems. We start by auditing what you already have before recommending a full rebuild or incremental modernization.",
  },
] as const;