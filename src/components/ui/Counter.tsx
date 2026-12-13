"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

interface Props {
  value: number;
  decimals: number;
  prefix: string;
  suffix: string;
}

export function Counter({ value, decimals, prefix, suffix }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const format = (n: number) => `${prefix}${n.toFixed(decimals)}${suffix}`;

  useEffect(() => {
    const node = ref.current;
    if (!inView || reduced || !node) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        node.textContent = `${prefix}${n.toFixed(decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value, decimals, prefix, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      {format(value)}
    </span>
  );
}
