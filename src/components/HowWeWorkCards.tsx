import { ClipboardCheck, LayoutList, LifeBuoy, Users } from "lucide-react";
import Reveal from "@/components/Reveal";

const steps = [
  {
    title: "Transparent Planning",
    description: "Scope, milestones, and cost are agreed upfront — no surprises mid-project.",
    icon: ClipboardCheck,
  },
  {
    title: "Direct Engineer Access",
    description: "You work directly with the engineer building your system, every step of the way.",
    icon: Users,
  },
  {
    title: "Incremental Delivery",
    description: "Working software delivered in stages, reviewed and adjusted as we go.",
    icon: LayoutList,
  },
  {
    title: "Support After Launch",
    description: "A warranty window and optional ongoing maintenance keep the system running after we ship.",
    icon: LifeBuoy,
  },
];

export default function HowWeWorkCards() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-xl">
            <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
              How We Work
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-zinc-200 bg-zinc-50/80 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-soft text-blue">
                  <s.icon className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-zinc-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
