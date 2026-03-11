# CostLeak

> **Find out where your money leaks every month.**
> Scan your recurring costs in 3 minutes. See what you're paying, what you could cancel, and how much you could save.

---

## Features (MVP)

- **Landing page** — strong headline, single CTA
- **Scanner flow** — 4 steps, ~3 minutes to complete
  - Category selection (9 categories, multi-select)
  - Suggested recurring items with editable amounts
  - Keep / Review / Cancel per item
  - Live monthly + yearly totals throughout
- **Result screen** — total costs, possible savings, top category, recommended actions
- **Share card** — copy shareable text with CHF savings amount
- **Mini dashboard** — income input, pie chart, bar chart, yearly/monthly toggle, next actions

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in values in `.env.local`:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `OPENAI_API_KEY` | OpenAI key (optional for MVP) |
| `NEXT_PUBLIC_APP_URL` | App URL (for share links) |

### 3. Set up database (optional for MVP)

The scanner flow runs fully client-side. Supabase is only needed to persist/share scans.

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in the SQL editor
3. Run `supabase/seed.sql` to populate the catalog

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Deployment (Vercel)

```bash
vercel deploy
```

Add environment variables from `.env.example` to your Vercel project settings.

---

## Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for tech stack, folder structure, and data flow.

---

## Tech Stack

- **Next.js 15** (App Router)
- **Tailwind CSS v4**
- **shadcn/ui** — Button, Card, Badge, Input, Progress, Separator
- **Recharts** — Pie + Bar charts in dashboard
- **Zustand** — client-side state machine for scan flow
- **Supabase** — PostgreSQL + Auth (optional for MVP)
