"use client";

import type { ReactNode } from "react";
import { useCursor, type CursorVariant } from "@/components/CursorContext";

export default function CursorTarget({
  variant,
  label,
  children,
  className,
}: {
  variant: CursorVariant;
  label?: string;
  children: ReactNode;
  className?: string;
}) {
  const { setCursor } = useCursor();

  return (
    <div
      className={className}
      onMouseEnter={() => setCursor(variant, label)}
      onMouseLeave={() => setCursor("default")}
    >
      {children}
    </div>
  );
}
