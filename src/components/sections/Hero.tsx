"use client";

import { motion } from "framer-motion";
import { Blocks, Bot, Gauge, Layers } from "lucide-react";
import { Arrow } from "@/components/ui/Arrow";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { hero, pillars, profile, type Accent } from "@/data/portfolio";
import { accentFill } from "@/lib/accent";

const icons = { layers: Layers, gauge: Gauge, bot: Bot, blocks: Blocks };

const textures: Record<Accent, string[]> = {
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

const bentoSpan = ["sm:col-span-5", "sm:col-span-7", "sm:col-span-7", "sm:col-span-5"];

const letter = {
  hidden: { y: "110%" },
  shown: { y: 0, transition: { type: "spring", stiffness: 190, damping: 24 } as const },
};

export function Hero({ years }: { years: number }) {
  const stats = [
    { prefix: "", value: years, decimals: 1, suffix: "+", label: "Years experience" },
    ...hero.stats,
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
          animate="shown"
          transition={{ staggerChildren: 0.035 }}
        >
          {hero.lines.map((text, i) => (
            <motion.span
              key={text}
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
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted">{hero.summary}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button href="#projects" arrow="right" cursor="project" cursorColor="orange">
            View projects
          </Button>
          <Button href="#contact" variant="outline" cursor="hello" cursorColor="white">
            Get in touch
          </Button>
        </div>
      </Reveal>

      <Reveal onLoad delay={0.25} className="mt-12">
        <dl className="grid grid-cols-3 gap-x-4 sm:flex sm:gap-x-[clamp(1.5rem,6cqw,3.5rem)]">
          {stats.map(({ label, ...stat }) => (
            <div key={label} className="flex flex-col">
              <dt className="mt-1 max-w-[8rem] text-xs leading-snug font-medium text-muted uppercase">{label}</dt>
              <dd className="display order-first text-[clamp(2rem,10cqw,4.5rem)] leading-none">
                <Counter {...stat} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="mt-14 grid gap-4 sm:grid-cols-12 sm:gap-5">
        {pillars.map(({ title, tags, accent, icon, href }, i) => {
          const Icon = icons[icon];
          return (
            <Reveal key={title} delay={(i % 2) * 0.08} className={bentoSpan[i]}>
              <motion.a
                href={href}
                data-cursor-type={href === "#projects" ? "project" : "explore"}
                data-cursor-color={accent}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97, y: 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                className={`group/arrow relative flex h-60 flex-col justify-between overflow-hidden rounded-2xl p-5 ${accentFill[accent]}`}
              >
                <svg
                  aria-hidden
                  viewBox="0 0 400 240"
                  preserveAspectRatio="xMidYMid slice"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  className="absolute inset-0 size-full opacity-[0.13] transition-transform duration-700 ease-out-expo group-hover/arrow:scale-110"
                >
                  {textures[accent].map((d) => (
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
                <Icon aria-hidden className="relative size-9" strokeWidth={1.75} />
                <div className="relative">
                  <h3 className="display max-w-[19rem] pr-4 text-[1.45rem] leading-[1.12] font-bold tracking-[-0.03em]">
                    {title}
                  </h3>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <p className="font-mono text-xs font-medium">{tags}</p>
                    <Arrow className="size-9 rounded-lg border-[1.5px] border-current" />
                  </div>
                </div>
              </motion.a>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
