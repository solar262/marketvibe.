# MarketVibe market-readiness remediation

Branch: `fix/marketvibe-market-readiness`
Scope: branch-only code and migration preparation. Production is unchanged.

## Changes prepared

1. Stripe checkout now returns HTTP 503 when the Stripe secret is missing; it no longer redirects to a fake demo payment-success page.
2. Stripe webhook now returns HTTP 503 when either signing secret is missing; it no longer acknowledges unverified events as accepted.
3. GDELT-derived candidates no longer inherit the customer's target geography or the publisher's country as property location.
4. Missing or invalid GDELT publication dates remain null instead of being replaced with the current time.
5. GDELT headline-only candidates are marked as evidence unavailable, not verified evidence.
6. Added regression assertions for the payment fail-closed behavior and the source-location/date safeguards.
7. Added a proposed Supabase migration to remove broad public access from `app_settings`, `blog_posts`, `social_posts`, `leads` and `audits`. It has **not** been applied.
8. Added a read-only public GET harness for the England Planning Data brownfield dataset. It never connects to Supabase or writes data.

## Live findings reconfirmed

- Current Vercel project has a recent READY production deployment. This confirms deployment health only, not market readiness.
- The official England brownfield dataset page currently reports 40,269 sites, 296 data providers, a collector run on 5 December 2026, new data found on 5 December 2026, and Open Government Licence v3.0. This is a more recent snapshot than the earlier audit; individual site records still require lifecycle and permission checks.
- Stripe secret and webhook signing secret are absent from the Vercel environment variable listing. Payment-taking therefore remains blocked.
- The active customer search profiles still target Dallas or have no target geography. No profile data was changed.
- Current public policies permit unrestricted reads/updates/inserts on legacy tables, and public role grants also include broad table privileges. The proposed migration removes those paths while preserving server-side service-role access.
- Application code paths found for `leads` and `audits` use the server-only `getSupabaseAdmin()` client. No current code references were found for `app_settings`, `blog_posts` or `social_posts`.

## Remaining gates

- Run the new source harness against the live official API and record actual results. Do not market the planning application dataset as a live feed; use brownfield as site inventory/context only.
- Build an authoritative source adapter and map source-backed fields before enabling UK opportunity discovery. GDELT remains supplementary only.
- Set up UK customer profiles only after the owner confirms the intended initial geography. Do not mutate existing customer profiles silently.
- Apply the security migration only after a backup and a verified application access test. This branch contains the migration but it is not applied to the live Supabase project.
- Add Stripe test credentials and webhook signing secret through Vercel's secure settings, then run test-mode payment, webhook, entitlement, cancellation and refund checks. No credentials were created or changed.
- Verify email delivery, customer onboarding and paid report delivery end-to-end.
- Validate legal operator details and UK GDPR/PECR compliance before prospecting or outbound marketing.

## Safety boundary

No production code deployment, Supabase migration, profile update, secret change, Stripe action, email send, DNS change or paid service activation was performed.

## Deployment verification — 6 December 2026

- Vercel successfully completed a preview build for commit `d3965336791722d41d846ea33f8724cac54b7efd` on `fix/marketvibe-market-readiness`.
- The branch subsequently advanced to `a8263651b2a93ec581d444930b2b44301b1906eb`; the successful preview does not yet include that latest commit.
- Direct Vercel API deployment requests are currently rate-limited by the free daily deployment cap. Do not upgrade the plan or alter production domains to work around this.
- GitHub Actions validation jobs are failing before runner allocation (zero steps, runner ID 0). This is an infrastructure/runner failure, not evidence that the application tests passed or failed.
- Production remains unchanged. The latest branch commit must receive a successful build and route-level verification before merge or domain reassignment.
