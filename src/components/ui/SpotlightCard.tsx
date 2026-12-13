"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { accentVar } from "@/lib/accent";
import type { ColorPreset } from "@/lib/content-schema";

export function SpotlightCard({
  children,
  accent = "orange",
  surface = "border-line bg-surface",
  className = "",
}: {
  children: ReactNode;
  accent?: ColorPreset;
  /** Border and background classes. */
  surface?: string;
  className?: string;
}) {
  function track(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
  }

  return (
    <div
      onPointerMove={track}
      style={{ "--glow": accentVar[accent] } as CSSProperties}
      className={`spotlight rounded-2xl border ${surface} ${className}`}
    >
      {children}
    </div>
  );
}
