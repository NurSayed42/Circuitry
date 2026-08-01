export const site = {
  name: "Circuitry Labs",
  tagline: "Web, mobile & AI systems — designed, built, and shipped.",
  email: "hello@circuitrylabs.com",
  phone: "+880 1XXX-XXXXXX",
  location: "Dhaka, Bangladesh",
};

export const services = [
  {
    key: "web",
    label: "Web",
    title: "Web Platforms",
    description:
      "Marketing sites, dashboards, and full web applications — built for speed, SEO, and real traffic.",
    stack: ["Next.js", "React", "Spring Boot", "PostgreSQL"],
  },
  {
    key: "mobile",
    label: "Mobile",
    title: "Android & iOS Apps",
    description:
      "Native-feeling mobile apps for Android and iOS from one codebase, connected to a proper backend.",
    stack: ["Flutter", "REST APIs", "Push Notifications", "Play Store / App Store"],
  },
  {
    key: "software",
    label: "Software",
    title: "Custom Software",
    description:
      "Internal tools, automation systems, and business software — the unglamorous systems that keep operations running.",
    stack: ["Spring Boot", "PostgreSQL", "Docker", "REST APIs"],
  },
  {
    key: "ai",
    label: "AI",
    title: "AI-Enabled Systems",
    description:
      "OCR, document processing, and AI features wired into real products — not demos, working pipelines.",
    stack: ["OCR", "LLM integration", "Vector search", "Python"],
  },
] as const;
