# THAKUR360

**Discover Thakurgaon Like Never Before.**

A premium, modern, fully responsive web guide for Thakurgaon, Bangladesh — destinations, local businesses, food, services, events, and district information.

## Tech stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui-style components, Framer Motion, Lucide Icons
- **Backend / Auth / DB:** Supabase (PostgreSQL + Supabase Auth) — *optional, with mock-data fallback*
- **Maps:** Leaflet + OpenStreetMap (no API key required)
- **Deployment:** Vercel-ready

## Getting started

> Requires Node.js 18+.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local` and fill in values to enable Supabase:

```bash
cp .env.example .env.local
```

- `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` — your Supabase project credentials.
- `NEXT_PUBLIC_ADMIN_EMAILS` — comma-separated emails allowed to access `/admin`.

If Supabase is not configured, the app runs fully with built-in mock data (read-only).

## Project structure

```
src/
  app/            # App Router pages (home, explore, businesses, food, services, events, about, contact, auth, admin)
  components/     # UI, layout, home, and shared components
  lib/            # Utilities, mock data, Supabase clients
  types/          # Shared TypeScript types
```

## Key pages

- `/` — Landing page (hero, featured destinations, businesses, categories, events, district info)
- `/explore` — Destination directory with search, filters, and map
- `/explore/[slug]` — Destination detail
- `/businesses` — Searchable local business directory
- `/businesses/[slug]` — Business detail
- `/food` — Restaurants & food spots
- `/services` — Local services & emergency contacts
- `/events` — Upcoming events
- `/about` — About Thakurgaon district
- `/contact` — Contact / submit a listing
- `/auth/login` — Supabase Auth login (when configured)
- `/admin` — Simple admin dashboard for managing listings (when configured)

## Data note

Destination and business details included as starter content should be **verified before publishing** (names, locations, hours, contacts). The codebase is structured so listings can be managed via Supabase or replaced with verified data in `src/lib/data/`.

## Deploy

Deploy to Vercel:

```bash
npm run build
```

Then import the repo in Vercel and add the environment variables.
