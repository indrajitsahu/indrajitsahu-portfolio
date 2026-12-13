"use client";

import { AnimatePresence, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { legal, type LegalDoc } from "@/data/portfolio";
import type { Row } from "@/lib/content-schema";
import { LegalDialog } from "./LegalDialog";
import { Wordmark } from "./Wordmark";

const pen = {
  "aria-hidden": true,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Doodle({ text }: { text: string }) {
  // The heart character marks where the drawn heart goes.
  const [before, after] = text.split(/\s*[♥❤]\uFE0F?\s*/);
  return (
    <div className="pointer-events-none relative z-10 mx-auto mt-10 w-fit -rotate-3 sm:mt-12">
      <p className="flex items-center gap-2.5 font-hand text-[clamp(1.9rem,4cqw,3.25rem)] leading-none font-bold">
        {before}
        {after !== undefined && (
          <>
            <svg {...pen} viewBox="0 0 40 36" className="w-[0.85em] -rotate-6 text-red">
              <path
                fill="currentColor"
                d="M20 33C13 27 4 20 4 12 4 3 16 1 20 10 25 1 37 4 36 13 35 21 27 27 20 33Z"
              />
            </svg>
            <span className="sr-only">love</span>
          </>
        )}
        {after}
      </p>
      <svg {...pen} viewBox="0 0 60 70" className="absolute top-[50%] left-full ml-1 w-9 text-orange sm:w-[clamp(3rem,4.5cqw,4.5rem)]">
        <path d="M6 6C34 2 54 18 40 34 32 43 22 34 31 28 44 20 52 44 36 62" />
        <path d="M34 46 35 63 52 57" />
      </svg>
    </div>
  );
}

export function Footer({ year, profile }: { year: number; profile: Row<"site_profile"> }) {
  const reduced = useReducedMotion();
  const [doc, setDoc] = useState<LegalDoc | null>(null);

  return (
    <footer className="@container relative overflow-hidden border-t border-line bg-page px-5 pt-6 sm:px-8">
      {/* z-30 keeps the controls above the wordmark, whose box once swallowed their clicks. */}
      <div className="relative z-30 mx-auto flex max-w-[1280px] flex-col gap-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-white">
            {profile.footer_name}, {profile.location}
          </p>
          <p>
            © {year} {profile.footer_name} · {profile.role}
          </p>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          {legal.map((item) => (
            <button
              key={item.title}
              type="button"
              aria-haspopup="dialog"
              onClick={() => setDoc(item)}
              className="h-11 px-2 transition-colors first:-ml-2 hover:text-white"
            >
              {item.title}
            </button>
          ))}
          <Button
            variant="outline"
            arrow="up"
            cursor="top"
            cursorColor="white"
            className="ml-auto"
            onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" })}
          >
            Back to top
          </Button>
        </div>
      </div>
      <div className="mx-auto mt-6 h-px max-w-[1280px] bg-white/30" />
      {profile.doodle_text && <Doodle text={profile.doodle_text} />}
      <Wordmark key={profile.name} text={profile.name.split(" ")[0].toUpperCase()} />
      <AnimatePresence>
        {doc && <LegalDialog key={doc.title} doc={doc} onClose={() => setDoc(null)} />}
      </AnimatePresence>
    </footer>
  );
}
