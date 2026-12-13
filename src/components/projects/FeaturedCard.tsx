"use client";

import { Arrow } from "@/components/ui/Arrow";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import type { FeaturedProject } from "@/data/portfolio";
import { accentText } from "@/lib/accent";
import { ProjectPreview } from "./ProjectPreview";

export function FeaturedCard({ project, onOpen }: { project: FeaturedProject; onOpen: () => void }) {
  return (
    <SpotlightCard accent={project.accent} className="group/arrow p-2">
      <div className="grid gap-2 @2xl:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col p-4 sm:p-5">
          <p className="text-sm text-muted">{project.context}</p>
          <h3 className="display mt-2 text-[1.65rem] leading-[1.08] font-bold">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={onOpen}
              className="text-left after:absolute after:inset-0 after:z-10 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-orange"
            >
              {project.title}
            </button>
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.summary}</p>
          <dl className="mt-5 mb-6 flex flex-wrap gap-x-5 gap-y-3">
            {project.metrics.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-xs text-muted">{label}</dt>
                <dd className={`display text-xl font-bold ${accentText[project.accent]}`}>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto flex items-center justify-between gap-3">
            <p className="font-mono text-xs leading-relaxed text-muted">
              {project.tags.slice(0, 3).join(" / ")}
            </p>
            <Arrow className="size-10 rounded-full bg-white text-ink transition-colors group-hover/arrow:bg-orange" />
          </div>
        </div>
        <ProjectPreview project={project} />
      </div>
    </SpotlightCard>
  );
}
