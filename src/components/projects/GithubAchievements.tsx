import { GitPullRequest, Star, Zap } from "lucide-react";
import type { CSSProperties } from "react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { githubAchievements, githubSettings } from "@/data/portfolio";
import { accentFill, accentVar } from "@/lib/accent";

const icons = { "pull-request": GitPullRequest, zap: Zap, star: Star };

export function GithubAchievements() {
  return (
    <ul aria-label="GitHub achievements" className="grid gap-3 @xl:grid-cols-3">
      {githubAchievements.map(({ name, tier, description, icon, accent }) => {
        const Icon = icons[icon];
        return (
          <li key={name}>
            <SpotlightCard accent={accent} className="group flex h-full items-start gap-3.5 p-4">
              <span
                className={`grid size-11 shrink-0 place-items-center rounded-full transition-shadow duration-300 group-hover:shadow-[0_0_26px_-4px_var(--badge)] ${accentFill[accent]}`}
                style={{ "--badge": accentVar[accent] } as CSSProperties}
              >
                <Icon aria-hidden className="size-5" />
              </span>
              <div className="min-w-0">
                <h4 className="text-sm font-semibold">
                  <a
                    href={`https://github.com/${githubSettings.username}?tab=achievements`}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="GitHub ↗"
                    className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-orange"
                  >
                    {name}
                  </a>
                  <span className="ml-2 font-mono text-[11px] font-normal text-muted">{tier}</span>
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-muted">{description}</p>
              </div>
            </SpotlightCard>
          </li>
        );
      })}
    </ul>
  );
}
