import { Award, GitPullRequest, Star, Zap } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import type { Accent } from "@/data/portfolio";
import { accentFill, accentVar } from "@/lib/accent";
import type { Achievement } from "@/lib/github";

// Used when GitHub's own badge artwork is not available.
const icons: Record<string, typeof Award> = {
  "Pull Shark": GitPullRequest,
  YOLO: Zap,
  Starstruck: Star,
};

const accents: Accent[] = ["purple", "orange", "green", "red"];

export function GithubAchievements({ achievements }: { achievements: Achievement[] }) {
  return (
    <ul aria-label="GitHub achievements" className="grid gap-3 @xl:grid-cols-3">
      {achievements.map(({ name, tier, description, image, url }, i) => {
        const Icon = icons[name] ?? Award;
        const accent = accents[i % accents.length];
        return (
          <li key={name}>
            <SpotlightCard accent={accent} className="press-card group flex h-full items-start gap-3.5 p-4">
              <span
                className={`grid size-12 shrink-0 place-items-center rounded-full transition-shadow duration-300 group-hover:shadow-[0_0_26px_-4px_var(--badge)] ${image ? "" : accentFill[accent]}`}
                style={{ "--badge": accentVar[accent] } as CSSProperties}
              >
                {image ? (
                  <Image src={image} alt="" width={48} height={48} />
                ) : (
                  <Icon aria-hidden className="size-5" />
                )}
              </span>
              <div className="min-w-0">
                <h4 className="text-sm font-semibold">
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor-type="github"
                    data-cursor-color={accent}
                    className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-orange"
                  >
                    {name}
                  </a>
                  {tier && (
                    <span className="ml-2 rounded-full bg-white px-1.5 py-0.5 font-mono text-[11px] text-ink">
                      {tier}
                    </span>
                  )}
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
