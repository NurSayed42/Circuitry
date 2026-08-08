"use client";

import { useRef, useState, type ComponentType, type MouseEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Bot, Cloud, Database, Globe, Network, Smartphone, Workflow } from "lucide-react";

type NodeDef = {
  id: string;
  label: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number; style?: React.CSSProperties }>;
  x: number;
  y: number;
  w: number;
  glow: string;
};

// Fixed coordinate space the diagram is laid out in — HTML nodes and SVG
// beam paths both derive their position from these same numbers, so they
// can never drift apart regardless of the rendered size.
const W = 400;
const H = 480;

const nodes: NodeDef[] = [
  { id: "web", label: "Web Apps", icon: Globe, x: 100, y: 38, w: 160, glow: "#2563EB" },
  { id: "mobile", label: "Mobile Apps", icon: Smartphone, x: 300, y: 38, w: 160, glow: "#2563EB" },
  { id: "gateway", label: "API Gateway", icon: Network, x: 200, y: 134, w: 180, glow: "#22D3EE" },
  { id: "business", label: "Business Services", icon: Workflow, x: 100, y: 234, w: 175, glow: "#2563EB" },
  { id: "ai", label: "AI Services", icon: Bot, x: 300, y: 234, w: 175, glow: "#3B82F6" },
  { id: "data", label: "Data Layer", icon: Database, x: 200, y: 334, w: 180, glow: "#6366F1" },
  { id: "cloud", label: "Cloud Infrastructure", icon: Cloud, x: 200, y: 434, w: 215, glow: "#2563EB" },
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

const connections: [string, string][] = [
  ["web", "gateway"],
  ["mobile", "gateway"],
  ["gateway", "business"],
  ["gateway", "ai"],
  ["business", "data"],
  ["ai", "data"],
  ["data", "cloud"],
];

const hud = [
  { color: "#22C55E", label: "Core Systems Live", pulse: false },
  { color: "#3B82F6", label: "Low-Latency Routing", pulse: true },
  { color: "#22D3EE", label: "Encrypted Data Flow", pulse: false },
];

export default function ArchitectureVisual() {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  // Base isometric tilt (rotateX 20 / rotateZ -10 / rotateY 5) with a small
  // interactive delta layered on top, driven by cursor position.
  const rotateX = useTransform(springY, [0, 1], [26, 14]);
  const rotateY = useTransform(springX, [0, 1], [1, 9]);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (reduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
    setHovered(null);
  }

  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="mb-2 text-center font-mono text-[10px] uppercase tracking-widest text-dark-band-ink-soft">
        System Architecture
      </div>

      <div className="mb-3 flex flex-wrap items-center justify-center gap-1.5">
        {hud.map((h) => (
          <span
            key={h.label}
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800/80 bg-zinc-950/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wide text-zinc-400 backdrop-blur-xl"
          >
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              {/* animate-ping is a plain CSS animation — the global
                  `prefers-reduced-motion` rule in globals.css neutralizes it
                  automatically, so it's always safe to render (no
                  server/client branching on `reduceMotion` here, which would
                  otherwise cause a hydration mismatch). */}
              {h.pulse && (
                <span
                  className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                  style={{ backgroundColor: h.color }}
                />
              )}
              <span
                className="relative inline-flex h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: h.color }}
              />
            </span>
            {h.label}
          </span>
        ))}
      </div>

      <div style={{ perspective: 1200 }}>
        <motion.div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={
            reduceMotion
              ? undefined
              : { rotateX, rotateY, rotateZ: -10, transformStyle: "preserve-3d" }
          }
          className="relative w-full"
        >
          <div className="relative aspect-400/480 w-full">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id="beamGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22D3EE" />
                  <stop offset="50%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#6366F1" />
                </linearGradient>
                <filter id="beamGlow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="4" />
                </filter>
              </defs>

              {connections.map(([fromId, toId], i) => {
                const from = byId[fromId];
                const to = byId[toId];
                const d = `M ${from.x} ${from.y + 22} L ${to.x} ${to.y - 22}`;
                return (
                  <g key={`${fromId}-${toId}`}>
                    <path
                      d={d}
                      stroke="url(#beamGradient)"
                      strokeWidth={6}
                      strokeOpacity={0.18}
                      fill="none"
                      filter="url(#beamGlow)"
                    />
                    <path d={d} stroke="url(#beamGradient)" strokeWidth={1.5} strokeOpacity={0.45} fill="none" />
                    {/* Always rendered — only the animate/transition values
                        branch on reduceMotion, never element presence, so
                        server and client markup always match. */}
                    <motion.path
                      d={d}
                      stroke="url(#beamGradient)"
                      strokeWidth={2.5}
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray="3 16"
                      initial={{ strokeDashoffset: 0 }}
                      animate={{ strokeDashoffset: reduceMotion ? 0 : -76 }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { duration: 1.8, repeat: Infinity, ease: "linear", delay: i * 0.12 }
                      }
                    />
                  </g>
                );
              })}
            </svg>

            {nodes.map((n) => {
              const isHovered = hovered === n.id;
              return (
                <div
                  key={n.id}
                  onMouseEnter={() => setHovered(n.id)}
                  onMouseLeave={() => setHovered(null)}
                  className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl border border-zinc-800/80 bg-zinc-950/70 px-3 py-2.5 shadow-2xl backdrop-blur-xl transition-[border-color,box-shadow] duration-300"
                  style={{
                    left: `${(n.x / W) * 100}%`,
                    top: `${(n.y / H) * 100}%`,
                    width: `${(n.w / W) * 100}%`,
                    borderColor: isHovered ? n.glow : undefined,
                    boxShadow: isHovered ? `0 0 25px ${n.glow}66` : undefined,
                  }}
                >
                  <span
                    className="pointer-events-none absolute inset-0 rounded-xl opacity-30 blur-xl"
                    style={{ backgroundColor: n.glow }}
                  />
                  <span
                    className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                    style={{ backgroundColor: `${n.glow}26`, color: n.glow }}
                  >
                    <n.icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </span>
                  <span className="relative truncate font-display text-[11px] font-semibold text-dark-band-ink sm:text-xs">
                    {n.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
