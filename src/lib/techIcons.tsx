import type { ComponentType, CSSProperties } from "react";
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
import { BsOpenai } from "react-icons/bs";
import { FaAws } from "react-icons/fa";

type IconProps = { className?: string; style?: CSSProperties };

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
  // icon does) — real brand mark pulled from react-icons/bs instead.
  OpenAI: BsOpenai,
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
  // Real AWS brand mark pulled from react-icons/fa (not in react-icons/si).
  AWS: FaAws,
};

// Safety net for any future tag added to the data that isn't in the map
// above — a fallback icon, never an undefined/crashing render.
export const fallbackTechIcon = Cpu;

// Official brand hex values, verified against the `simple-icons` package's
// data (the authoritative source react-icons/si itself is generated from —
// checked directly rather than guessed, since a couple of these had changed
// since memory: Node.js's green is now #5FA04E, not the older #339933).
// OpenAI and AWS have no entry in simple-icons at all (their icons come from
// react-icons/bs and react-icons/fa instead), so those two use the
// well-established brand colors from each company's own visual identity.
export const techColors: Record<string, string> = {
  "Spring Boot": "#6DB33F",
  "Node.js": "#5FA04E",
  "Node.js APIs": "#5FA04E",
  React: "#61DAFB",
  "Next.js": "#000000",
  Flutter: "#02569B",
  "React Native": "#61DAFB",
  Python: "#3776AB",
  OpenAI: "#000000",
  Claude: "#191919",
  "Anthropic Claude": "#191919",
  Gemini: "#8E75B2",
  Docker: "#2496ED",
  AWS: "#FF9900",
  PostgreSQL: "#4169E1",
};
