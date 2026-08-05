import type { ComponentType } from "react";
import { Code2, FileText, GraduationCap, Rocket, ShieldCheck, Wrench } from "lucide-react";
import Reveal from "@/components/Reveal";

type Item = { title: string; icon: ComponentType<{ className?: string; strokeWidth?: number }> };

const defaultItems: Item[] = [
  { title: "Complete Source Code", icon: Code2 },
  { title: "Technical Documentation", icon: FileText },
  { title: "Deployment Guide", icon: Rocket },
  { title: "Knowledge Transfer Session", icon: GraduationCap },
  { title: "30–90 Day Warranty", icon: ShieldCheck },
  { title: "Maintenance Options", icon: Wrench },
];

export default function WhatYouReceive({
  eyebrow = "What You'll Receive",
  heading = "Every engagement ends with more than a link.",
  items = defaultItems,
}: {
  eyebrow?: string;
  heading?: string;
  items?: Item[];
}) {
  return (
    <section className="bg-neutral-50 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-xl">
            <div className="font-mono text-[12px] uppercase tracking-widest text-blue">{eyebrow}</div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
              {heading}
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-6">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.05}>
              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-soft text-blue">
                  <it.icon className="h-6 w-6" strokeWidth={1.7} />
                </div>
                <h3 className="font-display text-sm font-semibold text-zinc-900">{it.title}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
