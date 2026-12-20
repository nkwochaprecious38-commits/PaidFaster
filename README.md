# PaidFaster

AI-assisted accounts-receivable platform for B2B finance teams: a full marketing site plus a working app (customers, invoices, payments with automatic cash application, AI collections drafts, live AR analytics, billing).

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3 · Supabase (Auth, Postgres, RLS) · Stripe Payment Links + signed webhook · Google Gemini (optional).

## What is real vs. not yet

| Area | Status |
|---|---|
| Public site (home, 4 product pages, 5 solution pages, intelligence, integrations, pricing + ROI calculator, about, contact, security, terms, privacy) | Built |
| Auth: sign up, sign in, sign out, forgot/reset password, protected routes, session refresh | Built, **tested live** against Supabase |
| Customers, invoices, CSV import, payments, cash application, collections, analytics, notifications, settings, billing | Built. **Needs the SQL migration (below) before it can persist data** |
| Money logic (aging, DSO, payment matching, plan mapping) | Unit-tested (`npm test`) |
| AI reminders + Insights Agent (Gemini) | Built; **requires `GEMINI_API_KEY`**. Without it the UI says so. Untested against the live API (no key supplied) |
| Plan upgrades | Stripe Payment Links; access is granted **only** by the signed webhook (`/api/stripe/webhook`). Requires `STRIPE_WEBHOOK_SECRET` + `SUPABASE_SERVICE_ROLE_KEY` |
| Sending emails to customers | **Not implemented.** Drafts open in the user's mail client (`mailto:`) |
| ERP / accounting / Slack integrations | **Roadmap** (labelled as such on the Integrations page) |
| Supabase Storage | Not used (CSV import is processed in memory) |

## 1. Database setup (required once)

Open Supabase Dashboard → **SQL Editor**, paste `supabase/migrations/0001_init.sql`, run.

* Every object is prefixed `pf_` so it is safe on a project that hosts other apps (your project already contains other tables such as `profiles`, `invoices`, `bb_*`, `ff_*`; none are touched).
* No trigger on `auth.users` is created. Profiles are created lazily on first sign-in; a missing subscription row means the Free plan.
* RLS isolates each user's rows. Users can only **read** their subscription; only the webhook (service role) can write it.

Auth settings (Dashboard → Authentication → URL Configuration): set **Site URL** to your domain and add `https://YOUR-DOMAIN/auth/callback` to Redirect URLs (needed for password-reset and confirmation links). Email confirmation is currently **off** on your project, so sign-up logs the user straight in.

## 2. Environment variables

Copy `.env.example` → `.env.local` (local) or add them in your host's panel. Never commit real values.

| Variable | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Supabase client (anon key is RLS-restricted) |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | Stripe webhook writes subscriptions |
| `NEXT_PUBLIC_SITE_URL` | public | Absolute URLs for auth emails, sitemap |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER/GROW/SCALE` | public | Payment Links ($47 / $57 / $97) |
| `STRIPE_WEBHOOK_SECRET` | **server only** | Verifies webhook signatures |
| `STRIPE_SECRET_KEY` | server only | Optional (signature verification does not call the API) |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | **server only** | AI features (default model `gemini-2.5-flash`) |

## 3. Stripe

1. In each Payment Link, set the after-payment redirect to `https://YOUR-DOMAIN/billing?paid=1` (cosmetic only: it never grants access).
2. Dashboard → Developers → Webhooks → add endpoint `https://YOUR-DOMAIN/api/stripe/webhook` for `checkout.session.completed`, `checkout.session.async_payment_succeeded` and `customer.subscription.deleted`. Copy the signing secret to `STRIPE_WEBHOOK_SECRET`.
3. The app appends `client_reference_id=<user id>` and `prefilled_email` to each link; the webhook maps the paid amount (4700 / 5700 / 9700 cents) to a plan.
4. The supplied links are **test-mode** links. Replace them with live links before launch.
5. Manual fallback (trusted admin): `update public.pf_subscriptions set plan='starter' where user_id='<uuid>';` (insert the row if absent).

## 4. Run locally

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
npm test                     # unit tests for the money logic
npm run build && npm start
```

## 5. Deploy on Hostinger (Node.js)

The app needs a Node server (auth cookies, server actions, webhook), so use **Hostinger Node.js web app hosting** (Business/Cloud or VPS), not static hosting.

1. hPanel → Websites → **Add website → Node.js Apps** → import this GitHub repository.
2. Framework: Next.js · Node version: 20 or 22 · Build command `npm run build` · Start command `npm start` (the app honours `PORT`).
3. Add all environment variables from section 2 in the app's Environment settings, then deploy.
4. Point your domain, then update Supabase **Site URL / redirect URLs** and the Stripe webhook URL to it.

The same repo also deploys on Vercel unchanged (import repo, add env vars).

## Project layout

```
src/app/(site)      public marketing pages          src/lib/ar.ts        aging / DSO maths
src/app/(auth)      login, signup, recovery         src/lib/cash-app.ts  payment matching
src/app/(app)       authenticated application       src/lib/gemini.ts    AI client (validated output)
src/app/api/stripe  verified webhook                src/lib/plans.ts     plans, limits, prices
supabase/migrations database schema + RLS           tests/               unit tests
```

Plan limits (invoice caps, monthly AI actions) live in `src/lib/plans.ts`; prices are the supplied $47/$57/$97 per month.
