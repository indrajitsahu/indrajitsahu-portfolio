"use client";

import { motion, useMotionValue } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  BadgeContent,
  badgeColors,
  badgeShape,
  readCursorTarget,
  type CursorTarget,
} from "@/components/ui/CursorBadge";

interface CursorState {
  target: CursorTarget | null;
  /** Clickable, but without a badge of its own: the dot just grows. */
  clickable: boolean;
  /** Text fields keep the native caret. */
  overField: boolean;
  /** An open modal dialog paints above the page, so the cursor has to live inside it. */
  host: Element;
}

const dot = { width: 12, height: 12, borderRadius: 24 };
const grownDot = { width: 32, height: 32, borderRadius: 24 };

/** Inverting dot that becomes a circular icon badge over [data-cursor-type] elements. */
export function CustomCursor() {
  const disabled = usePathname().startsWith("/admin-indrajit");
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [state, setState] = useState<CursorState | null>(null);

  useEffect(() => {
    if (disabled || !window.matchMedia("(pointer: fine)").matches) return;
    const root = document.documentElement;

    function hide() {
      root.classList.remove("custom-cursor");
      setState(null);
    }

    function move(event: PointerEvent) {
      x.set(event.clientX);
      y.set(event.clientY);
    }

    function over(event: PointerEvent) {
      if (event.pointerType === "touch") return hide();
      const { target } = event;
      if (!(target instanceof Element)) return;
      move(event);
      root.classList.add("custom-cursor");
      setState({
        target: readCursorTarget(target),
        clickable: !!target.closest("a, button"),
        overField: !!target.closest("input, textarea, select"),
        host: target.closest("dialog") ?? document.body,
      });
    }

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    root.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      root.removeEventListener("pointerleave", hide);
      hide();
    };
  }, [disabled, x, y]);

  if (!state || state.overField) return null;
  const { target, clickable, host } = state;
  const colors = badgeColors[target?.color ?? "white"];

  return createPortal(
    <motion.div
      aria-hidden
      data-custom-cursor
      style={{ x, y }}
      className={`pointer-events-none fixed top-0 left-0 z-[100] ${target ? "" : "mix-blend-difference"}`}
    >
      <div className="absolute -translate-x-1/2 -translate-y-1/2">
        <motion.div
          initial={false}
          animate={{
            ...(target ? badgeShape(target.type) : clickable ? grownDot : dot),
            backgroundColor: colors.fill,
          }}
          transition={{
            type: "spring",
            stiffness: 480,
            damping: 30,
            backgroundColor: { duration: 0.18 },
          }}
          style={{ color: colors.ink, boxShadow: target ? `0 0 0 2px ${colors.ring}` : undefined }}
          className="grid place-items-center overflow-hidden"
        >
          {target && (
            <motion.span
              key={target.type}
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 480, damping: 24 }}
            >
              <BadgeContent type={target.type} />
            </motion.span>
          )}
        </motion.div>
      </div>
    </motion.div>,
    host,
  );
}
