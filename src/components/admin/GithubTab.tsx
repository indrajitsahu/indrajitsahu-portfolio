"use client";

import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Pin, RefreshCw } from "lucide-react";
import { useState, useTransition } from "react";
import { refreshGitHub, saveRepoOverrides } from "@/app/admin-indrajit/actions";
import type { Row } from "@/lib/content-schema";
import { AdminButton, inputClass, useToast } from "./ui";

type Override = Row<"github_repo_overrides">;

export interface RepoInfo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  size: number;
}

interface Item {
  repo: RepoInfo;
  override: Override;
}

/** Same rules as lib/github.ts: pinned first, then saved order, then the latest push. */
function merge(repos: RepoInfo[], overrides: Override[]): Item[] {
  const last = Number.MAX_SAFE_INTEGER;
  return repos
    .map((repo) => ({
      repo,
      override: overrides.find((override) => override.repo_name === repo.name) ?? {
        repo_name: repo.name,
        custom_title: "",
        custom_description: "",
        is_hidden: repo.fork || repo.archived || repo.size === 0,
        is_pinned: false,
        sort_order: null,
      },
    }))
    .sort(
      (a, b) =>
        Number(b.override.is_pinned) - Number(a.override.is_pinned) ||
        (a.override.sort_order ?? last) - (b.override.sort_order ?? last) ||
        b.repo.pushed_at.localeCompare(a.repo.pushed_at),
    );
}

function RepoText({ item, busy, onSave }: { item: Item; busy: boolean; onSave: (override: Override) => void }) {
  const [draft, setDraft] = useState(item.override);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        // Only the texts come from here. Toggles may have changed while this was open.
        const { custom_title, custom_description } = draft;
        onSave({ ...item.override, custom_title, custom_description });
      }}
      className="grid gap-3 border-t border-white/10 p-4 text-sm font-medium"
    >
      <label className="space-y-1.5">
        <span className="block">Display title</span>
        <input
          value={draft.custom_title}
          placeholder={item.repo.name}
          onChange={(event) => setDraft({ ...draft, custom_title: event.target.value })}
          className={inputClass}
        />
      </label>
      <label className="space-y-1.5">
        <span className="block">Display description</span>
        <textarea
          rows={2}
          value={draft.custom_description}
          placeholder={item.repo.description ?? "No description on GitHub"}
          onChange={(event) => setDraft({ ...draft, custom_description: event.target.value })}
          className={inputClass}
        />
      </label>
      <AdminButton type="submit" look="primary" disabled={busy} className="justify-self-start">
        Save & publish
      </AdminButton>
    </form>
  );
}

export function GithubTab({ repos, overrides }: { repos: RepoInfo[]; overrides: Override[] }) {
  const toast = useToast();
  const [items, setItems] = useState(() => merge(repos, overrides));
  const [editing, setEditing] = useState<string | null>(null);
  const [busy, startChange] = useTransition();

  function save(next: Item[], changed: Override[]) {
    const before = items;
    setItems(next);
    startChange(async () => {
      const result = await saveRepoOverrides(changed);
      if (result.ok) return toast({ text: "Saved & Published!" });
      setItems(before);
      toast({ text: result.error, bad: true });
    });
  }

  function update(override: Override) {
    const next = items.map((item) =>
      item.override.repo_name === override.repo_name ? { ...item, override } : item,
    );
    save(
      merge(next.map((item) => item.repo), next.map((item) => item.override)),
      [override],
    );
  }

  // Order covers the whole list, so every repo gets a position.
  function move(from: number, step: -1 | 1) {
    const next = [...items];
    [next[from], next[from + step]] = [next[from + step], next[from]];
    const ordered = next.map((item, i) => ({ ...item, override: { ...item.override, sort_order: i } }));
    save(ordered, ordered.map((item) => item.override));
  }

  function refresh() {
    startChange(async () => {
      const result = await refreshGitHub();
      if (!result.ok) return toast({ text: result.error, bad: true });
      setItems(merge(result.data.repos!, items.map((item) => item.override)));
      toast({ text: `${result.data.repos!.length} repos synced from GitHub` });
    });
  }

  return (
    <section aria-label="Repositories">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="display text-2xl font-bold">Repositories</h2>
          <p className="mt-1 max-w-[60ch] text-sm text-muted">
            New repos appear on the site within an hour. Forks, archived and empty ones stay hidden until
            you show them. Pinned repos come first.
          </p>
        </div>
        <AdminButton disabled={busy} onClick={refresh}>
          <RefreshCw aria-hidden className={`size-4 ${busy ? "animate-spin" : ""}`} /> Refresh from GitHub
        </AdminButton>
      </div>
      <ol className="space-y-2.5">
        {items.map((item, i) => {
          const { repo, override } = item;
          const { is_hidden, is_pinned } = override;
          const samePins = (other?: Item) => other?.override.is_pinned === is_pinned;
          const note = repo.fork ? "Fork" : repo.archived ? "Archived" : repo.size === 0 ? "Empty" : "";
          return (
            <li key={repo.name} className="rounded-2xl border border-white/10 bg-surface">
              <div className="flex flex-wrap items-center gap-1 p-2 sm:flex-nowrap sm:p-3">
                <AdminButton square look="quiet" aria-label={`Move ${repo.name} up`} disabled={busy || !samePins(items[i - 1])} onClick={() => move(i, -1)}>
                  <ArrowUp aria-hidden className="size-4" />
                </AdminButton>
                <AdminButton square look="quiet" aria-label={`Move ${repo.name} down`} disabled={busy || !samePins(items[i + 1])} onClick={() => move(i, 1)}>
                  <ArrowDown aria-hidden className="size-4" />
                </AdminButton>
                <div className={`min-w-0 flex-1 basis-52 px-2 ${is_hidden ? "opacity-50" : ""}`}>
                  <p className="truncate font-semibold">{override.custom_title || repo.name}</p>
                  <p className="truncate text-xs text-muted">
                    {[note, repo.language, override.custom_description || repo.description]
                      .filter(Boolean)
                      .join(" / ")}
                  </p>
                </div>
                <AdminButton square look="quiet" aria-label={`Edit text of ${repo.name}`} aria-expanded={editing === repo.name} onClick={() => setEditing(editing === repo.name ? null : repo.name)}>
                  <Pencil aria-hidden className="size-4" />
                </AdminButton>
                <AdminButton
                  look={is_pinned ? "primary" : "plain"}
                  aria-pressed={is_pinned}
                  aria-label={`Pin ${repo.name}`}
                  disabled={busy}
                  onClick={() => update({ ...override, is_pinned: !is_pinned })}
                >
                  <Pin aria-hidden className="size-4" /> {is_pinned ? "Pinned" : "Pin"}
                </AdminButton>
                <AdminButton
                  aria-pressed={!is_hidden}
                  aria-label={`Show ${repo.name} on the site`}
                  disabled={busy}
                  className="w-28"
                  onClick={() => update({ ...override, is_hidden: !is_hidden })}
                >
                  {is_hidden ? <EyeOff aria-hidden className="size-4" /> : <Eye aria-hidden className="size-4" />}
                  {is_hidden ? "Hidden" : "Shown"}
                </AdminButton>
              </div>
              {editing === repo.name && <RepoText item={item} busy={busy} onSave={update} />}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
