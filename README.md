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

## Features

- Tours with itineraries, "Book this trip" requests (reference number, no online payment), reviews and wishlist
- Taxi and Tempo Traveller booking page; services, FAQ, terms, cancellation and privacy pages
- Customer accounts: sign up, sign in, password reset, my bookings (cancel while pending), enquiries, reviews, saved trips
- Admin panel: bookings (status, quote, note, WhatsApp), enquiries, tours, destinations, blog, reviews (approve),
  customers (make admin), subscribers, picture upload, CSV downloads
- Row Level Security on every table; customers can never change their own role or approve their own bookings or reviews
- Flood limits on public forms (database triggers) and a hidden bot trap on each form

## Database changes

Run new files in `supabase/migrations/` in order in the Supabase SQL editor. Each is safe to run again.

## Local development

```bash
cp .env.example .env.local   # Supabase URL and publishable key (optional, defaults are built in)
npm install
npm run dev
```

## Backlog

- Online payment (Cashfree)
- Custom SMTP for Supabase Auth (Hostinger mailbox), then turn email confirmation on
