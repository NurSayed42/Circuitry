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
      "A site or web app that loads fast, ranks, and holds up under real traffic — not a template with your logo on it.",
    stack: ["Next.js", "React", "Spring Boot", "PostgreSQL"],
  },
  {
    key: "mobile",
    label: "Mobile",
    title: "Android & iOS Apps",
    description:
      "One app your users can install and rely on — same codebase on both platforms, wired to a real backend, ready for the store.",
    stack: ["Flutter", "REST APIs", "Push Notifications", "Play Store / App Store"],
  },
  {
    key: "software",
    label: "Software",
    title: "Custom Software",
    description:
      "The internal tool or automation that replaces a manual process your team is currently doing by hand.",
    stack: ["Spring Boot", "PostgreSQL", "Docker", "REST APIs"],
  },
  {
    key: "ai",
    label: "AI",
    title: "AI-Enabled Systems",
    description:
      "AI where it actually earns its place in the product — document extraction, search, automation — shipped as a working feature, not a demo.",
    stack: ["OCR", "LLM integration", "Vector search", "Python"],
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    title: "WhatsApp Automation",
    description:
      "Customer messaging and notifications that run through WhatsApp itself — connected to your CRM, triggered by real events, not a manual broadcast list.",
    stack: ["Meta Cloud API", "WhatsApp Business API", "Spring Boot", "Webhooks"],
  },
] as const;
