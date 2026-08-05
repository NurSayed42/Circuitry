import Reveal from "@/components/Reveal";

export default function FounderNote() {
  return (
    <section className="bg-dark-band py-16 text-dark-band-ink md:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
            A Note From the Founder
          </div>

          <div className="mt-5 flex flex-col gap-4 text-base leading-relaxed text-dark-band-ink-soft md:text-lg">
            <p>
              When I started Circuitry Labs, the goal wasn&apos;t to become another
              software vendor.
            </p>
            <p>
              The goal was to build software that businesses could confidently rely on
              for years — not just until the first launch.
            </p>
            <p>
              Every project we take on is approached as a long-term engineering
              partnership, with a focus on maintainability, transparency, and solving
              real operational problems.
            </p>
            <p>
              If you&apos;re looking for engineers who care as much about the
              long-term success of your product as the initial release, we&apos;d love
              to talk.
            </p>
          </div>

          <div className="mt-6 font-display text-sm font-semibold text-dark-band-ink">
            — Nur Sayed
            <span className="ml-2 font-mono text-xs font-normal uppercase tracking-wide text-dark-band-ink-soft">
              Founder, Circuitry Labs
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
