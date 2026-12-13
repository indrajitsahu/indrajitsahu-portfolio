import {
  achievementDescriptions,
  githubAchievements,
  githubSettings,
  type ProjectCategory,
} from "@/data/portfolio";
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

export interface Achievement {
  name: string;
  /** GitHub's multiplier, such as "x2". Empty for the base level. */
  tier: string;
  description: string;
  /** GitHub's badge artwork, or null to show an icon. */
  image: string | null;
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

/** Settings from portfolio.ts are layered on here: hidden, pinned and custom descriptions. */
function toRepos(data: ApiRepo[]): Repo[] {
  const { hidden, pinned, descriptions } = githubSettings;
  const rank = (name: string) => (pinned.includes(name) ? pinned.indexOf(name) : pinned.length);
  return [...data]
    .sort((a, b) => rank(a.name) - rank(b.name) || b.pushed_at.localeCompare(a.pushed_at))
    .filter(
      (repo) =>
        !repo.fork &&
        !repo.archived &&
        repo.size > 0 &&
        !hidden.includes(repo.name),
    )
    .map((repo) => ({
      name: repo.name,
      title: repo.name.replace(/[-_]+/g, " ").replace(/\b[a-z]/g, (c) => c.toUpperCase()),
      description: descriptions[repo.name] ?? repo.description ?? "",
      language: repo.language,
      stars: repo.stargazers_count,
      updated: updatedFormat.format(new Date(repo.pushed_at)),
      url: repo.html_url,
      demo: demoUrl(repo.homepage),
      topics: repo.topics ?? [],
      categories: categorize(repo),
    }));
}

const HOURLY = { next: { revalidate: 3600 } };

async function fetchApi<T>(path: string): Promise<T> {
  const response = await fetch(`https://api.github.com/${path}`, {
    ...HOURLY,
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

const describe = (name: string) =>
  achievementDescriptions[name] ?? "Earned for activity on GitHub.";

/**
 * GitHub has no achievements API, so this reads the public achievements page.
 * Falls back to githubAchievements in portfolio.ts if the page fails or changes.
 */
export async function fetchGitHubAchievements(
  username: string = githubSettings.username,
): Promise<Achievement[]> {
  const page = `https://github.com/${username}?tab=achievements`;

  async function scrape(): Promise<Achievement[]> {
    const response = await fetch(page, {
      ...HOURLY,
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
        description: describe(name),
        image: card.match(/src="(https:\/\/github\.githubassets\.com\/[^"]+)"/)?.[1] ?? null,
        url: `https://github.com/${username}?achievement=${slug}&tab=achievements`,
      };
    });
    if (!achievements.length) throw new Error("No achievements found on the GitHub page");
    return achievements;
  }

  return (
    (await orNull(scrape())) ??
    githubAchievements.map(({ name, tier }) => ({
      name,
      tier,
      description: describe(name),
      image: null,
      url: page,
    }))
  );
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
export async function getGitHubData(): Promise<GitHubData> {
  const { username } = githubSettings;
  const [liveRepos, user, achievements] = await Promise.all([
    orNull(fetchApi<ApiRepo[]>(`users/${username}/repos?sort=updated&per_page=100`)),
    orNull(fetchApi<ApiUser>(`users/${username}`)),
    fetchGitHubAchievements(username),
  ]);
  const repos = liveRepos ?? (snapshot as ApiRepo[]);
  const own = repos.filter((repo) => !repo.fork);

  return {
    repos: toRepos(repos),
    achievements,
    profile: {
      username,
      avatar: user?.avatar_url ?? null,
      bio: user?.bio ?? null,
      followers: user?.followers ?? null,
      publicRepos: user?.public_repos ?? null,
      stars: own.reduce((total, repo) => total + repo.stargazers_count, 0),
      languages: topLanguages(own),
    },
    live: liveRepos !== null,
  };
}
