"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Arrow, type ArrowKind } from "./Arrow";
import type { CursorColor, CursorType } from "./CursorBadge";

const spring = { type: "spring", stiffness: 500, damping: 20 } as const;

/** Shared keycap feel: crisp press, snappy pop on release. */
export const tactile = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.94, y: 2 },
  transition: spring,
};

const variants = {
  primary: { button: "bg-orange text-white tactile", badge: "bg-white text-orange" },
  light: { button: "bg-white text-ink tactile", badge: "bg-ink text-white" },
  dark: { button: "bg-ink text-white tactile-dark", badge: "bg-orange text-white" },
  outline: {
    button: "bg-raised text-white border border-line tactile-dark hover:border-white/25",
    badge: "bg-white/10 text-white",
  },
};

interface Props {
  children: ReactNode;
  variant?: keyof typeof variants;
  arrow?: ArrowKind;
  className?: string;
  href?: string;
  download?: string;
  external?: boolean;
  /** Badge shown on hover (desktop) and tap (touch). */
  cursor?: CursorType;
  cursorColor?: CursorColor;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}

export function Button({
  children,
  variant = "primary",
  arrow,
  className = "",
  href,
  download,
  external,
  cursor,
  cursorColor,
  type = "button",
  disabled,
  onClick,
}: Props) {
  const style = variants[variant];
  const classes = `group/arrow inline-flex h-12 items-center justify-between gap-3 rounded-full text-sm font-semibold whitespace-nowrap transition-colors disabled:opacity-60 ${
    arrow ? "pr-1.5 pl-5" : "px-5"
  } ${style.button} ${className}`;
  const content = (
    <>
      <span className="inline-flex items-center gap-2">{children}</span>
      {arrow && <Arrow kind={arrow} className={`size-9 rounded-full ${style.badge}`} />}
    </>
  );

  if (href) {
    return (
      <motion.a
        {...tactile}
        href={href}
        download={download}
        onClick={onClick}
        data-cursor-type={cursor}
        data-cursor-color={cursorColor}
        className={classes}
        {...(external && { target: "_blank", rel: "noreferrer" })}
      >
        {content}
      </motion.a>
    );
  }
  return (
    <motion.button
      {...tactile}
      type={type}
      disabled={disabled}
      onClick={onClick}
      data-cursor-type={cursor}
      data-cursor-color={cursorColor}
      className={classes}
    >
      {content}
    </motion.button>
  );
}
