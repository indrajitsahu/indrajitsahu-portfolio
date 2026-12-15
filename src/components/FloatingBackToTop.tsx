"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { scrollToTop } from "@/lib/scroll-to-top";

const SHOW_AFTER = 350;

export function FloatingBackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Go up"
          data-cursor-type="up"
          data-cursor-color="white"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed right-4 bottom-4 z-40 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-[#111114]/85 text-white backdrop-blur-md sm:right-6 sm:bottom-6 sm:h-11 sm:w-11"
        >
          <ArrowUp aria-hidden className="size-4.5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
