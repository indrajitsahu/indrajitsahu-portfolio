"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { usePreloaderDone } from "@/components/PreloaderProvider";

interface Props {
  children: ReactNode;
  className?: string;
  /** Seconds. Use multiples of about 0.08 to stagger siblings. */
  delay?: number;
  /** Animate on load instead of on scroll, for above-the-fold content. */
  onLoad?: boolean;
}

export function Reveal({ children, className, delay = 0, onLoad }: Props) {
  const hidden = { opacity: 0, y: 24 };
  const target = usePreloaderDone() ? { opacity: 1, y: 0 } : hidden;
  return (
    <motion.div
      data-reveal
      className={className}
      initial={hidden}
      {...(onLoad
        ? { animate: target }
        : { whileInView: target, viewport: { once: true, amount: 0.2 } })}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
