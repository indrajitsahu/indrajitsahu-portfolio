import { githubSettings, type ProjectCategory } from "@/data/portfolio";
import snapshot from "@/data/github-snapshot.json";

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

export interface RepoResult {
  repos: Repo[];
  /** False when GitHub was unreachable and the bundled snapshot is shown. */
  live: boolean;
}

interface ApiRepo {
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

function toRepos(data: ApiRepo[]): Repo[] {
  return [...data]
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
    .filter(
      (repo) =>
        !repo.fork &&
        !repo.archived &&
        repo.size > 0 &&
        repo.description &&
        !githubSettings.exclude.includes(repo.name),
    )
    .map((repo) => ({
      name: repo.name,
      title: repo.name.replace(/[-_]+/g, " ").replace(/\b[a-z]/g, (c) => c.toUpperCase()),
      description: repo.description ?? "",
      language: repo.language,
      stars: repo.stargazers_count,
      updated: updatedFormat.format(new Date(repo.pushed_at)),
      url: repo.html_url,
      demo: demoUrl(repo.homepage),
      topics: repo.topics ?? [],
      categories: categorize(repo),
    }));
}

/**
 * Public repos, refreshed hourly through ISR. Set GITHUB_TOKEN (optional, no
 * scopes needed) to raise the API rate limit.
 */
export async function getRepos(): Promise<RepoResult> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${githubSettings.username}/repos?sort=updated&per_page=100`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          ...(process.env.GITHUB_TOKEN && {
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          }),
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(8000),
      },
    );
    if (!response.ok) throw new Error(`GitHub API responded ${response.status}`);
    return { repos: toRepos((await response.json()) as ApiRepo[]), live: true };
  } catch (error) {
    console.warn("GitHub fetch failed, using bundled snapshot:", error);
    return { repos: toRepos(snapshot as ApiRepo[]), live: false };
  }
}
