import "server-only";
import type { IconNode } from "@/components/ui/Icon";
import {
  achievementDescriptions,
  githubSettings,
  type ProjectCategory,
} from "@/data/portfolio";
import snapshot from "@/data/github-snapshot.json";
import type { ColorPreset, Row } from "./content-schema";
import type { WithIcon } from "./portfolio-loader";

export interface Repo {
  name: string;
  title: string;
  description: string;
  language: string | null;
  stars: number;
  updated: string;
  url: string;
  demo: string | null;
  topics: string[];
  categories: ProjectCategory[];
}

export interface Achievement {
  name: string;
  /** GitHub's multiplier, such as "x2". Empty for the base level. */
  tier: string;
  description: string;
  /** GitHub's badge artwork, or null to show an icon. */
  image: string | null;
  icon: IconNode | null;
  accent: ColorPreset;
  url: string;
}

export interface GitHubProfile {
  username: string;
  avatar: string | null;
  bio: string | null;
  /** Null when GitHub was unreachable. */
  followers: number | null;
  publicRepos: number | null;
  stars: number;
  languages: string[];
}

export interface GitHubData {
  repos: Repo[];
  achievements: Achievement[];
  profile: GitHubProfile;
  /** False when GitHub was unreachable and the bundled snapshot is shown. */
  live: boolean;
}

export interface ApiRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  html_url: string;
  homepage: string | null;
  topics?: string[];
  fork: boolean;
  archived: boolean;
  size: number;
}

interface ApiUser {
  avatar_url: string;
  bio: string | null;
  followers: number;
  public_repos: number;
}

const FULLSTACK_LANGUAGES = ["TypeScript", "JavaScript", "HTML", "CSS", "Python"];
const BACKEND_LANGUAGES = ["C#", "Go", "TSQL"];
const BACKEND_TOPIC = /server|database|socket|rest-api|crud|azure|aws|docker/;

function categorize(repo: ApiRepo): ProjectCategory[] {
  const categories: ProjectCategory[] = [];
  const language = repo.language ?? "";
  if (FULLSTACK_LANGUAGES.includes(language)) categories.push("ai-fullstack");
  if (
    BACKEND_LANGUAGES.includes(language) ||
    repo.topics?.some((topic) => BACKEND_TOPIC.test(topic))
  ) {
    categories.push("backend-cloud");
  }
  return categories;
}

function demoUrl(homepage: string | null): string | null {
  if (!homepage || !/^https?:\/\//.test(homepage) || !URL.canParse(homepage)) return null;
  const { hostname } = new URL(homepage);
  const hidden = [...githubSettings.deadDemoHosts, "github.com"];
  return hidden.some((host) => hostname === host || hostname.endsWith(`.${host}`))
    ? null
    : homepage;
}

const updatedFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

type RepoOverride = Row<"github_repo_overrides">;

/** Pinned first, then your saved order, then the latest push. */
export function sortRepos(data: ApiRepo[], overrides: RepoOverride[]): ApiRepo[] {
  const saved = new Map(overrides.map((override) => [override.repo_name, override]));
  const pin = (name: string) => (saved.get(name)?.is_pinned ? 0 : 1);
  const order = (name: string) => saved.get(name)?.sort_order ?? Number.MAX_SAFE_INTEGER;
  return [...data].sort(
    (a, b) =>
      pin(a.name) - pin(b.name) ||
      order(a.name) - order(b.name) ||
      b.pushed_at.localeCompare(a.pushed_at),
  );
}

/** Forks, archived and empty repos stay hidden unless an override shows them. */
export const isRepoHidden = (repo: ApiRepo, override?: RepoOverride) =>
  override?.is_hidden ?? (repo.fork || repo.archived || repo.size === 0);

function toRepos(data: ApiRepo[], overrides: RepoOverride[]): Repo[] {
  const saved = new Map(overrides.map((override) => [override.repo_name, override]));
  return sortRepos(data, overrides)
    .filter((repo) => !isRepoHidden(repo, saved.get(repo.name)))
    .map((repo) => ({
      name: repo.name,
      title:
        saved.get(repo.name)?.custom_title ||
        repo.name.replace(/[-_]+/g, " ").replace(/\b[a-z]/g, (c) => c.toUpperCase()),
      description: saved.get(repo.name)?.custom_description || repo.description || "",
      language: repo.language,
      stars: repo.stargazers_count,
      updated: updatedFormat.format(new Date(repo.pushed_at)),
      url: repo.html_url,
      demo: demoUrl(repo.homepage),
      topics: repo.topics ?? [],
      categories: categorize(repo),
    }));
}

const caching = (fresh: boolean): RequestInit =>
  fresh ? { cache: "no-store" } : { next: { revalidate: 3600 } };

async function fetchApi<T>(path: string, fresh: boolean): Promise<T> {
  const response = await fetch(`https://api.github.com/${path}`, {
    ...caching(fresh),
    headers: {
      Accept: "application/vnd.github+json",
      ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
    },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub API responded ${response.status}`);
  return response.json();
}

/** Logs the failure and returns null, so each source falls back on its own. */
async function orNull<T>(promise: Promise<T>): Promise<T | null> {
  try {
    return await promise;
  } catch (error) {
    console.warn("GitHub sync failed, using saved data:", error);
    return null;
  }
}

type LiveAchievement = Pick<Achievement, "name" | "tier" | "image" | "url">;

const achievementsPage = `https://github.com/${githubSettings.username}?tab=achievements`;

/** GitHub has no achievements API, so this reads the public achievements page. */
async function scrapeAchievements(fresh: boolean): Promise<LiveAchievement[]> {
  const response = await fetch(achievementsPage, {
    ...caching(fresh),
    headers: { "User-Agent": "Mozilla/5.0 (compatible; portfolio)", Accept: "text/html" },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`GitHub achievements responded ${response.status}`);
  // One <details data-achievement-slug="..."> card per badge.
  const cards = (await response.text()).split('data-achievement-slug="').slice(1);
  const achievements = cards.flatMap((card) => {
    const name = card.match(/alt="Achievement: ([^"]+)"/)?.[1];
    if (!name) return [];
    const slug = card.match(/^[\w-]+/)?.[0];
    return {
      name,
      tier: card.match(/achievement-tier-label[^>]*>\s*(x\d+)/)?.[1] ?? "",
      image: card.match(/src="(https:\/\/github\.githubassets\.com\/[^"]+)"/)?.[1] ?? null,
      url: `https://github.com/${githubSettings.username}?achievement=${slug}&tab=achievements`,
    };
  });
  if (!achievements.length) throw new Error("No achievements found on the GitHub page");
  return achievements;
}

interface RawGitHub {
  repos: ApiRepo[] | null;
  user: ApiUser | null;
  achievements: LiveAchievement[] | null;
}

// Every admin save rebuilds the page. Keeping the last answer for an hour stops a round of
// edits from using up GitHub's 60 requests per hour.
let memo: { at: number; data: RawGitHub } | null = null;

/** Raw GitHub data. Pass fresh to skip the saved copy. */
export async function fetchGitHub(fresh = false): Promise<RawGitHub> {
  if (!fresh && memo && Date.now() - memo.at < 3_600_000) return memo.data;
  const { username } = githubSettings;
  const [repos, user, achievements] = await Promise.all([
    orNull(fetchApi<ApiRepo[]>(`users/${username}/repos?sort=updated&per_page=100`, fresh)),
    orNull(fetchApi<ApiUser>(`users/${username}`, fresh)),
    orNull(scrapeAchievements(fresh)),
  ]);
  const data = { repos, user, achievements };
  if (repos && user && achievements) memo = { at: Date.now(), data };
  return data;
}

/** Saved achievements decide what shows. Live data fills in an empty tier or badge image. */
function toAchievements(
  saved: WithIcon<Row<"github_achievements">>[],
  live: LiveAchievement[] | null,
): Achievement[] {
  return saved.map((row) => {
    const match = live?.find((achievement) => achievement.name === row.title);
    return {
      name: row.title,
      tier: row.tier || (match?.tier ?? ""),
      description:
        row.description || (achievementDescriptions[row.title] ?? "Earned for activity on GitHub."),
      image: row.badge_url || (match?.image ?? null),
      icon: row.icon,
      accent: row.color_preset,
      url: match?.url ?? achievementsPage,
    };
  });
}

function topLanguages(repos: ApiRepo[]): string[] {
  const counts = new Map<string, number>();
  for (const { language } of repos) {
    if (language) counts.set(language, (counts.get(language) ?? 0) + 1);
  }
  return [...counts]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([language]) => language);
}

/**
 * Repos, profile stats and achievements, refreshed hourly through ISR.
 * Set GITHUB_TOKEN (optional, no scopes needed) to raise the API rate limit.
 */
export async function getGitHubData(
  overrides: RepoOverride[],
  achievements: WithIcon<Row<"github_achievements">>[],
): Promise<GitHubData> {
  const raw = await fetchGitHub();
  const repos = raw.repos ?? (snapshot as ApiRepo[]);
  const own = repos.filter((repo) => !repo.fork);

  return {
    repos: toRepos(repos, overrides),
    achievements: toAchievements(achievements, raw.achievements),
    profile: {
      username: githubSettings.username,
      avatar: raw.user?.avatar_url ?? null,
      bio: raw.user?.bio ?? null,
      followers: raw.user?.followers ?? null,
      publicRepos: raw.user?.public_repos ?? null,
      stars: own.reduce((total, repo) => total + repo.stargazers_count, 0),
      languages: topLanguages(own),
    },
    live: raw.repos !== null,
  };
}
