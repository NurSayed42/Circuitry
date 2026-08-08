import { Bug, ChevronRight, Code2, Network, PenTool, Repeat, Rocket } from "lucide-react";
import Reveal from "@/components/Reveal";

const stages = [
  {
    label: "Design",
    icon: PenTool,
    description: "Wireframes and UX decisions made before code is written.",
  },
  {
    label: "Architecture",
    icon: Network,
    description: "System structure and data flow mapped out end to end.",
  },
  {
    label: "Development",
    icon: Code2,
    description: "Clean, tested code built under one consistent codebase.",
  },
  {
    label: "Testing",
    icon: Bug,
    description: "Automated and manual checks before anything ships.",
  },
  {
    label: "Deployment",
    icon: Rocket,
    description: "Shipped to production with monitoring in place.",
  },
  {
    label: "Continuous Improvement",
    icon: Repeat,
    description: "Ongoing refinement based on real usage and feedback.",
  },
];

export default function EngineeringApproach() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="text-center">
            <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
              Engineering Approach
            </div>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-zinc-900 md:text-3xl">
              How we engineer, not just how we deliver.
            </h2>
          </div>
        </Reveal>

        {/* Desktop (md+) — unchanged: a wrapped pill row with chevron separators. */}
        <Reveal delay={0.1}>
          <div className="mt-10 hidden flex-wrap items-center justify-center gap-2 md:flex">
            {stages.map((s, i) => (
              <div key={s.label} className="flex items-center gap-2">
                <div className="flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50/80 px-4 py-2.5">
                  <s.icon className="h-4 w-4 text-blue" strokeWidth={1.8} />
                  <span className="font-display text-sm font-medium text-zinc-900">{s.label}</span>
                </div>
                {i < stages.length - 1 && (
                  <ChevronRight className="h-4 w-4 shrink-0 text-zinc-300" strokeWidth={2} />
                )}
              </div>
            ))}
          </div>
        </Reveal>

        {/* Mobile (below md) — a vertical timeline instead of wrapped pills:
            one full-width step card per row, connected by a single
            continuous line running through the icon column. */}
        <div className="relative mt-10 md:hidden">
          <div className="absolute top-4.5 bottom-4.5 left-4.5 w-px bg-zinc-200" />
          <div className="flex flex-col gap-4">
            {stages.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <div className="flex gap-4">
                  <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-blue">
                    <s.icon className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <div className="flex-1 rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4">
                    <h3 className="font-display text-sm font-semibold text-zinc-900">{s.label}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600">{s.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
