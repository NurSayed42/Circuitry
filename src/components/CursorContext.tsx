"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type CursorVariant = "default" | "link" | "play" | "view";

const CursorContext = createContext<{
  variant: CursorVariant;
  label: string | null;
  setCursor: (v: CursorVariant, label?: string) => void;
} | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState<string | null>(null);

  function setCursor(v: CursorVariant, l?: string) {
    setVariant(v);
    setLabel(l ?? null);
  }

  return (
    <CursorContext.Provider value={{ variant, label, setCursor }}>
      {children}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  const ctx = useContext(CursorContext);
  if (!ctx) throw new Error("useCursor must be used within a CursorProvider");
  return ctx;
}
