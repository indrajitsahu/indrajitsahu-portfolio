# Admin setup

Takes about 10 minutes. Until it is done, the site shows the content in `src/data/portfolio.ts` and nothing breaks.

## 1. Create the database

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste all of `supabase/schema.sql`, and run it.
3. In a new query, paste all of `supabase/seed.sql`, and run it. This loads your current content.

To use a different admin email, change it in `is_admin()` at the top of `schema.sql` before running it, and use the same address in every step below.

## 2. Lock down sign-in

1. **Authentication > Users > Add user > Create new user**. Enter `indrajit93388@gmail.com` and a long, unique password, and tick **Auto Confirm User**.
2. **Authentication > Sign In / Providers**: turn off **Allow new users to sign up**.
3. On the same page, under **Email**, set the minimum password length to 12.

Create your user before you turn sign-ups off.

## 3. Allow the password reset link

**Authentication > URL Configuration**:

- **Site URL**: your live address, such as `https://your-domain.com`
- **Redirect URLs**: add both
  - `https://your-domain.com/admin-indrajit/reset-password`
  - `http://localhost:3000/admin-indrajit/reset-password`

Supabase's built-in email sends only a few messages an hour. That is enough for one person.

## 4. Set the environment variables

Copy the project URL and the anon (or publishable) key from the project's API settings.

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL, with no slash at the end |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | anon or publishable key |
| `ADMIN_EMAIL` | `indrajit93388@gmail.com` |
| `NEXT_PUBLIC_SITE_URL` | Your live address, with no slash at the end |
| `GITHUB_TOKEN` | Optional. A token with no scopes, for a higher GitHub limit |

- **On your computer**: copy `.env.example` to `.env.local`, fill it in, and restart `npm run dev`. Leave `NEXT_PUBLIC_SITE_URL` empty there.
- **On Vercel**: **Settings > Environment Variables**, then **redeploy**. The site does not pick them up until you do.

`SUPABASE_SERVICE_ROLE_KEY` is not needed. It skips the database's access rules, so do not add it.

## 5. Check it

1. Open `/admin-indrajit` and sign in.
2. Change something small and save. Reload the site and it should be there.
3. Sign out, choose **Forgot password?**, and open the emailed link in the same browser.

## Good to know

- **Who can write**: the proxy, every server action and the database each check for the admin account on their own.
- **Files are public**: anyone with the address of an uploaded resume or photo can open it. A replaced file is deleted.
- **Uploads**: resume is PDF up to 5 MB. Images are JPG, PNG or WebP up to 4 MB. The server checks the stored file, not just its name.
- **Sign-in limit**: five tries per 15 minutes for each visitor address. Each server instance counts separately, and Supabase adds its own limits.
- **Paused projects**: Supabase may pause a free project after a stretch with no activity. Visitors keep seeing the last published page. Restore the project in its dashboard, and do not redeploy while it is paused, because a build that cannot reach Supabase uses `portfolio.ts`.
- **Not in the admin**: the menu, section headings, Privacy and Terms text, and the contact form endpoint stay in code.
