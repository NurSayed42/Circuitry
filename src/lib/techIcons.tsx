import type { ComponentType } from "react";
import { Apple, BrainCircuit, Boxes, Cpu, Webhook, Workflow } from "lucide-react";
import {
  SiAndroid,
  SiAnthropic,
  SiDeepseek,
  SiDjango,
  SiDocker,
  SiFirebase,
  SiFlutter,
  SiGooglecloud,
  SiGooglegemini,
  SiKubernetes,
  SiLangchain,
  SiMeta,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
} from "react-icons/si";

type IconProps = { className?: string };

// Shared, single lookup — keyed by the exact tag string as it appears in
// `services[].stack[].name` in `@/lib/site`. Every card renders its tags
// through this same table (see ServiceScene.tsx), so there's nowhere for
// per-card inconsistency to hide.
export const techIcons: Record<string, ComponentType<IconProps>> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Node.js": SiNodedotjs,
  "Node.js APIs": SiNodedotjs,
  "Spring Boot": SiSpringboot,
  PostgreSQL: SiPostgresql,
  Flutter: SiFlutter,
  "React Native": SiReact,
  Firebase: SiFirebase,
  iOS: Apple,
  Android: SiAndroid,
  // No OpenAI logo exists in react-icons/si (only the unrelated "OpenAI Gym"
  // icon does) — using the generic fallback rather than a wrong logo.
  OpenAI: Cpu,
  "Anthropic Claude": SiAnthropic,
  Claude: SiAnthropic,
  Gemini: SiGooglegemini,
  "Machine Learning": BrainCircuit,
  LangChain: SiLangchain,
  Python: SiPython,
  Django: SiDjango,
  Microservices: Boxes,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  "Meta Cloud API": SiMeta,
  "CRM Integration": Workflow,
  Webhooks: Webhook,
  // Present in the current services data but not in the specified mapping —
  // real brand icons exist for these, so using them instead of a fallback.
  MySQL: SiMysql,
  "Tailwind CSS": SiTailwindcss,
  DeepSeek: SiDeepseek,
  GCP: SiGooglecloud,
  // No brand icon available anywhere in the installed set (verified) —
  // generic fallback.
  Pinecone: Cpu,
  "Llama 3": Cpu,
  AWS: Cpu,
};

// Safety net for any future tag added to the data that isn't in the map
// above — a fallback icon, never an undefined/crashing render.
export const fallbackTechIcon = Cpu;
