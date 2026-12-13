"use client";

import { motion } from "framer-motion";
import { socials } from "@/data/portfolio";
import { BrandIcon } from "./BrandIcons";
import { tactile } from "./Button";

const themes = {
  light: {
    base: "text-orange",
    live: "bg-black/5 hover:bg-orange hover:text-ink",
    off: "bg-black/5 opacity-40",
  },
  dark: {
    base: "text-white border border-line",
    live: "bg-raised tactile-dark hover:border-orange hover:text-orange",
    off: "bg-raised opacity-35",
  },
};

export function SocialLinks({ theme, className = "" }: { theme: keyof typeof themes; className?: string }) {
  const style = themes[theme];
  const shape = `grid size-11 place-items-center rounded-xl transition-colors ${style.base}`;
  return (
    <ul className={`flex gap-2 ${className}`}>
      {socials.map(({ kind, label, href, placeholder }) => (
        <li key={kind}>
          {placeholder ? (
            <span
              role="img"
              aria-label={`${label}, link coming soon`}
              title={`${label}: link coming soon`}
              className={`${shape} ${style.off}`}
            >
              <BrandIcon kind={kind} className="size-5" />
            </span>
          ) : (
            <motion.a
              {...tactile}
              href={href}
              aria-label={label}
              title={label}
              className={`${shape} ${style.live}`}
              {...(kind !== "email" && { target: "_blank", rel: "noreferrer" })}
            >
              <BrandIcon kind={kind} className="size-5" />
            </motion.a>
          )}
        </li>
      ))}
    </ul>
  );
}
