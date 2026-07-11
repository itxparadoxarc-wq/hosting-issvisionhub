
# Simplified ISS VisionHub Hosting Portal

Goal: a lean, professional client-facing "hosting dashboard" that (a) shows real data streamed from Vercel for the client's site, (b) auto-charges their card monthly via SafePay into your Pakistani bank account, and (c) is fully provisioned by you from an admin panel.

## What stays

- **Auth** — email + password only, no public signup, no OAuth.
- **Client Dashboard** — one page: site status, uptime, last deploy, bandwidth, visitors, SSL, domain — all sourced from Vercel API for that client's mapped project.
- **Billing** — card on file (SafePay tokenized), next charge date, invoice history, download PDF-style receipt.
- **Domains & SSL** — read-only view from Vercel.
- **Admin Panel** — create/edit clients, set plan + monthly price (PKR/USD), map to a Vercel project, view all invoices, retry failed charges, mark manual overrides.
- **Landing page + Login** — existing branded pages.

## What gets removed (dead weight for your use case)

- Deployments log viewer, DNS editor, backups, SSL manager (as separate pages), bandwidth/performance/analytics deep pages, support tickets, broadcasts, notifications inbox, command palette, admin logs page, hosting-plans marketing page inside portal, admin projects/revenue duplicates, payment-methods manual instructions page.
- Manual invoicing UI (replaced by SafePay auto-charge).
- All mock/seeded plan tiers except a simple "Plan name + price" per client set by you.

Result: sidebar shrinks to **Dashboard · Billing · Settings** for clients, and **Clients · Invoices · Settings** for admins.

## SafePay integration (recurring cards → PK bank)

SafePay supports card tokenization and recurring server-side charges via their API. Flow:

1. Client opens Billing → "Add card" → SafePay embedded checkout tokenizes the card, returns a `token_id`.
2. We store `safepay_customer_id` + `safepay_token_id` on the client's profile (never the raw card).
3. A daily cron server route (`/api/public/cron/charge-due`) finds clients whose `next_billing_date <= today`, calls SafePay's charge API with the stored token for their monthly amount, creates an invoice row (`paid` or `failed`), advances `next_billing_date +1 month`, and emails receipt via Resend.
4. Admin sees failed charges and can retry from the admin panel.
5. Settlements land in your linked Pakistani bank account per SafePay's normal payout schedule.

**Secrets you'll provide when we build:** `SAFEPAY_API_KEY`, `SAFEPAY_SECRET_KEY`, `SAFEPAY_ENV` (`sandbox`/`production`), `SAFEPAY_WEBHOOK_SECRET`. Sign up at getsafepay.com → Merchant → API Keys.

## Vercel data mapping

Each client row gets a `vercel_project_id` (or project name) set by admin at creation. Dashboard server functions (`getVercelProject`, `getVercelDeployments`, `getVercelUsage`, `getVercelDomains`) already exist and enforce ownership — we'll wire them to read the mapping from the DB rather than the client name field. Analytics require Vercel Pro; if unavailable we gracefully show "—".

## Admin: creating a client

Form fields: email, full name, company, generated password (copy-to-clipboard), Vercel project name, plan label (e.g. "Business Hosting"), monthly amount, currency (PKR/USD), billing start date. Submit → creates auth user, profile, sets role=client, links Vercel project. You send credentials via your own channel.

## Data model changes

- `profiles`: add `vercel_project_id`, `plan_label`, `monthly_amount_cents`, `currency`, `next_billing_date`, `safepay_customer_id`, `safepay_token_id`, `card_last4`, `card_brand`, `billing_status` (`active`/`past_due`/`canceled`).
- `invoices`: keep, but simplify — driven by SafePay charge results only.
- Drop unused tables from UI (still in DB, harmless): `deployments`, `domains`, `hosting_plans`, `broadcasts`, `support_tickets`, `support_messages`, `activity_logs`, `payment_methods`, `notifications`. We won't `DROP` them so nothing breaks; we just delete the routes and sidebar entries.

## Files removed

Routes: `admin/broadcasts.tsx`, `admin/logs.tsx`, `admin/plans.tsx`, `admin/projects.tsx`, `admin/payment-methods.tsx`, `analytics.tsx`, `backups.tsx`, `bandwidth.tsx`, `deployments.tsx`, `domains.tsx`, `hosting.tsx`, `notifications.tsx`, `performance.tsx`, `ssl.tsx`, `support.tsx`, `support.$ticketId.tsx`, `projects.tsx`, `projects.$projectId.tsx`. Plus command palette component.

## Files added / changed

- `src/routes/_authenticated/dashboard.tsx` — rewritten around one Vercel-backed project.
- `src/routes/_authenticated/billing.tsx` — SafePay add-card flow + invoice history.
- `src/routes/_authenticated/settings.tsx` — trimmed to profile + password.
- `src/routes/_authenticated/admin/clients.tsx` — new, replaces users.tsx.
- `src/routes/_authenticated/admin/invoices.tsx` — simplified around SafePay.
- `src/lib/safepay.functions.ts` — new: tokenize, charge, refund, webhook verify.
- `src/routes/api/public/cron/charge-due.ts` — new: nightly recurring charge job.
- `src/routes/api/public/webhooks/safepay.ts` — new: charge success/fail webhook.
- `src/components/layout/AppSidebar.tsx` — trimmed nav.
- Migration: add profile columns above, drop obsolete RLS/tables from UI only.

## Cron scheduling

Set up pg_cron in the DB to hit `https://project--{id}.lovable.app/api/public/cron/charge-due` daily at 03:00 UTC with a shared `CRON_SECRET` header. I'll add a `CRON_SECRET` generated secret and the migration.

## What I need from you before build

1. **SafePay account** — sign up at getsafepay.com, complete KYC, link your Pakistani bank account. Then generate API keys (sandbox first) and paste when I ask.
2. **Vercel project name** for at least one real client so we can test the dashboard end-to-end.
3. Confirm currency preference: **PKR** (charged in rupees) or **USD** (client sees USD, converted at charge). SafePay supports both; PKR settles faster with no FX.

## Order of build

1. Migration (profile columns + drop unused sidebar routes).
2. Rip out obsolete routes + sidebar entries.
3. Rewrite Dashboard around Vercel data for the client's mapped project.
4. New Admin → Clients page (create/edit/delete + Vercel mapping + plan/price).
5. SafePay tokenize + add-card UI on Billing.
6. Recurring charge cron + webhook.
7. Resend email receipts.
8. Test end-to-end in sandbox.

Reply **"go"** with your SafePay API keys (or say "start with steps 1–4, I'll get SafePay keys tomorrow") and I'll begin.
