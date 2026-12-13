"use client";

import { motion, useMotionValue } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface CursorState {
  label: string;
  /** Light surfaces get a dark pill. */
  onLight: boolean;
  /** Text fields keep the native caret. */
  overField: boolean;
  /** An open modal dialog paints above the page, so the cursor has to live inside it. */
  host: Element;
}

/**
 * Inverting dot that grows into a labelled pill over any [data-cursor] element.
 * Mark light surfaces with [data-cursor-surface="light"].
 */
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
        label: target.closest("[data-cursor]")?.getAttribute("data-cursor") ?? "",
        onLight: !!target.closest('[data-cursor-surface="light"]'),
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
  const { label, onLight, host } = state;

  return createPortal(
    <motion.div
      aria-hidden
      data-custom-cursor
      style={{ x, y }}
      className={`pointer-events-none fixed top-0 left-0 z-[100] ${label ? "" : "mix-blend-difference"}`}
    >
      <div className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center">
        <motion.div
          initial={false}
          animate={{
            width: label ? "auto" : 12,
            height: label ? 36 : 12,
            backgroundColor: label && onLight ? "#0a0a0a" : "#ffffff",
          }}
          transition={{ type: "spring", stiffness: 520, damping: 34 }}
          className={`overflow-hidden rounded-full ${label ? "shadow-lg shadow-black/40" : ""}`}
        >
          {label && (
            <motion.span
              key={label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.06, duration: 0.15 }}
              className={`grid h-9 place-items-center px-4 text-[13px] font-semibold whitespace-nowrap ${
                onLight ? "text-white" : "text-ink"
              }`}
            >
              {label}
            </motion.span>
          )}
        </motion.div>
      </div>
    </motion.div>,
    host,
  );
}
