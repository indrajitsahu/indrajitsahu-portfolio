# Indrajit Sahu - Portfolio

Single-page portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion and Lucide.

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```

## Editing

Content is edited at `/admin-indrajit`, stored in Supabase and published on save. Setup: [ADMIN_SETUP.md](ADMIN_SETUP.md).

Without Supabase the site uses `src/data/portfolio.ts`, described below. `src/data/default-content.ts` maps it to the database tables.

Adding a field takes four edits: `supabase/schema.sql`, `src/lib/content-schema.ts`, `src/data/default-content.ts` and `src/components/admin/fields-config.ts`.

| To change | Do this |
| --- | --- |
| Photo | Replace `public/images/profile.png` with a transparent cutout, or change `profile.photo` |
| Resume | Replace `public/resume.pdf` |
| Social links | `socials` |
| Years of experience | Automatic, counted from `experienceStartDate` |
| GitHub achievements | `githubAchievements`, with text from `achievementDescriptions` |
| Footer note | `footer.doodle` |
| Privacy / Terms text | `legal` |
| New pages | Link to them with `<TransitionLink href="/...">` to get the curtain transition |
| Cursor / tap badge | `data-cursor-type` + `data-cursor-color` on an element, or `cursor` + `cursorColor` on `Button`. Types live in `src/components/ui/CursorBadge.tsx` |
| Featured project | Add to `featuredProjects` (previews live in `src/components/projects/ProjectPreview.tsx`) |
| GitHub overrides | `githubSettings`: `hidden`, `pinned`, `descriptions` |
| Contact form | Set `contact.formEndpoint` to a Formspree URL to send directly instead of via mailto |

## GitHub sync

`src/lib/github.ts` refreshes hourly (ISR): public repos, profile stats, and achievements read from the public achievements page. Forks, archived and empty repos are skipped. If GitHub is unreachable, repos come from `src/data/github-snapshot.json`. Which repos and achievements show is set in the admin; tiers and badge images come from GitHub.

## Environment variables (optional)

All are listed in `.env.example`.
