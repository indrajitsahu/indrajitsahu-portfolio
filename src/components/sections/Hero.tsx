"use client";

import { motion } from "framer-motion";
import { BentoCard, type BentoCardData } from "./BentoCard";
import { usePreloaderDone } from "@/components/PreloaderProvider";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { accentText } from "@/lib/accent";
import type { Row } from "@/lib/content-schema";

const letter = {
  hidden: { y: "110%" },
  shown: { y: 0, transition: { type: "spring", stiffness: 190, damping: 24 } as const },
};

interface Props {
  years: number;
  profile: Row<"site_profile">;
  stats: Row<"hero_stats">[];
  cards: BentoCardData[];
}

/** Wide and narrow cards alternate. A card left alone on the last row spans it. */
function bentoSpan(i: number, total: number) {
  if (i === total - 1 && i % 2 === 0) return "col-span-2 sm:col-span-12";
  return i % 4 === 0 || i % 4 === 3 ? "sm:col-span-5" : "sm:col-span-7";
}

export function Hero({ years, profile, stats, cards }: Props) {
  const ready = usePreloaderDone();
  const lines = [profile.headline_top, profile.headline_bottom];
  const allStats = [
    { id: "years", value: `${years.toFixed(1)}+`, label: "Years experience", accent_color: "white" as const },
    ...stats,
  ];

  return (
    <section id="home" aria-label="Introduction">
      <h1 className="display text-[clamp(3rem,16cqw,8rem)] leading-[0.95]">
        <span className="sr-only">
          {profile.name}, {profile.role}
        </span>
        <motion.span
          aria-hidden
          className="block"
          initial="hidden"
          animate={ready ? "shown" : "hidden"}
          transition={{ staggerChildren: 0.035 }}
        >
          {lines.map((text, i) => (
            <motion.span
              key={i}
              className={`block overflow-hidden py-[0.04em] ${i === 0 ? "text-white" : "text-ghost"}`}
              transition={{ staggerChildren: 0.035 }}
            >
              {text.split("").map((char, j) => (
                <motion.span key={j} data-reveal variants={letter} className="inline-block">
                  {char}
                </motion.span>
              ))}
            </motion.span>
          ))}
        </motion.span>
      </h1>

      <Reveal onLoad delay={0.15}>
        <p className="mt-4 max-w-[34rem] leading-relaxed sm:mt-6 sm:text-lg text-muted">{profile.bio}</p>
        <div className="mt-5 flex flex-wrap gap-3 sm:mt-7">
          <Button href="#projects" arrow="right" cursor="project" cursorColor="orange">
            View projects
          </Button>
          <Button href="#contact" variant="outline" cursor="hello" cursorColor="white">
            Get in touch
          </Button>
        </div>
      </Reveal>

      <Reveal onLoad delay={0.25} className="mt-8 sm:mt-12">
        <dl className="grid grid-cols-3 gap-x-4 gap-y-6 sm:flex sm:flex-wrap sm:gap-x-[clamp(1.5rem,6cqw,3.5rem)]">
          {allStats.map(({ id, label, value, accent_color }) => (
            <div key={id} className="flex flex-col">
              <dt className="mt-1 max-w-[8rem] text-xs leading-snug font-medium text-muted uppercase">{label}</dt>
              <dd
                className={`display order-first text-[clamp(2rem,10cqw,4.5rem)] leading-none ${accentText[accent_color]}`}
              >
                <Counter text={value} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-12 sm:gap-5">
        {cards.map((card, i) => (
          <Reveal key={card.id} delay={(i % 2) * 0.08} className={bentoSpan(i, cards.length)}>
            <BentoCard card={card} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
