"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Cloud, Code, PanelsTopLeft } from "lucide-react";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { skillGroups } from "@/data/portfolio";
import { accentFill, accentVar } from "@/lib/accent";

const icons = { code: Code, layout: PanelsTopLeft, cloud: Cloud, brain: BrainCircuit };

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-24">
      <SectionHeading id="skills-title" lines={["ENGINEERING", "TOOLKIT"]} />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5">
        {skillGroups.map(({ title, accent, icon, skills }, i) => {
          const Icon = icons[icon];
          return (
            <Reveal key={title} delay={(i % 2) * 0.08}>
              <SpotlightCard accent={accent} className="h-full p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className={`grid size-10 place-items-center rounded-xl ${accentFill[accent]}`}>
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="display text-xl font-bold tracking-[-0.03em]">{title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <motion.li
                      key={skill}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 450, damping: 20 }}
                      style={{ "--pill": accentVar[accent] } as CSSProperties}
                      className="cursor-default rounded-full border border-line bg-raised px-3 py-1.5 font-mono text-xs transition-[border-color,box-shadow] hover:border-(--pill) hover:shadow-[0_0_20px_-6px_var(--pill)]"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
