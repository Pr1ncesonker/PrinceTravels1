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
