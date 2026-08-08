import Link from "next/link";
import { Bot, Building2, Globe, Smartphone } from "lucide-react";
import Reveal from "@/components/Reveal";

const cards = [
  {
    title: "Enterprise Software",
    description: "Internal systems and business platforms built around how your team actually works.",
    icon: Building2,
  },
  {
    title: "Web Applications",
    description: "Fast, reliable web platforms and customer portals that scale with your traffic.",
    icon: Globe,
  },
  {
    title: "Mobile Applications",
    description: "iOS and Android apps built on one codebase, synced with your backend in real time.",
    icon: Smartphone,
  },
  {
    title: "AI Solutions",
    description: "Assistants and workflow automation that take repetitive manual work off your team's plate.",
    icon: Bot,
  },
];

export default function ServicesShowcase() {
  return (
    <section className="bg-neutral-50 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="mx-auto max-w-xl text-center">
            <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
              What We Build
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
              Software built around your business, not the other way around.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <Link
                href="/services"
                className="group flex h-full flex-col rounded-2xl border border-zinc-200/80 bg-white/60 p-6 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-soft text-blue">
                  <c.icon className="h-5.5 w-5.5" strokeWidth={1.7} />
                </div>
                <h3 className="mt-5 font-display text-base font-semibold text-zinc-900">
                  {c.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-600">{c.description}</p>
                <span className="mt-4 font-mono text-[13px] uppercase tracking-wide text-blue group-hover:underline">
                  Learn more →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
