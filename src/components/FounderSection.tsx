import Reveal from "@/components/Reveal";

const focusAreas = ["Product Engineering", "Enterprise Software", "AI Systems", "Production Delivery"];

export default function FounderSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-6">
        <Reveal>
          <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
            Meet the Founder
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-6 flex flex-col gap-8 sm:flex-row sm:items-start">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-blue-soft font-display text-2xl font-bold text-blue">
              NS
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                Nur Sayed
              </h2>
              <div className="mt-1 font-mono text-[13px] uppercase tracking-wide text-ink-soft">
                Founder &amp; Product Engineer
              </div>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
                Nur Sayed founded Circuitry Labs after years of building and maintaining
                production software, and watching too many businesses get stuck with
                systems that were hard to extend, harder to hand off, and never quite
                built for what came after launch. That experience shaped how Circuitry
                Labs works today: fewer handoffs, more direct communication, and
                software that&apos;s built to be maintained, not just shipped. Every
                engagement is treated as a long-term engineering relationship rather
                than a one-off delivery — clean architecture, real documentation, and
                a team that&apos;s still around after the invoice is paid.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {focusAreas.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border border-line bg-paper-alt px-3 py-1 font-mono text-[12px] uppercase tracking-wide text-ink-soft"
                  >
                    {f}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t border-line pt-4">
                <div className="font-mono text-[11px] uppercase tracking-widest text-ink-soft/70">
                  Selected Recognition
                </div>
                <p className="mt-1 text-sm text-ink-soft">
                  Startup &amp; Scaleup Program — Accelerating Bangladesh (2025)
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
