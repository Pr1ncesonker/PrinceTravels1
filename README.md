# Shree Yatraa

Website for Shree Yatraa (Bhawani Travels, Haridwar): Chardham and Uttarakhand tour packages,
customer accounts and an admin panel. Next.js 16 + Supabase. Online payment is in the backlog.

## Hosting (Hostinger Node.js web app)

- Framework: Next.js · Node 20 or 22
- Build command: `npm run build` · Start command: `npm start`
- No environment variables are required: the Supabase URL and publishable key in
  `src/lib/supabase/config.ts` are public by design (Row Level Security protects data).
  `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` override them if set.
- Public content is cached for 5 minutes to keep Supabase usage on the Free plan;
  admin edits clear the cache immediately.

## Content

- `supabase/seed.sql` holds the tours, destinations, testimonials and blog posts. Run it in the
  Supabase SQL editor after changing it. It is safe to run more than once.
- Business details (phone, WhatsApp, email, address) live in `src/lib/site.ts`.

## Backups

`.github/workflows/backup.yml` dumps the database every night (2 am IST) once the
`SUPABASE_DB_URL` and `BACKUP_PASSPHRASE` repository secrets are added. Backups are encrypted
and kept for 30 days as workflow artifacts.

---

# PrinceTravels

Travel agency website built with **Next.js 16**, **Supabase** (Postgres, Auth, RLS) and deployed to **Vercel** by GitHub Actions.

## Features

- Home page with trip search, trip types, featured destinations and tours, testimonials and journal
- Tour listing with filters (destination, type, duration, budget, keyword) and sorting
- Tour detail pages with itinerary, inclusions, gallery, enquiry form and wishlist
- Destinations, journal (blog), about and contact pages
- Customer accounts: sign up, sign in, profile, my enquiries, saved trips
- Admin panel: dashboard, create/edit/delete tours, manage enquiry status, promote users to admin, newsletter subscribers
- Row Level Security on every table; customers can never change their own role

## Deployment (automatic)

Every push to `main` runs `.github/workflows/deploy.yml`, which:

1. Applies `supabase/migrations/*.sql` (idempotent) and seeds sample data once
2. Registers `ADMIN_EMAIL` as the admin account
3. Creates the Vercel project if needed and syncs env vars
4. Builds and deploys to Vercel production
5. Points Supabase Auth's site URL at the live domain
6. Prints the live URL in the workflow summary

### Repository secrets (Settings → Secrets and variables → Actions)

| Secret | Where to get it |
| --- | --- |
| `SUPABASE_ACCESS_TOKEN` | supabase.com → Account → Access Tokens |
| `SUPABASE_PROJECT_REF` | The project's ID (the part before `.supabase.co`) |
| `VERCEL_TOKEN` | vercel.com → Account Settings → Tokens |
| `ADMIN_EMAIL` | The email you will sign up with to become admin |
| `VERCEL_TEAM_ID` | Optional, only if deploying into a Vercel team |

### Becoming admin

Sign up on the live site with the `ADMIN_EMAIL` address. That account is made admin automatically and gets an **Admin** link in the header.

## Local development

```bash
cp .env.example .env.local   # fill in your Supabase URL and anon key
npm install
npm run dev
```

## Backlog

- Online booking and payments (Razorpay / Stripe)
- Custom SMTP for Supabase Auth, then turn email confirmation back on (currently disabled because Supabase's built-in mailer only sends to team members)
- Password reset and Google sign-in
- Image uploads to Supabase Storage from the admin panel
- Admin CRUD for destinations, posts and testimonials
- Tour reviews written by customers
