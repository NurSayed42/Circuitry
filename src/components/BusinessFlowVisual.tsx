"use client";

import { ArrowDown, Building2, Code2, TrendingUp, Workflow } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const steps = [
  { label: "Business", icon: Building2 },
  { label: "Software", icon: Code2 },
  { label: "Automation", icon: Workflow },
  { label: "Growth", icon: TrendingUp },
];

// Replaces the old network-diagram hero visual — a buyer scanning the hero
// doesn't care about "modules" and "pipelines"; a plain funnel of what we
// turn their business into reads faster and needs no legend.
export default function BusinessFlowVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="mx-auto flex w-full max-w-xs flex-col items-center gap-1.5">
      {steps.map((s, i) => (
        <div key={s.label} className="flex w-full flex-col items-center">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 * i, ease: "easeOut" }}
            className={`flex w-full items-center gap-3 rounded-2xl border p-4 backdrop-blur-md ${
              i === steps.length - 1
                ? "border-[#2563EB]/50 bg-[#2563EB]/10"
                : "border-white/10 bg-white/[0.04]"
            }`}
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                i === steps.length - 1 ? "bg-[#2563EB]/20 text-[#2563EB]" : "bg-white/10 text-blue"
              }`}
            >
              <s.icon className="h-4.5 w-4.5" strokeWidth={1.8} />
            </span>
            <span className="font-display text-sm font-semibold text-dark-band-ink md:text-base">
              {s.label}
            </span>
          </motion.div>

          {i < steps.length - 1 && (
            <ArrowDown className="my-1 h-4 w-4 text-white/25" strokeWidth={2} />
          )}
        </div>
      ))}
    </div>
  );
}
