import Image from "next/image";
import { languageColors } from "@/lib/accent";
import type { GitHubProfile } from "@/lib/github";

export function GithubProfile({ profile }: { profile: GitHubProfile }) {
  const { username, avatar, bio, followers, publicRepos, stars, languages } = profile;
  const stats = [
    { label: "Public repos", value: publicRepos },
    { label: "Stars earned", value: stars },
    { label: "Followers", value: followers },
  ].filter((stat) => stat.value !== null);

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <div className="flex min-w-0 items-center gap-3.5">
        {avatar && (
          <Image src={avatar} alt="" width={52} height={52} className="shrink-0 rounded-full" />
        )}
        <div className="min-w-0">
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noreferrer"
            data-cursor-type="github"
            data-cursor-color="purple"
            className="font-semibold hover:underline"
          >
            @{username}
          </a>
          {bio && <p className="mt-0.5 text-sm text-muted">{bio}</p>}
          <ul aria-label="Top languages" className="mt-2 flex flex-wrap gap-x-3.5 gap-y-1 text-xs">
            {languages.map((language) => (
              <li key={language} className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden
                  className="size-2.5 rounded-full"
                  style={{ background: languageColors[language] ?? "#9a9aa6" }}
                />
                {language}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <dl className="flex gap-x-7">
        {stats.map(({ label, value }) => (
          <div key={label} className="flex flex-col">
            <dt className="mt-1 text-xs text-muted">{label}</dt>
            <dd className="display order-first text-3xl leading-none">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
