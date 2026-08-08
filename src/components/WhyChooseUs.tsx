import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";

const defaultReasons = [
  "Business-first engineering",
  "Transparent collaboration",
  "Long-term maintainability",
  "Production-ready delivery",
  "Full source code ownership",
  "Direct communication",
];

type StandardsGroup = { title: string; items: string[] };

export default function WhyChooseUs({
  eyebrow = "Why SyntaxHubIT",
  heading = "Why companies work with us.",
  reasons = defaultReasons,
  standardsGroups,
  deliverables,
}: {
  eyebrow?: string;
  heading?: string;
  reasons?: string[];
  standardsGroups?: StandardsGroup[];
  deliverables?: string[];
}) {
  return (
    <section id="why-clients-choose-us" className="bg-dark-band py-16 text-dark-band-ink md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
            {eyebrow}
          </div>
          <h2 className="mt-3 max-w-lg font-display text-2xl font-bold tracking-tight text-dark-band-ink md:text-3xl">
            {heading}
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 md:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r} delay={i * 0.05}>
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-blue">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <span className="font-display text-sm font-medium text-dark-band-ink md:text-base">
                  {r}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        {standardsGroups && (
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 md:grid-cols-3">
            {standardsGroups.map((g, gi) => (
              <Reveal key={g.title} delay={gi * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-dark-band-ink-soft">
                    {g.title}
                  </div>
                  <div className="mt-3 flex flex-col gap-2">
                    {g.items.map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue/20 text-blue">
                          <Check className="h-3 w-3" strokeWidth={2.5} />
                        </span>
                        <span className="font-display text-sm text-dark-band-ink">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {deliverables && (
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-8">
              <span className="font-mono text-[12px] uppercase tracking-widest text-dark-band-ink-soft">
                Every Engagement Includes
              </span>
              {deliverables.map((d) => (
                <span
                  key={d}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-sm uppercase tracking-wide text-dark-band-ink-soft"
                >
                  {d}
                </span>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
