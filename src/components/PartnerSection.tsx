import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function PartnerSection({
  eyebrow = "Partner With Circuitry Labs",
  heading = "Need a reliable engineering partner?",
  description = "We work with agencies and software companies as an extension of their engineering team, through white-label and subcontracting partnerships.",
  ctaLabel = "Talk About Partnering",
  ctaHref = "/contact",
}: {
  eyebrow?: string;
  heading?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="bg-dark-band py-16 text-dark-band-ink md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <div className="font-mono text-[12px] uppercase tracking-widest text-blue">{eyebrow}</div>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-dark-band-ink md:text-3xl">
                {heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-dark-band-ink-soft md:text-base">
                {description}
              </p>
            </div>

            <Link
              href={ctaHref}
              className="btn-primary shrink-0 px-7 py-3 font-mono text-[14px] uppercase tracking-wide transition hover:opacity-90"
            >
              {ctaLabel}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
