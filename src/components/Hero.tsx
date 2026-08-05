"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { motion, useReducedMotion, type Transition } from "framer-motion";
import BusinessFlowVisual from "@/components/BusinessFlowVisual";

const EASE: Transition["ease"] = [0.16, 1, 0.3, 1];

// Entrance timing — headline, then sub-headline, then CTAs, then the
// visual, then the trust bar settles in last.
const DELAY_BADGE = 0;
const DELAY_HEADLINE = 0.1;
const DELAY_SUBHEAD = 0.25;
const DELAY_CTA = 0.4;
const DELAY_VISUAL = 0.5;
const DELAY_METRICS = 0.65;

const metrics = [
  {
    header: "Direct Engineer Collaboration",
    subtext: "Talk straight to the people building your system — no account managers in between",
  },
  {
    header: "Enterprise Engineering Practices",
    subtext: "Clean architecture, code reviews, and CI/CD-ready workflows on every project",
  },
  {
    header: "Documentation Included",
    subtext: "Every handoff comes with docs your team can actually use",
  },
  {
    header: "Long-Term Maintenance Available",
    subtext: "We stay on after launch with ongoing support and maintenance plans",
  },
];

const trustBar = [
  "Direct Engineer Access",
  "Full Source Code Ownership",
  "Fixed Scope & Milestones",
  "30–90 Day Warranty",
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
    <section className="relative flex items-center overflow-hidden bg-dark-band py-10 md:h-[calc(100svh-var(--header-h))] md:py-0">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(600px circle at 85% 10%, rgba(37,99,235,0.18), transparent 60%), radial-gradient(500px circle at 10% 90%, rgba(37,99,235,0.10), transparent 60%)",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-5 px-6 py-6">
        <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-center">
          <div>
            <motion.div
              {...rise(DELAY_BADGE)}
              className="card-dark inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[12px] uppercase tracking-widest text-dark-band-ink-soft"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue" />
              Available for new builds
            </motion.div>

            <motion.h1
              {...rise(DELAY_HEADLINE)}
              className="mt-3 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-dark-band-ink md:text-4xl lg:text-5xl"
            >
              Custom Software That Solves Real Business Problems.
            </motion.h1>

            <motion.p
              {...rise(DELAY_SUBHEAD)}
              className="mt-3 max-w-md text-sm text-dark-band-ink-soft md:text-base"
            >
              From internal business systems to customer-facing platforms, we help
              companies replace manual work with reliable software.
            </motion.p>

            <motion.div {...rise(DELAY_CTA)} className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/start-a-project"
                className="btn-primary px-6 py-3 font-mono text-[14px] uppercase tracking-wide"
              >
                Discuss Your Project
              </Link>
              <Link
                href="/work"
                className="btn-outline-dark px-6 py-3 font-mono text-[14px] uppercase tracking-wide"
              >
                View Our Work
              </Link>
            </motion.div>

            <motion.div
              {...rise(DELAY_CTA)}
              className="mt-5 flex flex-wrap gap-x-5 gap-y-2"
            >
              {trustBar.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 font-mono text-sm uppercase tracking-wide text-dark-band-ink-soft"
                >
                  <Check className="h-3.5 w-3.5 text-blue" strokeWidth={2.5} />
                  {t}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div {...rise(DELAY_VISUAL)}>
            <BusinessFlowVisual />
          </motion.div>
        </div>

        <motion.div
          {...rise(DELAY_METRICS)}
          className="grid grid-cols-1 gap-x-6 gap-y-5 border-t border-white/10 pt-5 sm:grid-cols-2 md:grid-cols-4"
        >
          {metrics.map((m) => (
            <Stat key={m.header} {...m} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ header, subtext }: { header: string; subtext: string }) {
  return (
    <div>
      <div className="font-display text-lg font-semibold text-white">{header}</div>
      <div className="mt-1 text-sm text-zinc-400">{subtext}</div>
    </div>
  );
}
