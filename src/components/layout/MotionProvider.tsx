"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Drops transform and layout animation for visitors who prefer reduced motion. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
