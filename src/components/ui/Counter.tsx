"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { usePreloaderDone } from "@/components/PreloaderProvider";

/** Counts up to the number inside texts such as "70%", "4.2+" or "$3,000". Other text just shows. */
export function Counter({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const ready = usePreloaderDone();

  useEffect(() => {
    const node = ref.current;
    const match = text.match(/^(\D*)(\d[\d,]*(?:\.(\d+))?)(.*)$/);
    if (!ready || !inView || reduced || !node || !match) return;
    const [, prefix, number, fraction = "", suffix] = match;
    const format = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: fraction.length,
      maximumFractionDigits: fraction.length,
      useGrouping: number.includes(","),
    });
    const controls = animate(0, Number(number.replaceAll(",", "")), {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        node.textContent = `${prefix}${format.format(n)}${suffix}`;
      },
      onComplete: () => {
        node.textContent = text;
      },
    });
    return () => controls.stop();
  }, [ready, inView, reduced, text]);

  return (
    <span ref={ref} className="tabular-nums">
      {text}
    </span>
  );
}
