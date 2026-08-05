import { FileCheck2, Handshake, Users, Wrench } from "lucide-react";
import Reveal from "@/components/Reveal";

const model = [
  {
    title: "Fixed Scope",
    description: "Every project starts with a fixed scope and milestone plan — no open-ended hourly billing.",
    icon: FileCheck2,
  },
  {
    title: "Dedicated Team",
    description: "A consistent team of engineers stays on your project from discovery to launch.",
    icon: Users,
  },
  {
    title: "Engineering Partner",
    description: "We work as an extension of your team — direct access, no account managers in between.",
    icon: Handshake,
  },
  {
    title: "Maintenance",
    description: "Optional ongoing plans keep the system running and updated after launch.",
    icon: Wrench,
  },
];

export default function DeliveryModel() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-xl">
            <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
              How We Work
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
              A delivery model built for accountability.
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
