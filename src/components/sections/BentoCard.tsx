"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { Arrow } from "@/components/ui/Arrow";
import { Icon } from "@/components/ui/Icon";
import { accentFill, accentText, accentVar } from "@/lib/accent";
import type { Row } from "@/lib/content-schema";
import type { WithIcon } from "@/lib/portfolio-loader";

export type BentoCardData = WithIcon<Row<"bento_cards">>;

const textures: Record<string, string[]> = {
  orange: [
    "M-10 130C60 120 140 130 165 70S230 8 420 14",
    "M-10 226C80 200 160 190 190 140S300 92 420 108",
  ],
  green: [
    "M-10 130L78 4L112 106L208 2L236 104L296 44L318 190L420 60",
    "M30 180L80 250L186 140L204 250L268 190L274 260",
  ],
  purple: [
    "M300 20a40 40 0 1 0 .1 0M300 60L180 120L60 60M180 120V250M180 120L330 190",
    "M180 96a24 24 0 1 0 .1 0M60 44a16 16 0 1 0 .1 0M330 174a16 16 0 1 0 .1 0",
  ],
  red: [
    "M230-10V70H130V150H30V250",
    "M330-10V120H230V200H150V250M420 60H330M420 180H230",
  ],
};

function Texture({ color }: { color: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      className="absolute inset-0 size-full opacity-[0.13] transition-transform duration-700 ease-out-expo group-hover/arrow:scale-110"
    >
      {(textures[color] ?? textures.purple).map((d) => (
        <motion.path
          key={d}
          d={d}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

const shells = {
  solid: "flex min-h-48 flex-col justify-between rounded-2xl p-3.5 sm:min-h-60 sm:p-5",
  glass:
    "flex min-h-48 flex-col justify-between rounded-2xl border border-line bg-raised bg-[radial-gradient(120%_90%_at_100%_0%,color-mix(in_srgb,var(--glow)_34%,transparent),transparent_70%)] p-3.5 sm:min-h-60 sm:p-5",
  split: "grid min-h-48 grid-rows-[4rem_1fr] rounded-2xl border border-line bg-surface sm:min-h-60 sm:grid-cols-[2fr_3fr] sm:grid-rows-1",
  minimal:
    "flex flex-col items-start gap-3 rounded-2xl border border-line bg-surface p-3.5 sm:flex-row sm:items-center sm:gap-4 sm:rounded-[2rem] sm:p-5 transition-colors hover:border-(--glow)",
};

export function BentoCard({ card }: { card: BentoCardData }) {
  const { title, subtitle, link_url, design_preset, color_preset, icon } = card;
  const shell = `group/arrow relative h-full overflow-hidden ${shells[design_preset]} ${
    design_preset === "solid" ? accentFill[color_preset] : ""
  }`;
  const heading = (
    <h3 className="display max-w-[19rem] text-base sm:pr-4 sm:text-[1.45rem] leading-[1.12] font-bold tracking-[-0.03em]">
      {title}
    </h3>
  );
  const arrow = link_url && <Arrow className="size-8 rounded-lg border-[1.5px] sm:size-9 border-current" />;
  const footer = (
    <div className="mt-3 flex items-end justify-between gap-2 sm:mt-4 sm:items-center sm:gap-3">
      <p className="min-w-0 font-mono text-[11px] leading-snug font-medium sm:text-xs">{subtitle}</p>
      {arrow}
    </div>
  );

  let content;
  if (design_preset === "minimal") {
    content = (
      <>
        {icon && (
          <span className={`grid size-12 shrink-0 place-items-center rounded-full ${accentFill[color_preset]}`}>
            <Icon node={icon} className="size-5" />
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="display text-base leading-tight sm:text-lg font-bold tracking-[-0.03em]">{title}</h3>
          <p className="mt-1 font-mono text-xs text-muted">{subtitle}</p>
        </div>
        {link_url && <Arrow className={`size-6 ${accentText[color_preset]}`} />}
      </>
    );
  } else if (design_preset === "split") {
    content = (
      <>
        <div className={`relative grid place-items-center overflow-hidden ${accentFill[color_preset]}`}>
          <Texture color={color_preset} />
          {icon && <Icon node={icon} className="relative size-8 sm:size-12" strokeWidth={1.5} />}
        </div>
        <div className="flex flex-col justify-between p-3.5 sm:p-5">
          {heading}
          {footer}
        </div>
      </>
    );
  } else {
    content = (
      <>
        {design_preset === "solid" && <Texture color={color_preset} />}
        <div className={design_preset === "glass" ? accentText[color_preset] : ""}>
          {icon && <Icon node={icon} className="relative size-7 sm:size-9" strokeWidth={1.75} />}
        </div>
        <div className="relative">
          {heading}
          {footer}
        </div>
      </>
    );
  }

  const style = { "--glow": accentVar[color_preset] } as CSSProperties;
  if (!link_url) {
    return (
      <div style={style} className={shell}>
        {content}
      </div>
    );
  }
  const external = /^https?:/.test(link_url);
  return (
    <motion.a
      href={link_url}
      data-cursor-type={external ? "external" : link_url === "#projects" ? "project" : "explore"}
      data-cursor-color={color_preset}
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.97, y: 2 }}
      transition={{ type: "spring", stiffness: 500, damping: 20 }}
      style={style}
      className={shell}
      {...(external && { target: "_blank", rel: "noreferrer" })}
    >
      {content}
    </motion.a>
  );
}
