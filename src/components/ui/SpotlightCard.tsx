"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";
import type { Accent } from "@/data/portfolio";
import { accentVar } from "@/lib/accent";

export function SpotlightCard({
  children,
  accent = "orange",
  className = "",
}: {
  children: ReactNode;
  accent?: Accent;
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
      className={`spotlight rounded-2xl border border-line bg-surface ${className}`}
    >
      {children}
    </div>
  );
}
