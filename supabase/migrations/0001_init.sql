-- PaidFaster schema. Run once in Supabase Dashboard > SQL Editor.
-- Every object is prefixed `pf_` so it can safely share a Supabase project with other apps.
-- It does NOT create any trigger on auth.users and touches no existing table.
create extension if not exists "pgcrypto";

create table if not exists public.pf_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  company text,
  created_at timestamptz not null default now()
);

create table if not exists public.pf_subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','grow','scale')),
  status text not null default 'active',
  stripe_customer_id text,
  stripe_session_id text,
  amount_cents int,
  updated_at timestamptz not null default now()
);

create table if not exists public.pf_customers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  email text,
  contact_name text,
  phone text,
  payment_terms int not null default 30,
  notes text,
  created_at timestamptz not null default now()
);
create index if not exists pf_customers_user_idx on public.pf_customers(user_id);

create table if not exists public.pf_invoices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  customer_id uuid not null references public.pf_customers(id) on delete cascade,
  number text not null,
  amount_cents bigint not null check (amount_cents > 0),
  paid_cents bigint not null default 0 check (paid_cents >= 0),
  currency text not null default 'USD',
  issue_date date not null default current_date,
  due_date date not null,
  status text not null default 'open' check (status in ('open','paid','void')),
  created_at timestamptz not null default now(),
  unique (user_id, number)
);
create index if not exists pf_invoices_user_idx on public.pf_invoices(user_id, status, due_date);

create table if not exists public.pf_payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  customer_id uuid references public.pf_customers(id) on delete set null,
  invoice_id uuid references public.pf_invoices(id) on delete set null,
  amount_cents bigint not null check (amount_cents > 0),
  applied_cents bigint not null default 0,
  received_at date not null default current_date,
  reference text,
  method text not null default 'bank_transfer',
  created_at timestamptz not null default now()
);
create index if not exists pf_payments_user_idx on public.pf_payments(user_id, received_at);

create table if not exists public.pf_activities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  customer_id uuid references public.pf_customers(id) on delete cascade,
  invoice_id uuid references public.pf_invoices(id) on delete set null,
  type text not null check (type in ('reminder','note','payment','ai')),
  subject text,
  body text,
  created_at timestamptz not null default now()
);
create index if not exists pf_activities_user_idx on public.pf_activities(user_id, created_at desc);

create table if not exists public.pf_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  body text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.pf_ai_usage (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null,
  created_at timestamptz not null default now()
);
create index if not exists pf_ai_usage_idx on public.pf_ai_usage(user_id, created_at);

create table if not exists public.pf_contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  message text not null check (char_length(message) between 1 and 4000),
  created_at timestamptz not null default now()
);

-- Row Level Security: every row is private to its owner.
do $$
declare t text;
begin
  foreach t in array array['pf_customers','pf_invoices','pf_payments','pf_activities','pf_notifications','pf_ai_usage'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists %I on public.%I', t || '_owner', t);
    execute format('create policy %I on public.%I for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id)', t || '_owner', t);
  end loop;
end $$;

alter table public.pf_profiles enable row level security;
drop policy if exists pf_profiles_own on public.pf_profiles;
create policy pf_profiles_own on public.pf_profiles for all to authenticated using (auth.uid() = id) with check (auth.uid() = id);

-- Subscriptions: users may READ their own row only. Writes happen server-side
-- (verified Stripe webhook, service role), so a user can never grant themselves a plan.
-- A missing row means the Free plan.
alter table public.pf_subscriptions enable row level security;
drop policy if exists pf_subscriptions_read on public.pf_subscriptions;
create policy pf_subscriptions_read on public.pf_subscriptions for select to authenticated using (auth.uid() = user_id);

-- Public contact form: anyone may INSERT; nobody can read through the API.
alter table public.pf_contact_messages enable row level security;
drop policy if exists pf_contact_insert on public.pf_contact_messages;
create policy pf_contact_insert on public.pf_contact_messages for insert to anon, authenticated with check (true);

-- Table privileges (needed on projects where default grants are revoked).
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.pf_profiles, public.pf_customers, public.pf_invoices, public.pf_payments, public.pf_activities, public.pf_notifications, public.pf_ai_usage to authenticated;
grant select on public.pf_subscriptions to authenticated;
grant insert on public.pf_contact_messages to anon, authenticated;
grant all on public.pf_profiles, public.pf_subscriptions, public.pf_customers, public.pf_invoices, public.pf_payments, public.pf_activities, public.pf_notifications, public.pf_ai_usage to service_role;
