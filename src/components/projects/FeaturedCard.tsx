"use client";

import { Arrow } from "@/components/ui/Arrow";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { categoryLabels, type FeaturedProject } from "@/data/portfolio";
import { accentText } from "@/lib/accent";
import { ProjectPreview } from "./ProjectPreview";

interface Props {
  project: FeaturedProject;
  index: number;
  total: number;
  onOpen: () => void;
}

const pad = (n: number) => String(n).padStart(2, "0");

export function FeaturedCard({ project, index, total, onOpen }: Props) {
  const [metric] = project.metrics;
  return (
    <SpotlightCard accent={project.accent} className="group/arrow h-full p-2">
      <div className="grid h-full gap-2 @2xl:grid-cols-[2fr_3fr]">
        <div className="flex min-w-0 flex-col p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-muted">
              {pad(index + 1)} / {pad(total)}
            </span>
            <span className="rounded-full border border-line bg-raised px-2.5 py-1 text-xs whitespace-nowrap">
              {categoryLabels[project.categories[0]]}
            </span>
          </div>
          <h3 className="display mt-6 text-[2rem] leading-[1.04]">{project.title}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.summary}</p>
          <ul className="mt-5 mb-7 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line bg-raised px-2.5 py-1 font-mono text-[11px]"
              >
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-end justify-between gap-3">
            <p>
              <span className={`display block text-[2.5rem] leading-none ${accentText[project.accent]}`}>
                {metric.value}
              </span>
              <span className="mt-1.5 block text-xs leading-snug text-muted">{metric.label}</span>
            </p>
            {/* The button stays unpositioned so its ::after covers the whole card. */}
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`View case: ${project.title}`}
              data-cursor="View Case ↗"
              onClick={onOpen}
              className="shrink-0 after:absolute after:inset-0 after:z-10 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-orange"
            >
              <span className="tactile flex h-11 items-center gap-2 rounded-full bg-white pr-1.5 pl-4 text-sm font-semibold text-ink transition-transform duration-300 ease-out-expo group-active/arrow:scale-95">
                View Case
                <Arrow className="size-8 rounded-full bg-ink text-white" />
              </span>
            </button>
          </div>
        </div>
        <ProjectPreview project={project} />
      </div>
    </SpotlightCard>
  );
}
