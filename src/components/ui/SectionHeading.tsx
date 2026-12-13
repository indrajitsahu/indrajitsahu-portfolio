"use client";

import { motion } from "framer-motion";

const line = {
  hidden: { y: "105%" },
  shown: { y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
};

/** Stacked two-line title: white on top, ghost gray underneath. */
export function SectionHeading({ lines, id }: { lines: [string, string]; id?: string }) {
  return (
    <motion.h2
      id={id}
      className="display text-[clamp(2.25rem,11cqw,5.5rem)] leading-[1.02] uppercase"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ staggerChildren: 0.09 }}
    >
      {lines.map((text, i) => (
        <span key={text} className="block overflow-hidden">
          <motion.span
            data-reveal
            variants={line}
            className={`block ${i === 0 ? "text-white" : "text-ghost"}`}
          >
            {text}{" "}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}
