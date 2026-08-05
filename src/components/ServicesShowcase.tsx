import { Bot, Code2, Globe, Smartphone } from "lucide-react";
import Reveal from "@/components/Reveal";

const cards = [
  {
    title: "Custom Software Development",
    description: "Business tools and internal systems built around how your team actually works.",
    icon: Code2,
  },
  {
    title: "Web Application Development",
    description: "Fast, reliable web platforms and customer portals that scale with your traffic.",
    icon: Globe,
  },
  {
    title: "Mobile App Development",
    description: "iOS and Android apps built on one codebase, synced with your backend in real time.",
    icon: Smartphone,
  },
  {
    title: "AI Solutions & Automation",
    description: "Assistants and workflow automation that take repetitive manual work off your team's plate.",
    icon: Bot,
  },
];

const additionalExpertise = [
  "API Development",
  "Cloud Deployment",
  "DevOps",
  "System Integration",
  "Legacy Modernization",
];

export default function ServicesShowcase() {
  return (
    <section className="bg-neutral-50 py-13">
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
              <div className="h-full rounded-2xl border border-zinc-200/80 bg-white/60 p-6 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-soft text-blue">
                  <c.icon className="h-5.5 w-5.5" strokeWidth={1.7} />
                </div>
                <h3 className="mt-5 font-display text-base font-semibold text-zinc-900">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{c.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 border-t border-zinc-200 pt-8">
            <span className="font-mono text-[12px] uppercase tracking-widest text-zinc-500">
              Additional Expertise
            </span>
            {additionalExpertise.map((e) => (
              <span
                key={e}
                className="rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-sm uppercase tracking-wide text-zinc-600"
              >
                {e}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
