-- ─────────────────────────────────────────────────────────────
-- Deal Decision Analyzer — Phase 1 schema
-- Run this in the Supabase SQL editor (or via the CLI) before first use.
-- Phase 2 will ALTER/extend these tables (auth linkage, subscriptions,
-- watchlist) rather than replace them.
-- ─────────────────────────────────────────────────────────────

create extension if not exists "uuid-ossp";

-- Every analysis a user runs, saved automatically. History page UI ships
-- in Phase 2, but every row needed to power it (and the running
-- money-saved total) is written starting Phase 1 (Section 8).
create table if not exists public.reports (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid null references auth.users (id) on delete cascade,
  product_name text not null,
  offered_price numeric not null,
  currency text not null default 'EGP',
  notes text null,
  analysis jsonb not null,          -- full bilingual DealAnalysis JSON
  money_saved numeric not null default 0,
  served_by_model text not null check (served_by_model in ('primary', 'fallback')),
  created_at timestamptz not null default now()
);

create index if not exists reports_user_id_idx on public.reports (user_id);
create index if not exists reports_created_at_idx on public.reports (created_at desc);

-- Section 28 — market-research cache, keyed by normalized product name.
-- Only the underlying market research (verdict-agnostic facts) is cached;
-- each user's personalized verdict is still computed against their own
-- offered price / notes.
create table if not exists public.market_research_cache (
  normalized_product_name text primary key,
  market_data jsonb not null,       -- bilingual market research payload
  served_by_model text not null check (served_by_model in ('primary', 'fallback')),
  cached_at timestamptz not null default now()
);

-- Row Level Security: enabled now so Phase 2's auth linkage is a policy
-- change, not a schema change. Service-role key (server-only) bypasses RLS
-- for the /api/analyze endpoint; anon key is restricted to a user's own rows.
alter table public.reports enable row level security;

create policy "Users can read their own reports"
  on public.reports for select
  using (auth.uid() = user_id);

create policy "Users can insert their own reports"
  on public.reports for insert
  with check (auth.uid() = user_id or user_id is null);
