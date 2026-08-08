"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Transition } from "framer-motion";
import ArchitectureVisual from "@/components/ArchitectureVisual";

const EASE: Transition["ease"] = [0.16, 1, 0.3, 1];

// Entrance timing — badge, then headline, then sub-headline, then CTAs and
// trust strip together, then the visual settles in last.
const DELAY_BADGE = 0;
const DELAY_HEADLINE = 0.1;
const DELAY_SUBHEAD = 0.25;
const DELAY_CTA = 0.4;
const DELAY_VISUAL = 0.5;

const trustStrip = [
  "Source Code Ownership",
  "Direct Engineer Access",
  "Fixed Scope & Milestones",
  "Post-Launch Support",
];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EASE },
        };

  return (
    <section className="relative flex items-center overflow-hidden bg-dark-band py-14 md:h-[calc(100svh-var(--header-h))] md:py-0">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(600px circle at 85% 10%, rgba(37,99,235,0.18), transparent 60%), radial-gradient(500px circle at 10% 90%, rgba(37,99,235,0.10), transparent 60%)",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-8 px-6 py-6 md:grid-cols-[1.1fr_1fr] md:items-center">
        <div>
          <motion.div
            {...rise(DELAY_BADGE)}
            className="card-dark inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[12px] uppercase tracking-widest text-dark-band-ink-soft"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-blue" />
            Enterprise Software Engineering &amp; AI Solutions
          </motion.div>

          <motion.h1
            {...rise(DELAY_HEADLINE)}
            className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-dark-band-ink md:text-4xl lg:text-5xl"
          >
            Enterprise Software &amp; AI Solutions Built Around Your Business.
          </motion.h1>

          <motion.p
            {...rise(DELAY_SUBHEAD)}
            className="mt-4 max-w-md text-sm text-dark-band-ink-soft md:text-base"
          >
            We design and build custom software, secure web platforms, mobile
            applications, and AI-powered solutions tailored to your business
            goals—not off-the-shelf products.
          </motion.p>

          <motion.div {...rise(DELAY_CTA)} className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/start-a-project"
              className="btn-primary px-6 py-3 font-mono text-[14px] uppercase tracking-wide"
            >
              Start Your Project
            </Link>
            <Link
              href="/work"
              className="btn-outline-dark px-6 py-3 font-mono text-[14px] uppercase tracking-wide"
            >
              Explore Our Work
            </Link>
          </motion.div>

          <motion.div {...rise(DELAY_CTA)} className="mt-5 flex flex-wrap gap-2">
            {trustStrip.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wide text-dark-band-ink-soft"
              >
                {t}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div {...rise(DELAY_VISUAL)}>
          <ArchitectureVisual />
        </motion.div>
      </div>
    </section>
  );
}
