# MarketVibe1 Launch Checklist

## Completed Automatically

- [x] Protected Sales Navigator CSV importer exists at `/admin/import`.
- [x] Importer does not perform LinkedIn scraping or login automation.
- [x] Importer has CSV limits, validation, dedupe, SSRF blocking, evidence labels, and formula-safe CSV export.
- [x] Dashboard access no longer relies on email alone.
- [x] Proof Pack CSV access checks secure session/token access.
- [x] Stripe Customer Portal endpoint exists.
- [x] Radar now routes through onboarding.
- [x] FAQ/support assistant uses approved local content only.
- [x] Missing help/policy pages were added.
- [x] Operator runbooks were added.

## Operator Action Required

- [ ] Apply `supabase/migrations/0008_sales_navigator_import.sql` to staging/production Supabase.
- [ ] Verify importer tables exist and RLS is enabled.
- [ ] Configure Stripe Customer Portal.
- [ ] Configure Stripe webhook endpoint to one webhook route.
- [ ] Run Stripe test checkout for Proof Pack, Radar, and Growth Desk.
- [ ] Submit onboarding for each self-service product.
- [ ] Publish one test Proof Pack/imported delivery to a test customer.
- [ ] Confirm the test customer can open only their own dashboard/CSV.
- [ ] Confirm cancellation through Stripe Customer Portal.
- [ ] Confirm failed payment behavior.

## Credentials Required

- [ ] `NEXT_PUBLIC_SUPABASE_URL`
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] `SUPABASE_SERVICE_ROLE_KEY`
- [ ] Supabase migration access
- [ ] `STRIPE_SECRET_KEY`
- [ ] `STRIPE_WEBHOOK_SECRET`
- [ ] `BREVO_API_KEY`
- [ ] `BREVO_SENDER_EMAIL`
- [ ] `BREVO_SENDER_NAME`
- [ ] `BREVO_MARKETVIBE_LIST_ID`
- [ ] `ADMIN_EMAIL`
- [ ] `ADMIN_PASSWORD`
- [ ] `CUSTOMER_ACCESS_SECRET`

## Legal Information Required

- [ ] Legal entity name
- [ ] Registered address
- [ ] VAT/tax number, if applicable
- [ ] Company registration number, if applicable
- [ ] Jurisdiction-specific refund/cancellation wording
- [ ] Data protection contact details

## Optional Post-Launch Improvements

- [ ] Add full customer account login instead of secure email links.
- [ ] Add dedicated support request table and admin reply workflow.
- [ ] Add automated email retry queue with idempotency keys.
- [ ] Add Stripe refund/dispute admin review dashboard.
- [ ] Add richer onboarding status tracking by product.
- [ ] Add production smoke tests for live public routes.


## 2026-12-05 Autonomous Revenue / Public Scanner Release Gates

- [ ] Verify the latest PR #36 Vercel Preview build is Ready for both connected Vercel projects.
- [ ] Apply `supabase/migrations/20261205160000_marketvibe_public_scan_rate_limits.sql` to a staging database only; confirm the shared rate-limit RPC works across separate server instances.
- [ ] Confirm the migration restricts the internal operations-outbox RPCs to `service_role`, while the existing premium-order revenue trigger still fires.
- [ ] Smoke-test `/free-leads` for all supported categories and service choices; confirm the API returns only live public-source records, omits direct contact details, enforces the request-size limit, and returns HTTP 429 after the configured threshold.
- [ ] Verify OpenStreetMap attribution is visible and that website-audit scores are never described as buying intent.
- [ ] Confirm the new migration is applied to the production database only as part of an approved production release; the scanner API fails closed before it exists.
- [ ] Verify a successful, licensed opportunity source produces non-zero discovered and qualified records; a provider marked Operational is not sufficient evidence by itself.
- [ ] Verify the end-to-end test-mode purchase → entitlement → customer profile → opportunity matching → proof-pack/report → Brevo delivery path.
- [ ] Confirm Vercel Cron is authorized and recent production job runs have non-zero work where eligible records exist.
- [ ] Confirm legal entity, privacy, terms, cancellation/refund and data-source rights are accurate before accepting public payments.

### Read-only operational snapshot (2026-12-05)

The connected Supabase project was inspected without changing data or schema. At that time, the Stripe provider record was disabled/not configured, Vercel Cron was degraded, the public RSS provider was enabled but recent source runs discovered and qualified zero records, several downstream jobs were Blocked, there were zero customer profiles, one completed Proof Pack order record dated 2026-07-31, and five unmatched-reply exceptions remained open. The email provider was marked configured, with its last successful run dated 2026-07-28. These are launch blockers to verify, not proof that the corresponding Vercel environment variables are absent.

The scanner hardening migration has been committed to the feature branch but has **not** been applied to staging or production. No production deployment or database mutation has been performed.
