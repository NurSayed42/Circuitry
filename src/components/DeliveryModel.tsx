import { FileCheck2, Repeat, Users, Wrench } from "lucide-react";
import Reveal from "@/components/Reveal";

const model = [
  {
    title: "Fixed Scope Projects",
    description: "A defined scope and milestone plan agreed upfront — no open-ended hourly billing.",
    icon: FileCheck2,
  },
  {
    title: "Dedicated Engineering Team",
    description: "A consistent team of engineers stays on your project from discovery to launch.",
    icon: Users,
  },
  {
    title: "Team Extension",
    description: "We work as an extension of your in-house team — direct access, no account managers.",
    icon: Repeat,
  },
  {
    title: "Maintenance & Support",
    description: "Ongoing plans that keep the system running, updated, and supported after launch.",
    icon: Wrench,
  },
];

export default function DeliveryModel() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-xl text-center mx-auto">
            <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
              Delivery Models
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
              Flexible Engagement Models
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
          {model.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-zinc-200 bg-zinc-50/80 p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-soft text-blue">
                  <m.icon className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-zinc-900">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{m.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
