"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useCursor } from "@/components/CursorContext";

const DOT_SIZE = { default: 16, link: 26 } as const;
const LABEL_SIZE = { play: 52, view: 56 } as const;

export default function CustomCursor() {
  const { variant, label } = useCursor();
  const [enabled, setEnabled] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 320, damping: 30, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 30, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduceMotion) return;

    setEnabled(true);

    function handleMove(e: MouseEvent) {
      x.set(e.clientX);
      y.set(e.clientY);
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [x, y]);

  if (!enabled) return null;

  // "default"/"link" stay a small dot that mix-blends against whatever's
  // underneath, so it stays visible on both light and dark backgrounds
  // without us tracking colors per element. "play"/"view" are deliberate
  // action cursors carrying an icon/label, so they opt out of blending —
  // that text needs to stay legible, not invert against its own fill.
  const isLabeled = variant === "play" || variant === "view";
  const size = isLabeled ? LABEL_SIZE[variant] : DOT_SIZE[variant as "default" | "link"];

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] flex items-center justify-center rounded-full"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        mixBlendMode: isLabeled ? "normal" : "difference",
      }}
      animate={{
        width: size,
        height: size,
        backgroundColor: isLabeled ? (variant === "play" ? "#FFFFFF" : "#0B1220") : "#FFFFFF",
      }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
    >
      {variant === "play" && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#0B1220">
          <path d="M8 5v14l11-7z" />
        </svg>
      )}
      {variant === "view" && label && (
        <motion.span
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2, delay: 0.06 }}
          className="whitespace-nowrap px-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-white"
        >
          {label}
        </motion.span>
      )}
    </motion.div>
  );
}
