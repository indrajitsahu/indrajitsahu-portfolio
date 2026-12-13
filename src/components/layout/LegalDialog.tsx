"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { tactile } from "@/components/ui/Button";
import type { LegalDoc } from "@/data/portfolio";

export function LegalDialog({ doc, onClose }: { doc: LegalDoc; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    const root = document.documentElement;
    if (dialog && !dialog.open) dialog.showModal();
    root.style.overflow = "hidden";
    return () => {
      dialog?.close();
      root.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="legal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent text-white backdrop:bg-transparent"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(event) => event.target === event.currentTarget && onClose()}
        className="grid size-full place-items-center bg-black/70 p-5 backdrop-blur-sm"
      >
        <motion.div
          initial={{ y: 24, scale: 0.96 }}
          animate={{ y: 0, scale: 1 }}
          exit={{ y: 12, scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="max-h-[80svh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-2xl border border-line bg-surface p-6 sm:p-7"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 id="legal-title" className="display text-3xl">
              {doc.title}
            </h2>
            <motion.button
              {...tactile}
              type="button"
              onClick={onClose}
              aria-label={`Close ${doc.title}`}
              data-cursor-type="close"
              data-cursor-color="white"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-raised tactile-dark transition-colors hover:border-white/25"
            >
              <X aria-hidden className="size-5" />
            </motion.button>
          </div>
          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted">
            {doc.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </dialog>
  );
}
