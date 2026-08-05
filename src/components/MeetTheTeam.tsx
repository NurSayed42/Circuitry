import { Bot, Compass, Layers, Monitor, Server, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";

const capabilities = [
  {
    title: "Engineering Leadership",
    description: "Architecture decisions, delivery accountability, and client communication.",
    icon: Compass,
  },
  {
    title: "Product Engineering",
    description: "Turning requirements into a system that actually ships.",
    icon: Layers,
  },
  {
    title: "Frontend Engineering",
    description: "Web UI built for speed, accessibility, and polish.",
    icon: Monitor,
  },
  {
    title: "Backend Engineering",
    description: "APIs, databases, and infrastructure that hold up under load.",
    icon: Server,
  },
  {
    title: "AI Engineering",
    description: "RAG systems, agents, and automation grounded in your data.",
    icon: Bot,
  },
  {
    title: "Quality Assurance",
    description: "Testing and security checks before anything reaches production.",
    icon: ShieldCheck,
  },
];

export default function MeetTheTeam() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-xl">
            <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
              Engineering Team
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
              Founder-led, engineer-driven.
            </h2>
            <p className="mt-4 max-w-lg text-zinc-600">
              No account manager between you and the people writing your code — every
              engagement is covered end to end, from architecture to QA.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-zinc-200 bg-zinc-50/80 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-soft text-blue">
                  <c.icon className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-zinc-900">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{c.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
