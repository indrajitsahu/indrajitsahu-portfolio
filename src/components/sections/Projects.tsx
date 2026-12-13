"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { GithubAchievements } from "@/components/projects/GithubAchievements";
import { ProjectDrawer } from "@/components/projects/ProjectDrawer";
import { ProjectStack } from "@/components/projects/ProjectStack";
import { GithubProfile } from "@/components/projects/GithubProfile";
import { RepoCard } from "@/components/projects/RepoCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusDot } from "@/components/ui/StatusDot";
import { githubSettings } from "@/data/portfolio";
import type { Row } from "@/lib/content-schema";
import type { GitHubData } from "@/lib/github";

const filters = [
  { id: "all", label: "All" },
  { id: "featured", label: "Featured Work" },
  { id: "github", label: "GitHub Live" },
  { id: "ai-fullstack", label: "AI & Full-Stack" },
  { id: "backend-cloud", label: "Backend & Cloud" },
] as const;

type Filter = (typeof filters)[number]["id"];

const item = {
  layout: true,
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  exit: { opacity: 0, scale: 0.96 },
  viewport: { once: true, amount: 0.15 },
  transition: { type: "spring", stiffness: 260, damping: 30 },
} as const;

export function Projects({
  featured,
  repos,
  live,
  achievements,
  profile,
}: GitHubData & { featured: Row<"featured_projects">[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [showAll, setShowAll] = useState(false);
  const [open, setOpen] = useState<Row<"featured_projects"> | null>(null);

  function select(id: Filter) {
    const isCategory = id === "ai-fullstack" || id === "backend-cloud";
    return {
      featured:
        id === "github"
          ? []
          : featured.filter((p) => !isCategory || p.categories.includes(id)),
      repos:
        id === "featured" ? [] : repos.filter((r) => !isCategory || r.categories.includes(id)),
    };
  }

  const selected = select(filter);
  const visibleRepos = showAll ? selected.repos : selected.repos.slice(0, githubSettings.initialCount);
  const hiddenCount = selected.repos.length - githubSettings.initialCount;

  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24">
      <SectionHeading id="projects-title" lines={["RECENT", "PROJECTS"]} />

      <Reveal className="mt-8">
        <div
          role="group"
          aria-label="Filter projects"
          className="-mx-5 flex [scrollbar-width:none] gap-1 overflow-x-auto px-5 sm:mx-0 sm:w-fit sm:max-w-full sm:rounded-full sm:border sm:border-line sm:bg-surface sm:p-1"
        >
          {filters.map(({ id, label }) => {
            const active = filter === id;
            const count = select(id).featured.length + select(id).repos.length;
            return (
              <motion.button
                key={id}
                type="button"
                whileTap={{ scale: 0.94, y: 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                aria-pressed={active}
                onClick={() => {
                  setFilter(id);
                  setShowAll(false);
                }}
                className={`relative h-11 shrink-0 rounded-full px-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors ${
                  active ? "text-ink" : "text-muted hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeFilter"
                    className="absolute inset-0 rounded-full bg-white tactile"
                    transition={{ type: "spring", stiffness: 450, damping: 34 }}
                  />
                )}
                <span className="relative">
                  {label}
                  <span className="ml-1.5 font-mono text-[11px] font-normal opacity-70">{count}</span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </Reveal>

      {selected.featured.length > 0 && (
        // Keyed so each filter starts a fresh stack with its own scroll range.
        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          data-reveal
          className="mt-6"
        >
          <ProjectStack projects={selected.featured} onOpen={setOpen} />
        </motion.div>
      )}

      {selected.repos.length > 0 && (
        <motion.div layout="position" className={selected.featured.length ? "mt-12" : ""}>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h3 className="display text-2xl font-bold">From my GitHub</h3>
            <p className="inline-flex items-center gap-2 rounded-full border border-purple/50 bg-purple/15 px-3 py-1.5 text-xs font-medium">
              <StatusDot accent="purple" pulse={live} />
              {live ? "Live, synced hourly" : "Showing saved copy"}
            </p>
          </div>
          {filter !== "ai-fullstack" && filter !== "backend-cloud" && (
            <div className="mb-5 space-y-3">
              <GithubProfile profile={profile} />
              <GithubAchievements achievements={achievements} />
            </div>
          )}
          <div className="relative grid gap-4 sm:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleRepos.map((repo) => (
                <motion.div key={repo.name} data-reveal {...item}>
                  <RepoCard repo={repo} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <motion.div layout="position" className="mt-6 flex flex-wrap gap-3">
            {hiddenCount > 0 && (
              <Button variant="outline" onClick={() => setShowAll(!showAll)}>
                {showAll ? "Show fewer" : `Show ${hiddenCount} more`}
              </Button>
            )}
            <Button
              variant="outline"
              href={`https://github.com/${githubSettings.username}`}
              external
              cursor="github"
              cursorColor="purple"
              arrow="diagonal"
            >
              GitHub profile
            </Button>
          </motion.div>
        </motion.div>
      )}

      <AnimatePresence>
        {open && <ProjectDrawer key={open.id} project={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
}
