"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  BadgeContent,
  badgeColors,
  badgeShape,
  readCursorTarget,
  type CursorTarget,
} from "@/components/ui/CursorBadge";

interface Tap extends CursorTarget {
  id: number;
  x: number;
  y: number;
  host: Element;
}

const HOLD_MS = 800;

/**
 * Touch counterpart of CustomCursor: a tap pops up the element's badge for a moment.
 * It only listens, passively, so links and buttons behave exactly as without it.
 */
export function TapBadge() {
  const [tap, setTap] = useState<Tap | null>(null);

  useEffect(() => {
    let start = { x: 0, y: 0 };

    function down(event: PointerEvent) {
      start = { x: event.clientX, y: event.clientY };
    }

    // Scrolling ends in pointercancel instead, so only real taps get here.
    function up(event: PointerEvent) {
      if (event.pointerType !== "touch" || !(event.target instanceof Element)) return;
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10) return;
      const target = readCursorTarget(event.target);
      if (!target) return;

      // Small controls get the badge above them, large cards above the finger.
      const box = event.target.closest("[data-cursor-type]")!.getBoundingClientRect();
      const small = box.height < 100;
      const half = badgeShape(target.type).width / 2 + 8;
      const x = small ? box.left + box.width / 2 : event.clientX;
      const y = small ? box.top - 34 : event.clientY - 64;
      setTap({
        ...target,
        id: event.timeStamp,
        x: Math.min(Math.max(x, half), window.innerWidth - half),
        y: Math.max(y, 36),
        host: event.target.closest("dialog") ?? document.body,
      });
    }

    window.addEventListener("pointerdown", down, { passive: true });
    window.addEventListener("pointerup", up, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  useEffect(() => {
    if (!tap) return;
    const timer = setTimeout(() => setTap(null), HOLD_MS);
    return () => clearTimeout(timer);
  }, [tap]);

  const [host, setHost] = useState<Element | null>(null);
  if (tap && tap.host !== host) setHost(tap.host);
  if (!host) return null;

  return createPortal(
    <AnimatePresence>
      {tap && (
        <motion.div
          key={tap.id}
          aria-hidden
          data-tap-badge
          initial={{ opacity: 0, scale: 0.3, y: 22 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: -14, transition: { duration: 0.22 } }}
          transition={{ type: "spring", stiffness: 500, damping: 20 }}
          style={{
            ...badgeShape(tap.type),
            left: tap.x - badgeShape(tap.type).width / 2,
            top: tap.y - 24,
            backgroundColor: badgeColors[tap.color].fill,
            color: badgeColors[tap.color].ink,
            boxShadow: `0 0 0 2px ${badgeColors[tap.color].ring}, 0 8px 24px rgba(0,0,0,0.45)`,
          }}
          className="pointer-events-none fixed z-[100] grid place-items-center"
        >
          <BadgeContent type={tap.type} />
        </motion.div>
      )}
    </AnimatePresence>,
    host,
  );
}
