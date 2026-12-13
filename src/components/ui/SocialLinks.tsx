"use client";

import { motion } from "framer-motion";
import { socials } from "@/data/portfolio";
import { BrandIcon } from "./BrandIcons";
import { tactile } from "./Button";

const themes = {
  light: "text-orange bg-black/5 hover:bg-orange hover:text-white",
  dark: "text-white border border-line bg-raised tactile-dark hover:border-orange hover:text-orange",
};

export function SocialLinks({ theme, className = "" }: { theme: keyof typeof themes; className?: string }) {
  return (
    <ul className={`flex gap-2 ${className}`}>
      {socials.map(({ kind, label, href }) => (
        <li key={kind}>
          <motion.a
            {...tactile}
            href={href}
            aria-label={label}
            data-cursor-type={kind}
            data-cursor-color="orange"
            className={`grid size-11 place-items-center rounded-xl transition-colors ${themes[theme]}`}
            {...(kind !== "email" && { target: "_blank", rel: "noreferrer" })}
          >
            <BrandIcon kind={kind} className="size-5" />
          </motion.a>
        </li>
      ))}
    </ul>
  );
}
