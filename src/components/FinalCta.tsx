import Link from "next/link";
import { site } from "@/lib/site";
import Reveal from "@/components/Reveal";

export default function FinalCta() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <div className="rounded-3xl border border-[#2563EB]/30 bg-[#2563EB]/10 p-10 text-center md:p-14">
            <div className="font-mono text-[12px] uppercase tracking-widest text-[#2563EB]">
              Need a Product Engineering Partner?
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
              Let&apos;s Discuss Your Project
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-zinc-600">
              Book a 30-minute discovery session. We&apos;ll go through your project
              scope and lay out a clear plan to build it.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/start-a-project"
                className="btn-primary inline-flex items-center gap-2 px-7 py-3 font-mono text-[14px] uppercase tracking-wide transition-transform duration-300 hover:scale-105"
              >
                Book a Discovery Session
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="font-mono text-[14px] uppercase tracking-wide text-zinc-700 underline-offset-4 transition-transform duration-300 hover:scale-105 hover:text-zinc-900 hover:underline"
              >
                Email Us Directly
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
