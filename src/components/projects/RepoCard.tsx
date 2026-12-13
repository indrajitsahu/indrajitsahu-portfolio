"use client";

import { Star } from "lucide-react";
import { Arrow } from "@/components/ui/Arrow";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import type { Repo } from "@/lib/github";

// GitHub's own language colors.
const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#663399",
  Python: "#3572a5",
  Java: "#b07219",
  "C#": "#178600",
};

export function RepoCard({ repo }: { repo: Repo }) {
  return (
    <SpotlightCard accent="purple" className="group/arrow flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <h4 className="display text-lg leading-snug font-bold tracking-[-0.02em]">
          <a
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            data-cursor="GitHub ↗"
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-orange"
          >
            {repo.title}
            <span className="sr-only"> on GitHub</span>
          </a>
        </h4>
        <Arrow className="size-6 text-orange" />
      </div>
      <p className="mt-2 mb-5 line-clamp-3 text-sm leading-relaxed text-muted">{repo.description}</p>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
        {repo.language && (
          <span className="inline-flex items-center gap-1.5 text-white/90">
            <span
              aria-hidden
              className="size-2.5 rounded-full"
              style={{ background: languageColors[repo.language] ?? "#9a9aa6" }}
            />
            {repo.language}
          </span>
        )}
        {repo.stars > 0 && (
          <span className="inline-flex items-center gap-1">
            <Star aria-hidden className="size-3.5" />
            <span className="sr-only">Stars: </span>
            {repo.stars}
          </span>
        )}
        <span>Updated {repo.updated}</span>
        {repo.demo && (
          <a
            href={repo.demo}
            target="_blank"
            rel="noreferrer"
            data-cursor="Live Demo"
            aria-label={`Live demo of ${repo.title}`}
            className="relative z-10 ml-auto rounded-full border border-line bg-raised px-3 py-1.5 font-semibold text-white tactile-dark transition hover:border-orange hover:text-orange active:scale-95"
          >
            Live demo
          </a>
        )}
      </div>
    </SpotlightCard>
  );
}
