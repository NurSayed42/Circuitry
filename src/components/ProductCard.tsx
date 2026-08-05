"use client";

import type { ReactNode } from "react";
import TiltCard from "@/components/TiltCard";
import CursorTarget from "@/components/CursorTarget";

export type Product = {
  name: string;
  category: string;
  description: string;
  accent: string;
  icon: ReactNode;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div>
      <CursorTarget variant="view" label="View Project">
        <TiltCard range={10} className="group block">
          <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden rounded-3xl border border-line bg-paper p-7 transition-[transform,box-shadow] duration-500 ease-out group-hover:-translate-y-1.5 group-hover:shadow-[0_35px_70px_-15px_rgba(10,15,30,0.28)]">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-500 ease-out group-hover:opacity-25"
              style={{ background: product.accent }}
            />

            <div className="relative">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 ease-out group-hover:scale-110"
                style={{ backgroundColor: `${product.accent}1A`, color: product.accent }}
              >
                {product.icon}
              </div>
              <span className="mt-6 block font-mono text-[12px] uppercase tracking-widest text-ink-soft">
                {product.category}
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold text-ink">{product.name}</h3>
            </div>

            <div className="relative flex items-center justify-between">
              <span
                className="translate-y-1 font-mono text-[12px] font-semibold uppercase tracking-wide opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100"
                style={{ color: product.accent }}
              >
                View Project
              </span>
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink transition-all duration-500 ease-out group-hover:border-transparent group-hover:bg-[var(--accent)] group-hover:text-white"
                style={{ ["--accent" as string]: product.accent }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-500 ease-out group-hover:rotate-45"
                >
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </div>
          </div>
        </TiltCard>
      </CursorTarget>

      <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">{product.description}</p>
    </div>
  );
}
