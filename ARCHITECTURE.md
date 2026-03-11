# CostLeak — Product Architecture

## Overview

CostLeak is a personal finance tool that helps users discover recurring monthly costs and potential savings in under 3 minutes. The MVP is a single-page scan flow — no bank login, no empty spreadsheets.

---

## Tech Stack

| Layer        | Technology                  |
|--------------|-----------------------------|
| Framework    | Next.js 15 (App Router)     |
| Styling      | Tailwind CSS v4             |
| Components   | shadcn/ui                   |
| Charts       | Recharts                    |
| State        | Zustand (client-side)       |
| Database     | Supabase (PostgreSQL)       |
| Auth         | Supabase Auth               |
| AI           | OpenAI API (future)         |
| Deployment   | Vercel                      |

---

## Folder Structure

```
src/
  app/
    page.tsx              # Main page — renders active scan step
    layout.tsx            # Root layout with metadata
    globals.css           # Tailwind + shadcn base styles
  components/
    steps/
      LandingStep.tsx     # Hero page with CTA
      IntroStep.tsx       # 3-step explainer
      CategoriesStep.tsx  # Multi-select category picker
      CostsStep.tsx       # Editable cost items by category
      ReviewStep.tsx      # Keep / Review / Cancel per item
      ResultStep.tsx      # Summary + share card + CTAs
      DashboardStep.tsx   # Mini dashboard with charts
    LiveTotals.tsx        # Sticky live monthly/yearly totals
    ProgressBar.tsx       # Step progress indicator
    ui/                   # shadcn/ui primitives
  lib/
    types.ts              # TypeScript interfaces
    data.ts               # Category metadata + suggested items
    calculations.ts       # Summary calculations + share text
    store.ts              # Zustand global state
    utils.ts              # cn() helper
supabase/
  schema.sql              # Full DB schema with RLS
  seed.sql                # Catalog items seed data
```

---

## Data Flow

```
User selects categories
       ↓
Store loads suggested items for those categories
       ↓
User edits amounts → Zustand updates → LiveTotals re-renders
       ↓
User marks items keep/review/cancel → calcSummary() runs
       ↓
ResultStep shows totals, savings, share card
       ↓
DashboardStep shows charts (Recharts) + income-adjusted view
       ↓
(Optional) Save scan to Supabase → link shareable token
```

---

## Monetization Shape

```
Free tier:
  - Scanner
  - Result screen
  - Basic dashboard

Pro tier (future):
  - PDF savings report
  - Cancellation letter generator (AI)
  - Saved account + history
```

---

## Key UX Decisions

- **No empty state** — categories pre-load suggested items
- **Recognition over recall** — common subscriptions shown with default amounts
- **Live totals** — sticky bar updates on every keystroke
- **One task per screen** — each step has one clear action
- **Low friction** — no login required to complete the scan

---

## Database Schema Summary

- `profiles` — linked to Supabase auth users (auto-created on signup)
- `scans` — one row per scan run, stores totals + share token
- `scan_items` — individual cost entries per scan
- `catalog_items` — read-only suggested items catalog (seeded)

All tables have Row Level Security. Anonymous scans allowed (user_id nullable).
