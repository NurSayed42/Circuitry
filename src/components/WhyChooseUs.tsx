import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";

const defaultReasons = [
  "You'll always work directly with engineers",
  "Direct communication",
  "Clean architecture",
  "Documentation included",
  "Source code ownership",
  "Long-term partnership",
];

export default function WhyChooseUs({
  eyebrow = "Why Circuitry Labs",
  heading = "Why companies work with us.",
  reasons = defaultReasons,
}: {
  eyebrow?: string;
  heading?: string;
  reasons?: string[];
}) {
  return (
    <section className="bg-dark-band py-16 text-dark-band-ink md:py-20">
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
      </div>
    </section>
  );
}
