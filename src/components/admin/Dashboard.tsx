"use client";

import { ExternalLink, LogOut } from "lucide-react";
import { useState, useTransition, type ReactNode } from "react";
import { saveItem, signOut } from "@/app/admin-indrajit/actions";
import type { Content, Row } from "@/lib/content-schema";
import { getYearsOfExperience } from "@/lib/experience";
import { FieldInput } from "./FieldInput";
import { profileFields } from "./fields-config";
import { GithubTab, type RepoInfo } from "./GithubTab";
import { ListEditor } from "./ListEditor";
import { AdminButton, ToastProvider, useToast } from "./ui";
import { UploadBox } from "./UploadBox";

function ProfileTab({ initial }: { initial: Row<"site_profile"> }) {
  const toast = useToast();
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [error, setError] = useState("");
  const [saving, startSaving] = useTransition();
  const changed = JSON.stringify(saved) !== JSON.stringify(draft);
  const years = getYearsOfExperience(draft.experience_start_date);

  function save() {
    startSaving(async () => {
      const result = await saveItem("site_profile", draft);
      setError(result.ok ? "" : result.error);
      if (!result.ok) return toast({ text: result.error, bad: true });
      setSaved(draft);
      toast({ text: "Saved & Published!" });
    });
  }

  // Uploads publish themselves, so they count as saved.
  function uploaded(field: "resume_url" | "profile_image_url", url: string) {
    setSaved((current) => ({ ...current, [field]: url }));
    setDraft((current) => ({ ...current, [field]: url }));
  }

  return (
    <>
      <section aria-label="Files" className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-white/10 bg-surface p-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="display text-xl font-bold">Resume</h2>
            <a href={saved.resume_url} target="_blank" rel="noreferrer" className="text-sm text-muted underline hover:text-white">
              Open current
            </a>
          </div>
          <UploadBox kind="resume" label="Upload or drop a new resume" onDone={(url) => uploaded("resume_url", url)} />
        </div>
        <div className="space-y-3 rounded-2xl border border-white/10 bg-surface p-4">
          <h2 className="display text-xl font-bold">Profile photo</h2>
          <div className="grid grid-cols-[auto_1fr] gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- small admin preview */}
            <img src={saved.profile_image_url} alt="Current profile" className="h-30 w-25 rounded-xl bg-orange object-cover" />
            <UploadBox kind="photo" label="Upload or drop a photo" onDone={(url) => uploaded("profile_image_url", url)} />
          </div>
        </div>
      </section>
      <section aria-label="Profile" className="rounded-2xl border border-white/10 bg-surface p-4 sm:p-5">
        <h2 className="display text-2xl font-bold">Profile</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {profileFields.map((field) => (
            <FieldInput
              key={field.name}
              field={field}
              value={draft[field.name]}
              onChange={(value) => setDraft((current) => ({ ...current, [field.name]: value }))}
              note={
                field.name === "experience_start_date" && Number.isFinite(years)
                  ? `Shown as ${years.toFixed(1)}+ years`
                  : undefined
              }
            />
          ))}
        </div>
        {error && (
          <p role="alert" className="mt-5 text-sm text-red first-letter:uppercase">
            {error}
          </p>
        )}
        <div className="mt-6 flex gap-2">
          <AdminButton look="primary" disabled={!changed || saving} onClick={save}>
            {saving ? "Saving..." : "Save & publish"}
          </AdminButton>
          {changed && (
            <AdminButton look="quiet" disabled={saving} onClick={() => setDraft(saved)}>
              Undo changes
            </AdminButton>
          )}
        </div>
      </section>
    </>
  );
}

export function Dashboard({ content, repos }: { content: Content; repos: RepoInfo[] }) {
  const [active, setActive] = useState("Profile");

  const tabs: Record<string, ReactNode> = {
    Profile: <ProfileTab initial={content.site_profile} />,
    "Hero & Bento": (
      <>
        <ListEditor table="hero_stats" rows={content.hero_stats} />
        <ListEditor table="bento_cards" rows={content.bento_cards} />
      </>
    ),
    Projects: <ListEditor table="featured_projects" rows={content.featured_projects} />,
    GitHub: (
      <>
        <GithubTab repos={repos} overrides={content.github_repo_overrides} />
        <ListEditor table="github_achievements" rows={content.github_achievements} />
      </>
    ),
    Experience: <ListEditor table="experiences" rows={content.experiences} />,
    Skills: <ListEditor table="skill_categories" rows={content.skill_categories} />,
    Credentials: (
      <>
        <ListEditor table="impact_cards" rows={content.impact_cards} />
        <ListEditor table="certifications" rows={content.certifications} />
        <ListEditor table="education" rows={content.education} />
      </>
    ),
    Links: <ListEditor table="social_links" rows={content.social_links} />,
  };

  return (
    <ToastProvider>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-page/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 pt-3 sm:px-6">
          <h1 className="display text-xl">Portfolio admin</h1>
          <div className="flex gap-2">
            <a
              href="/"
              target="_blank"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 bg-raised px-3.5 text-sm font-semibold hover:border-white/40"
            >
              Open site <ExternalLink aria-hidden className="size-4" />
            </a>
            <form action={signOut}>
              <AdminButton type="submit" look="quiet">
                <LogOut aria-hidden className="size-4" />
                <span className="sr-only sm:not-sr-only">Sign out</span>
              </AdminButton>
            </form>
          </div>
        </div>
        <nav aria-label="Admin sections" className="mx-auto max-w-5xl overflow-x-auto px-4 py-2 sm:px-6">
          <ul className="flex gap-1">
            {Object.keys(tabs).map((name) => (
              <li key={name}>
                <button
                  type="button"
                  aria-current={active === name ? "page" : undefined}
                  onClick={() => {
                    setActive(name);
                    window.scrollTo({ top: 0, behavior: "instant" });
                  }}
                  className={`h-10 rounded-lg px-3 text-sm font-semibold whitespace-nowrap transition-colors ${
                    active === name ? "bg-white text-ink" : "text-muted hover:text-white"
                  }`}
                >
                  {name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-4 pt-8 pb-28 sm:px-6">
        {/* Every tab stays mounted, so unsaved edits survive switching between them. */}
        {Object.entries(tabs).map(([name, tab]) => (
          <div key={name} hidden={active !== name} className="space-y-10">
            {tab}
          </div>
        ))}
      </main>
    </ToastProvider>
  );
}
