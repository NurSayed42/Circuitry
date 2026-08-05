import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import ProductCard, { type Product } from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Product Showcase — Circuitry Labs",
  description:
    "A demo grid of SaaS product cards with a custom cursor, 3D tilt, and staged hover reveals.",
};

const iconProps = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const products: Product[] = [
  {
    name: "Pulse Analytics",
    category: "Analytics",
    description: "A powerful analytics platform for e-commerce growth.",
    accent: "#0D9488",
    icon: (
      <svg {...iconProps}>
        <path d="M4 20V10M12 20V4M20 20v-7" />
      </svg>
    ),
  },
  {
    name: "FlowCRM",
    category: "Sales",
    description: "Pipeline and customer relationships, in one shared view.",
    accent: "#4F7CFF",
    icon: (
      <svg {...iconProps}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 8a3 3 0 1 1 3.2 3M21 20c0-2.6-1.7-4.8-4-5.6" />
      </svg>
    ),
  },
  {
    name: "Vaultly",
    category: "Security",
    description: "Encrypted secrets and access management for growing teams.",
    accent: "#16A34A",
    icon: (
      <svg {...iconProps}>
        <rect x="5" y="11" width="14" height="9" rx="2" />
        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      </svg>
    ),
  },
  {
    name: "Nimbus Ops",
    category: "DevOps",
    description: "Deploy, monitor, and roll back — without leaving one tab.",
    accent: "#A855F7",
    icon: (
      <svg {...iconProps}>
        <path d="M7 18a4 4 0 0 1-1-7.9 5 5 0 0 1 9.6-1.7A4.5 4.5 0 0 1 17 18H7Z" />
      </svg>
    ),
  },
  {
    name: "Signal Desk",
    category: "Support",
    description: "Customer conversations routed to the right person, instantly.",
    accent: "#EC4899",
    icon: (
      <svg {...iconProps}>
        <path d="M21 11.5a7.5 7.5 0 0 1-11.4 6.4L4 19l1.1-4.2A7.5 7.5 0 1 1 21 11.5Z" />
      </svg>
    ),
  },
  {
    name: "Ledger AI",
    category: "Finance",
    description: "Automated bookkeeping that reconciles itself overnight.",
    accent: "#F59E0B",
    icon: (
      <svg {...iconProps}>
        <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
        <path d="M9 8h6M9 12h6" />
      </svg>
    ),
  },
];

export default function ShowcasePage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <div className="max-w-lg">
          <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
            Product Showcase
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
            A grid of SaaS products, built to feel alive.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            Hover any card — custom cursor, 3D tilt, and staged reveals, all driven by
            pointer position.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
