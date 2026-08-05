import { Cloud, Factory, GraduationCap, HeartPulse, Landmark, Truck } from "lucide-react";
import Reveal from "@/components/Reveal";

const industries = [
  { label: "Healthcare", icon: HeartPulse },
  { label: "Banking", icon: Landmark },
  { label: "Education", icon: GraduationCap },
  { label: "SaaS", icon: Cloud },
  { label: "Logistics", icon: Truck },
  { label: "Manufacturing", icon: Factory },
];

export default function IndustriesSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="text-center font-mono text-[12px] uppercase tracking-widest text-blue">
            Recent Work Across Industries
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {industries.map((ind, i) => (
            <Reveal key={ind.label} delay={i * 0.05}>
              <div className="flex flex-col items-center gap-2 rounded-xl border border-zinc-200 px-4 py-6 text-center">
                <ind.icon className="h-5 w-5 text-blue" strokeWidth={1.7} />
                <span className="font-display text-sm font-semibold text-zinc-900">{ind.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
