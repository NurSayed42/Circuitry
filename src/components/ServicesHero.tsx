import Link from "next/link";
import Reveal from "@/components/Reveal";

const trustStrip = [
  "Source Code Ownership",
  "Direct Engineer Access",
  "Fixed Scope Projects",
  "Post-Launch Support",
];

export default function ServicesHero() {
  return (
    <section className="mx-auto max-w-4xl px-6 pt-20 pb-14 text-center">
      <Reveal>
        <div className="font-mono text-[12px] uppercase tracking-widest text-blue">Services</div>
        <h1 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-bold leading-tight tracking-tight text-ink md:text-5xl">
          Custom Software &amp; AI Solutions Built Around Your Business.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-soft">
          We design and build secure web platforms, enterprise software, mobile
          applications, and AI-powered solutions tailored to your business — not
          off-the-shelf products.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/start-a-project"
            className="btn-primary px-6 py-3 font-mono text-[14px] uppercase tracking-wide"
          >
            Start Your Project
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-line px-6 py-3 font-mono text-[14px] uppercase tracking-wide text-ink transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-blue hover:text-blue"
          >
            Book Discovery Call
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {trustStrip.map((t) => (
            <span
              key={t}
              className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-zinc-600"
            >
              {t}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
