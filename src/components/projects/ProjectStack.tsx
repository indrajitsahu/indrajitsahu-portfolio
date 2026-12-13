"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle, type MotionValue } from "framer-motion";
import { useRef, type CSSProperties, type FocusEvent } from "react";
import type { Row } from "@/lib/content-schema";
import { FeaturedCard } from "./FeaturedCard";

interface CardProps {
  project: Row<"featured_projects">;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onOpen: () => void;
}

function StackCard({ project, index, total, progress, onOpen }: CardProps) {
  const reduced = useReducedMotion();
  const covered = index < total - 1;
  // Card i is covered while the stack scrolls from i/total to (i+1)/total.
  const range = [index / total, (index + 1) / total];
  const scale = useTransform(progress, range, [1, covered && !reduced ? 0.96 : 1]);
  const shade = useTransform(progress, range, [0, covered ? 0.5 : 0]);

  return (
    <li className="stack-card" style={{ "--index": index } as CSSProperties}>
      <motion.div
        style={{ "--stack-scale": scale } as MotionStyle}
        className="stack-card-body relative h-full origin-top"
      >
        <FeaturedCard project={project} index={index} total={total} onOpen={onOpen} />
        <motion.div
          aria-hidden
          style={{ opacity: shade }}
          className="stack-card-shade pointer-events-none absolute inset-0 z-20 rounded-2xl bg-page"
        />
      </motion.div>
    </li>
  );
}

/** Cards pin under the nav and the next one slides over the last. Layout lives in globals.css. */
export function ProjectStack({
  projects,
  onOpen,
}: {
  projects: Row<"featured_projects">[];
  onOpen: (project: Row<"featured_projects">) => void;
}) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88px", "end 88px"] });

  // Keyboard focus can land on a card hidden under later ones, so bring it to the top.
  function revealFocused(event: FocusEvent<HTMLOListElement>) {
    if (!event.target.matches(":focus-visible")) return;
    const list = event.currentTarget;
    const index = [...list.children].findIndex((card) => card.contains(event.target));
    const listTop = list.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: listTop - 88 + (index / projects.length) * list.offsetHeight });
  }

  return (
    // The ::after spacer lets the last card hold its pinned position for a moment.
    <ol
      ref={ref}
      onFocus={revealFocused}
      className="relative flex flex-col gap-6 after:h-8 @2xl:after:h-16"
    >
      {projects.map((project, i) => (
        <StackCard
          key={project.id}
          project={project}
          index={i}
          total={projects.length}
          progress={scrollYProgress}
          onOpen={() => onOpen(project)}
        />
      ))}
    </ol>
  );
}
