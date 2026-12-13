# Indrajit Sahu - Portfolio

Single-page portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion and Lucide.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Editing

All content lives in `src/data/portfolio.ts`.

| To change | Do this |
| --- | --- |
| Photo | Save it as `public/images/profile.jpg`, set `profile.photo` to `/images/profile.jpg` |
| Resume | Replace `public/resume.pdf` |
| Social links | `socials` |
| Years of experience | Automatic, counted from `experienceStartDate` |
| GitHub achievements | Automatic; `githubAchievements` is the fallback, `achievementDescriptions` the text |
| Footer note | `footer.doodle` |
| Privacy / Terms text | `legal` |
| New pages | Link to them with `<TransitionLink href="/...">` to get the curtain transition |
| Cursor / tap badge | `data-cursor-type` + `data-cursor-color` on an element, or `cursor` + `cursorColor` on `Button`. Types live in `src/components/ui/CursorBadge.tsx` |
| Featured project | Add to `featuredProjects` (previews live in `src/components/projects/ProjectPreview.tsx`) |
| GitHub overrides | `githubSettings`: `hidden`, `pinned`, `descriptions` |
| Contact form | Set `contact.formEndpoint` to a Formspree URL to send directly instead of via mailto |

## GitHub sync

`src/lib/github.ts` refreshes hourly (ISR): public repos, profile stats, and achievements read from the public achievements page. Forks, archived and empty repos are skipped. Each source falls back on its own, to `src/data/github-snapshot.json` for repos and `githubAchievements` for badges.

## Environment variables (optional)

- `NEXT_PUBLIC_SITE_URL`: canonical URL once you have a custom domain
- `GITHUB_TOKEN`: raises the GitHub API rate limit (no scopes needed)
