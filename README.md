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
| GitHub achievements | `githubAchievements` |
| Footer note | `footer.doodle` |
| Cursor label | `data-cursor="..."` on an element, or the `cursor` prop on `Button` |
| Featured project | Add to `featuredProjects` (previews live in `src/components/projects/ProjectPreview.tsx`) |
| Hidden GitHub repos | `githubSettings.exclude` |
| Contact form | Set `contact.formEndpoint` to a Formspree URL to send directly instead of via mailto |

## GitHub sync

`src/lib/github.ts` fetches public repos server-side and refreshes hourly (ISR). Forks, empty repos and repos without a description are skipped. If GitHub is unreachable, `src/data/github-snapshot.json` is shown instead.

## Environment variables (optional)

- `NEXT_PUBLIC_SITE_URL`: canonical URL once you have a custom domain
- `GITHUB_TOKEN`: raises the GitHub API rate limit (no scopes needed)
