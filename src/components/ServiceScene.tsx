"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import CursorTarget from "@/components/CursorTarget";
import { fallbackTechIcon, techIcons } from "@/lib/techIcons";
import type { services } from "@/lib/site";

type Service = (typeof services)[number];

const DARK_THEME = {
  card: "bg-gradient-to-br from-[#0B1220] via-[#121A30] to-[#1C2540] border-white/10 text-[#F5F6F9]",
  kicker: "text-white/50",
  body: "text-white/70",
  number: "text-white/20",
  capChip: "border-white/15 bg-white/[0.08] text-white/90",
  chip: "border-white/10 bg-white/[0.06] text-white hover:bg-white/[0.12]",
  shadow: "shadow-[0_24px_60px_rgba(0,0,0,0.45)]",
  detailsBtn: "border-white/20 text-white hover:border-white hover:bg-white/10",
};
const LIGHT_THEME = {
  card: "bg-gradient-to-br from-[#FCFCFD] to-[#F1F2F6] border-black/5 text-ink",
  kicker: "text-ink-soft",
  body: "text-ink-soft",
  number: "text-ink/10",
  capChip: "border-black/10 bg-black/[0.04] text-ink",
  chip: "border-black/5 bg-black/[0.03] text-ink hover:bg-black/[0.06]",
  shadow: "shadow-[0_24px_60px_rgba(10,15,30,0.12)]",
  detailsBtn: "border-black/15 text-ink hover:border-black hover:bg-black/5",
};

const BASE_TOP = 96;
const STACK_PEEK = 28;
const WRAPPER_HEIGHT_VH = 100;

export default function ServiceScene({
  service,
  index,
  onOpenDetails,
}: {
  service: Service;
  index: number;
  onOpenDetails: (service: Service) => void;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const theme = index % 2 === 0 ? DARK_THEME : LIGHT_THEME;
  const stickyTop = BASE_TOP + index * STACK_PEEK;

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0.4, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0.4, 1], [1, 0.6]);

  return (
    <div ref={wrapperRef} className="relative" style={{ height: `${WRAPPER_HEIGHT_VH}vh` }}>
      <div className="sticky mx-auto w-full max-w-6xl px-4 md:px-6" style={{ top: stickyTop, zIndex: index + 1 }}>
        <CursorTarget variant="link">
          <motion.div style={{ scale, opacity }}>
            <div
              className={`group relative w-full overflow-hidden rounded-[24px] border p-8 transition-shadow duration-300 hover:shadow-[0_32px_80px_rgba(0,0,0,0.35)] md:p-14 ${theme.card} ${theme.shadow}`}
            >
              <div className="flex flex-col gap-10 transition-transform duration-300 ease-out group-hover:-translate-y-1 md:flex-row md:items-start md:justify-between md:gap-8">
                <div className="max-w-xl">
                  <div className={`font-mono text-[12px] uppercase tracking-widest ${theme.kicker}`}>
                    Service
                  </div>
                  <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
                    {service.title}
                  </h2>

                  <div className={`mt-3 font-mono text-[12px] uppercase tracking-wide ${theme.kicker}`}>
                    Perfect For{" "}
                    <span className={`text-sm normal-case ${theme.body}`}>
                      → {service.idealFor.join(" · ")}
                    </span>
                  </div>

                  <p className={`mt-5 max-w-lg text-sm leading-relaxed md:text-base ${theme.body}`}>
                    {service.description}
                  </p>

                  <div className="mt-6 flex flex-col gap-3">
                    {service.capabilities.map((group) => (
                      <div key={group.group} className="flex flex-wrap items-center gap-2">
                        <span
                          className={`font-mono text-[11px] uppercase tracking-widest ${theme.kicker}`}
                        >
                          {group.group}
                        </span>
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className={`rounded-md border px-2.5 py-1 text-sm font-medium ${theme.capChip}`}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>

                  {/* Opens ServiceModal with this service's mini case studies */}
                  <button
                    type="button"
                    onClick={() => onOpenDetails(service)}
                    className={`mt-7 inline-flex items-center gap-2 rounded-full border px-5 py-2.5 font-mono text-[13px] uppercase tracking-widest transition-colors duration-200 ${theme.detailsBtn}`}
                  >
                    See Real Business Problems →
                  </button>

                  <div className="mt-8 flex flex-wrap gap-2.5 border-t border-white/10 pt-6">
                    {service.stack.map((t) => {
                      const Icon = techIcons[t.name] ?? fallbackTechIcon;
                      return (
                        <span
                          key={t.name}
                          className={`inline-flex items-center gap-2 rounded-md border px-3 py-1 text-sm font-medium transition-colors duration-200 ${theme.chip}`}
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          {t.name}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <span
                  className={`shrink-0 font-display text-7xl font-black leading-none md:text-8xl ${theme.number}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            </div>
          </motion.div>
        </CursorTarget>
      </div>
    </div>
  );
}
