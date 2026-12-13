"use client";

import { useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { footer, profile } from "@/data/portfolio";
import { Wordmark } from "./Wordmark";

const pen = {
  "aria-hidden": true,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Doodle() {
  return (
    <div className="pointer-events-none relative mx-auto mt-12 w-fit -rotate-3 sm:mt-16">
      <p className="flex items-center gap-2.5 font-hand text-[clamp(1.9rem,4cqw,3.25rem)] leading-none font-bold">
        {footer.doodle.before}
        <svg {...pen} viewBox="0 0 40 36" className="w-[0.85em] -rotate-6 text-red">
          <path
            fill="currentColor"
            d="M20 33C13 27 4 20 4 12 4 3 16 1 20 10 25 1 37 4 36 13 35 21 27 27 20 33Z"
          />
        </svg>
        <span className="sr-only">love</span>
        {footer.doodle.after}
      </p>
      <svg {...pen} viewBox="0 0 320 16" className="mt-2 w-full text-orange">
        <path d="M4 10C22 2 34 15 52 8S84 2 102 9 136 14 154 7 188 3 206 9 240 14 258 7 294 4 316 9" />
      </svg>
      <svg {...pen} viewBox="0 0 60 70" className="absolute top-[60%] -right-20 hidden w-14 text-orange sm:block">
        <path d="M6 6C34 2 54 18 40 34 32 43 22 34 31 28 44 20 52 44 36 62" />
        <path d="M34 46 35 63 52 57" />
      </svg>
    </div>
  );
}

export function Footer() {
  const reduced = useReducedMotion();
  return (
    <footer className="@container relative overflow-hidden border-t border-line bg-page px-5 pt-6 sm:px-8">
      {/* z-30 keeps the button above the wordmark, whose tall line box once swallowed its clicks. */}
      <div className="relative z-30 mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <p>
          {profile.name}, {profile.location}
        </p>
        <Button
          variant="outline"
          arrow="up"
          cursor="top"
          cursorColor="white"
          className="pointer-events-auto relative z-30"
          onClick={() => window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" })}
        >
          Back to top
        </Button>
      </div>
      <Doodle />
      <Wordmark text={profile.firstName} />
    </footer>
  );
}
