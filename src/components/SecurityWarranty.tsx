import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";

const included = ["NDA", "Documentation", "Testing", "Deployment", "Monitoring", "Source Code"];

export default function SecurityWarranty() {
  return (
    <section className="bg-dark-band py-16 text-dark-band-ink md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
            Security &amp; Warranty
          </div>
          <h2 className="mt-3 max-w-lg font-display text-2xl font-bold tracking-tight text-dark-band-ink md:text-3xl">
            Every project includes.
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 md:grid-cols-6">
          {included.map((item, i) => (
            <Reveal key={item} delay={i * 0.05}>
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-blue">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <span className="font-display text-sm font-medium text-dark-band-ink">{item}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
