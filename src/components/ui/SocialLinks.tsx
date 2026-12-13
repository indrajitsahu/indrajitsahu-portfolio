"use client";

import { motion } from "framer-motion";
import type { Row } from "@/lib/content-schema";
import type { WithIcon } from "@/lib/portfolio-loader";
import { tactile } from "./Button";
import { Icon } from "./Icon";

export type Social = WithIcon<Row<"social_links">>;

/** Platforms with a cursor badge of their own. Others get the generic link badge. */
const badges = ["linkedin", "github", "x", "instagram", "email"];

const themes = {
  light: "text-orange bg-black/5 hover:bg-orange hover:text-white",
  dark: "text-white border border-line bg-raised tactile-dark hover:border-orange hover:text-orange",
};

export function SocialLinks({
  links,
  theme,
  className = "",
}: {
  links: Social[];
  theme: keyof typeof themes;
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {links.map(({ id, platform, label, url, icon }) => (
        <li key={id}>
          <motion.a
            {...tactile}
            href={url}
            aria-label={label}
            data-cursor-type={badges.includes(platform) ? platform : "external"}
            data-cursor-color="orange"
            className={`grid size-11 place-items-center rounded-xl transition-colors ${themes[theme]}`}
            {...(/^https?:/.test(url) && { target: "_blank", rel: "noreferrer" })}
          >
            {icon && <Icon node={icon} className="size-5" />}
          </motion.a>
        </li>
      ))}
    </ul>
  );
}
