"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import type { services } from "@/lib/site";

type Service = (typeof services)[number];

export default function ServiceModal({
  service,
  onClose,
}: {
  service: Service | null;
  onClose: () => void;
}) {
  // Esc closes the modal, and body scroll is locked while it's open so
  // the page (and Lenis) don't keep scrolling underneath it.
  useEffect(() => {
    if (!service) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="card max-h-[85vh] w-full max-w-xl overflow-y-auto p-8 md:p-10"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "tween", duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
                Real business problems
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="font-mono text-sm uppercase tracking-widest text-ink-soft hover:text-ink"
              >
                Close ✕
              </button>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">
              {service.title}
            </h3>

            <div className="mt-8 grid gap-8">
              {service.cases.map((c, i) => (
                <div key={i} className="border-t border-line pt-6 first:border-t-0 first:pt-0">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-ink-soft/70">
                    Problem
                  </div>
                  <p className="mt-1 text-sm font-semibold text-ink">{c.problem}</p>

                  <div className="mt-3 font-mono text-[11px] uppercase tracking-widest text-ink-soft/70">
                    How we solve it
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{c.solution}</p>

                  <div className="mt-3 font-mono text-[11px] uppercase tracking-widest text-amber">
                    Business outcome
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ink">{c.outcome}</p>

                  <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-line/60 pt-3">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-ink-soft/70">
                        Typical delivery range
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-ink">{c.timeline}</div>
                    </div>
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-widest text-ink-soft/70">
                        Common use cases
                      </div>
                      <div className="mt-0.5 text-sm font-semibold text-ink">{c.bestFor}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="/start-a-project"
              className="btn-primary mt-8 inline-block px-6 py-3 font-mono text-[13px] uppercase tracking-wide"
            >
              Discuss a Similar Project
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
