"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Scenario = {
  problem: string;
  solution: string;
  outcome: string;
  timeline: string;
};

export default function ScenarioAccordion({ scenarios }: { scenarios: readonly Scenario[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="font-display text-sm font-semibold text-zinc-900">
          View Typical Business Scenarios
        </span>
        <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
          <span className="absolute h-0.5 w-3.5 rounded-full bg-zinc-900" />
          <span
            className={`absolute h-3.5 w-0.5 rounded-full bg-zinc-900 transition-transform duration-300 ease-out ${
              open ? "scale-y-0" : "scale-y-100"
            }`}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 border-t border-zinc-200 px-5 py-6 sm:grid-cols-2">
              {scenarios.map((sc, i) => (
                <div key={i} className={i > 0 ? "border-t border-zinc-100 pt-6 sm:border-t-0 sm:pt-0" : ""}>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Problem</div>
                  <p className="mt-1 text-sm font-semibold text-zinc-900">{sc.problem}</p>

                  <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-blue">Solution</div>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600">{sc.solution}</p>

                  <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-amber">
                    Business Outcome
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-900">{sc.outcome}</p>

                  <div className="mt-3 border-t border-zinc-100 pt-3">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                      Typical Delivery Range
                    </div>
                    <div className="mt-0.5 text-sm font-semibold text-zinc-900">{sc.timeline}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
