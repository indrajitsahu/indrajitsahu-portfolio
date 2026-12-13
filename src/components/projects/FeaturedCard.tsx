"use client";

import { Arrow } from "@/components/ui/Arrow";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { categoryLabels } from "@/data/portfolio";
import { accentFill, accentText } from "@/lib/accent";
import type { Row } from "@/lib/content-schema";
import { ProjectPreview } from "./ProjectPreview";

interface Props {
  project: Row<"featured_projects">;
  index: number;
  total: number;
  onOpen: () => void;
}

const pad = (n: number) => String(n).padStart(2, "0");

export function FeaturedCard({ project, index, total, onOpen }: Props) {
  const solid = project.design_preset === "solid";
  const minimal = project.design_preset === "minimal";
  const muted = solid ? "opacity-85" : "text-muted";
  const pill = solid ? "border-current/30" : "border-line bg-raised";
  return (
    <SpotlightCard accent={project.color_preset} surface={solid ? `border-transparent ${accentFill[project.color_preset]}` : undefined}
      className="press-card group/arrow h-full p-2">
      <div className={`grid h-full gap-2 ${minimal ? "" : "@2xl:grid-cols-[2fr_3fr]"}`}>
        <div className="flex min-w-0 flex-col p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <span className={`font-mono text-xs ${muted}`}>
              {pad(index + 1)} / {pad(total)}
            </span>
            {project.categories[0] && (
              <span className={`rounded-full border px-2.5 py-1 text-xs whitespace-nowrap ${pill}`}>
                {categoryLabels[project.categories[0]]}
              </span>
            )}
          </div>
          <h3 className="display mt-6 text-[2rem] leading-[1.04]">{project.title}</h3>
          <p className={`mt-3 text-[15px] leading-relaxed ${muted}`}>{project.description}</p>
          <ul className="mt-5 mb-7 flex flex-wrap gap-1.5">
            {project.tech_tags.slice(0, 4).map((tag) => (
              <li
                key={tag}
                className={`rounded-full border px-2.5 py-1 font-mono text-[11px] ${pill}`}
              >
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-end justify-between gap-3">
            <p>
              <span className={`display block text-[2.5rem] leading-none ${solid ? "" : accentText[project.color_preset]}`}>
                {project.impact_metric}
              </span>
              <span className={`mt-1.5 block text-xs leading-snug ${muted}`}>{project.impact_label}</span>
            </p>
            {/* The button stays unpositioned so its ::after covers the whole card. */}
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`View case: ${project.title}`}
              data-cursor-type="project"
              data-cursor-color={project.color_preset}
              onClick={onOpen}
              className="shrink-0 after:absolute after:inset-0 after:z-10 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-orange"
            >
              <span className="tactile flex h-11 items-center gap-2 rounded-full bg-white pr-1.5 pl-4 text-sm font-semibold text-ink">
                View Case
                <Arrow className="size-8 rounded-full bg-ink text-white" />
              </span>
            </button>
          </div>
        </div>
        {!minimal && <ProjectPreview project={project} />}
      </div>
    </SpotlightCard>
  );
}
