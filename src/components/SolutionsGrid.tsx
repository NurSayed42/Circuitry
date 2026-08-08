import Link from "next/link";
import { Bot, Building2, Globe, Smartphone } from "lucide-react";
import { services } from "@/lib/site";
import Reveal from "@/components/Reveal";

const icons: Record<string, typeof Building2> = {
  enterprise: Building2,
  web: Globe,
  mobile: Smartphone,
  ai: Bot,
};

export default function SolutionsGrid() {
  return (
    <section className="bg-neutral-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="mx-auto max-w-xl text-center">
            <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
              Choose Your Solution
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
              Four ways we turn a business problem into shipped software.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((s, i) => {
            const Icon = icons[s.key];
            return (
              <Reveal key={s.key} delay={i * 0.08}>
                <div className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 md:p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-soft text-blue">
                    <Icon className="h-5.5 w-5.5" strokeWidth={1.7} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-zinc-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{s.description}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {s.idealFor.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-zinc-500"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`#${s.key}`}
                    className="mt-6 inline-flex w-fit items-center gap-1.5 font-mono text-[13px] uppercase tracking-wide text-blue hover:underline"
                  >
                    View Details →
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
