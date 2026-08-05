import { Building2, Handshake, Rocket } from "lucide-react";
import Reveal from "@/components/Reveal";

const audiences = [
  {
    title: "Startups",
    description: "Ship an MVP fast, on a stack that won't need a rebuild once you get traction.",
    icon: Rocket,
  },
  {
    title: "Growing Businesses",
    description: "Replace spreadsheets and outgrown tools with systems built around how you actually work.",
    icon: Building2,
  },
  {
    title: "Software Companies & Agencies",
    description: "Extra engineering capacity for your team, on a white-label or subcontracting basis.",
    icon: Handshake,
  },
];

export default function WhoWeHelp() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="text-center font-mono text-[12px] uppercase tracking-widest text-blue">
            Who We Help
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {audiences.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-zinc-200 p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-soft text-blue">
                  <a.icon className="h-5.5 w-5.5" strokeWidth={1.7} />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-zinc-900">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{a.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
