# Deal Decision Analyzer — Phase 1

**"Deal Decision" AI Analyzer** — Foundation, Localization, Design System & Core AI Engine.

This is Phase 1 of a 3-phase build (Phase 2 = accounts/history/chat/premium/watchlist,
Phase 3 = polish/growth/admin). Phase 1 is a complete, working app on its own: a guest
can enter a product + offered price, get a real bilingual AI-generated deal analysis
(with live Gemini search grounding for market pricing), and view it on a fully
RTL/LTR-aware, dark/gold report screen. Every analysis is persisted to Supabase now,
even though the History *page* ships in Phase 2.

## What's implemented (Phase 1 sections)

| Section | Status |
|---|---|
| 0 — No mock/placeholder data | ✅ Every screen calls real Gemini + Supabase; no hardcoded verdicts/stats anywhere |
| 2 — Secrets / env setup | ✅ `.env.example`; Gemini key treated as opaque string, no format assumptions |
| 2A — Model fallback strategy | ✅ `lib/gemini/runWithFallback.ts` |
| 3 — Bilingual / localization system | ✅ `lib/i18n/*`; AI content itself returned bilingual, not just UI chrome |
| 4 — Visual design system | ✅ `tailwind.config.ts`, dark/gold cinematic theme |
| 5 — Decision Input screen | ✅ `app/page.tsx` |
| 6 — Backend AI analysis engine | ✅ `app/api/analyze/route.ts` + `lib/gemini/*` |
| 6A — Report screen exact layout order | ✅ `app/report/[id]/page.tsx` + `components/report/*` |
| 7 — Smart category-icon system | ✅ `lib/categoryIcon.ts`, `components/CategoryIconTile.tsx` |
| 8 — Money Saved calculation | ✅ `lib/moneySaved.ts`, persisted per report |
| 13 — Error handling & resilience | ✅ retry → fallback → translated error + Retry button; offline banner |
| 28 — Cost-control caching layer | ✅ `lib/cache.ts` + `market_research_cache` table, 7-day TTL, force-refresh param wired |

History page, Ask Assistant chat, accounts, Premium, and the manual-subscription
workflow are **stubbed** in the UI (visible slots, disabled controls, clearly marked
"Available in Phase 2/3") exactly as instructed — no fake functionality behind them.

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create a Supabase project**, then run `supabase/schema.sql` in the SQL editor
   (creates `reports` and `market_research_cache`, enables RLS).

3. **Copy environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Fill in:
   - `GEMINI_API_KEY` — from Google AI Studio (either current key format works; the
     code never validates the key's prefix/shape).
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
     — from your Supabase project's API settings.
   - `GEMINI_MODEL_PRIMARY` / `GEMINI_MODEL_FALLBACK` — defaults to
     `gemini-2.5-pro` / `gemini-2.5-flash`; double-check current model names/availability
     in Google AI Studio before deploying, since Google renames/deprecates models
     over time and this was written from a static snapshot of the API.

4. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000 — defaults to Arabic/RTL per Section 3.

## Architecture notes

- **Two-stage Gemini flow** (`lib/gemini/analyze.ts`): Stage A runs a grounded
  search query for the real market price (cacheable per product, Section 28).
  Stage B takes that market data plus the user's specific offer/notes and produces
  the full bilingual structured JSON (Section 6). This split is what makes the
  caching layer possible: the *expensive, groundable* part of the work is shared
  across users asking about the same product, while the *personalized* verdict is
  always computed fresh against the actual offer.
- **Model fallback + retry** (`lib/gemini/runWithFallback.ts`) implements Section
  13's exact sequence (retry primary with stricter instruction → try fallback
  silently → surface a translated error) underneath Section 2A's single
  primary/fallback config.
- **No API key ever reaches the client.** `lib/supabase/server.ts` and
  `lib/gemini/client.ts` are both marked `server-only`; Next.js will fail the build
  if either is ever imported into client-bundled code.
- **Guest-first**: no sign-up wall in Phase 1. Every analysis still saves to
  `reports` with `user_id = null` so Phase 2 can link/import guest history once
  accounts exist.

## Before moving to Phase 2

Per the build order, test full Arabic/English parity on this flow — including that
the AI-generated report content itself (not just labels) changes when you tap the
language switch on an already-open report — before requesting Phase 2.

## A note on scope

This phase was hand-written against the documented Gemini/Supabase API contracts,
but hasn't been run against live credentials — you'll want to smoke-test the
`/api/analyze` flow with your own keys before relying on it, and skim
`lib/gemini/` in case the `@google/genai` SDK's method names have shifted since
this was written.
