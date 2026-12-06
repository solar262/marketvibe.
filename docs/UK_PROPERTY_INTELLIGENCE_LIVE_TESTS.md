# MarketVibe UK Property Intelligence — Live Source, Security and Billing Test Results

Test date: 6 December 2026  
Scope: read-only validation only  
Repository: solar262/marketvibe.  
Branch: strategy/uk-property-intelligence-audit  
Production: unchanged

## Executive result

- England Planning Data API: live JSON endpoint responded successfully with actual records.
- England Planning Data planning-application dataset: 100,627 records are listed, but only 6 data providers; collector last ran 17 September 2025 and new data was last found 17 September 2025. This is stale for a product marketed as live/new planning leads. Do not use it as a live-alert source until freshness improves.
- England brownfield-land dataset: 37,505 records, 354 providers, collector last ran 10 August 2026, new data last found 7 August 2026, OGL v3.0. Useful for development-site intelligence, but individual entries can be historic and need per-record dates/status checks.
- HM Land Registry Price Paid Data: official October 2026 monthly CSV release page exists (published 27 November 2026; listed file size 17.9 MB); the official page confirms OGL commercial reuse for core data but restricts some embedded Address Data. The CSV binary itself could not be downloaded/parsed in this test environment, so payload-level parsing is NOT marked verified.
- Supabase security: confirmed broad public policies and public-role grants require owner review.
- Billing: current Vercel project environment listing contains no Stripe secrets/price identifiers and no Supabase service-role key; provider registry says Stripe is disabled/not configured. Existing checkout code explicitly falls back to demo mode without Stripe secret. Do not sell the new product until a separate test-mode billing setup is verified.

## 1. England Planning Data API live test

Official documentation: https://www.planning.data.gov.uk/docs

Tested official API response linked from the documentation:
https://www.planning.data.gov.uk/entity.json?dataset=planning-application&start_date_year=2025&start_date_month=5&start_date_day=1&start_date_match=since&limit=100&offset=0

Observed:
- HTTP/API response was returned as JSON.
- Response contained 2 records in the exposed sample response.
- Both records contained planning application references, addresses, descriptions, start dates, decision dates, decisions, organisation IDs and local-authority documentation URLs.
- Examples included references AWDM/0550/25 and AWDM/0553/25 in West Sussex/Worthing.
- This proves the API endpoint returns structured planning records; it does not prove broad or current nationwide coverage.

Official planning-application dataset metadata:
https://www.planning.data.gov.uk/dataset/planning-application

- Listed total: 100,627 planning applications.
- Data providers: 6.
- Collector last ran: 2025-09-17.
- New data last found: 2025-09-17.
- Origin: data created by MHCLG; the page says it will be replaced with data from authoritative sources when available.
- Licence: Open Government Licence v3.0.

Decision:
- Do not market this dataset as live planning application monitoring.
- It may be used for historical planning context with a conspicuous last-updated date.
- Investigate direct local-authority registers or authorised APIs only after checking each authority's terms and access method.
- Never interpret absence of a record as evidence that no application exists.

## 2. Brownfield-land API and dataset test

Official dataset page:
https://www.planning.data.gov.uk/dataset/brownfield-land

Observed dataset metadata:
- Total: 37,505 sites.
- Data providers: 354.
- Collector last ran: 2026-08-10.
- New data last found: 2026-08-07.
- Origin: authoritative sources.
- Licence: Open Government Licence v3.0.
- Dataset description says it is a register of brownfield sites suitable for inclusion in brownfield land registers and may help identify development sites.

The official API example for Lambeth (LPA entity 626195) returned multiple brownfield records with:
- Site reference and site name.
- Coordinates/point geometry.
- Site description and area.
- Ownership status.
- Planning permission status/type/date.
- Potential dwelling counts.
- Links to planning history and source/site plan.

Caveat:
The sample contained historical planning permission dates (including dates from 2014–2017). A successful current collector run does not mean every site is a new opportunity. Treat brownfield records as a development-site inventory/context layer, not a new lead feed. Verify site lifecycle, current permission status, ownership and local authority source before presenting an actionable opportunity.

## 3. HM Land Registry Price Paid Data test

Official monthly dataset page:
https://www.gov.uk/government/statistical-data-sets/price-paid-data-october-2026

Observed:
- October 2026 release published 27 November 2026.
- Monthly CSV link is listed at 17.9 MB.
- Official update cadence: 20th working day of each month.
- Core Price Paid Data is licensed under OGL v3.0, including commercial reuse, subject to OGL conditions and attribution.
- Required attribution: "Contains HM Land Registry data © Crown copyright and database right 2021. This data is licensed under the Open Government Licence v3.0."
- Important separate rights: Price Paid Data address fields incorporate Ordnance Survey AddressBase Premium and Royal Mail PAF data. Official guidance says address data is permitted for personal/non-commercial use and residential property price information services; other use requires contacting Royal Mail.

Payload test limitation:
- The official GOV.UK monthly page and CSV link were verified.
- The linked CSV binary download was inaccessible from this test environment, so its rows, headers and row counts were not parsed.
- Do not claim a successful payload ingestion or build an automated bulk pipeline until a small authorised download is parsed and field-level rights are reviewed.

Decision:
Use only permitted fields for aggregated area/property price intelligence at first. Do not redistribute raw address/PAF-derived fields for broad commercial prospecting without confirming the additional rights.

## 4. Supabase security review

Project: marketvibe / yzphhszvrigxllxokfbi.

Security advisor currently reports:
- 69 tables with RLS enabled and no policies (INFO-level advisor).
- This alone does not mean the tables are publicly readable; with RLS enabled and no policy, access is generally denied. Confirm intended server-side access patterns before changing anything.

Confirmed broad public policies and matching anon/authenticated grants:
- `app_settings`: public SELECT and UPDATE, USING/WITH CHECK true.
- `blog_posts`: public SELECT, INSERT and UPDATE, with unrestricted true policies.
- `social_posts`: public ALL operations with unrestricted true policies.
- `leads`: public SELECT with unrestricted true policy.
- `audits`: public SELECT with unrestricted true policy.

The role `public` includes anonymous and authenticated users. These policy/grant combinations create potential exposure and/or tampering paths. No unauthenticated API request was performed and actual exploitable data exposure has not been demonstrated in this test. Treat the policies as high-priority remediation candidates.

Recommended remediation plan (not executed):
1. Identify the intended public columns/records and the application paths that use each table.
2. Remove public write policies from settings, blog and social tables; restrict writes to trusted server-side/admin roles.
3. Restrict leads and audits to authenticated owner/admin or appropriate tenant-scoped policies; do not make raw lead/audit tables public.
4. Review grants as well as RLS policies; RLS is not a substitute for an intentional privilege model.
5. For the 69 no-policy tables, document server-only access and verify no direct client code depends on anon/authenticated table access.
6. Test with anon, authenticated non-owner, owner/admin and service-role identities in a disposable/preview environment before any production policy changes.

No RLS policies, grants, tables or records were changed.

## 5. Billing and server-side configuration review

Current Vercel project: marketvibe1 / prj_srkICRrgLdPYm10vgiAc0RNUOcRS.

The project environment variable listing (decrypted values not requested) contained only:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- NEXT_PUBLIC_APP_URL
- CRON_SECRET
- ADMIN_SESSION_SECRET
- CUSTOMER_ACCESS_SECRET

It contained no Stripe secret, webhook secret or Stripe price ID variables. The listing reported zero hidden production environment variables.

The same listing contained no `SUPABASE_SERVICE_ROLE_KEY`. The app's setup code checks for a server-side service-role key before enabling durable server writes; this needs confirmation in the live application runtime and a secure setup plan. Do not infer the secret value or request it in chat.

Supabase provider registry:
- Stripe provider identifier: `stripe`.
- enabled: false.
- credential_state: `not_configured`.
- health_status: `Blocked`.
- health message: configure Stripe secret and product identifiers.

Repository code review:
- `src/app/api/checkout/route.ts` returns `mode: "demo"` and a demo payment-success URL when `STRIPE_SECRET_KEY` is absent.
- `src/lib/stripe-webhook-handler.ts` returns a demo acknowledgement if either `STRIPE_SECRET_KEY` or `STRIPE_WEBHOOK_SECRET` is absent.
- Thus the checkout endpoint can appear to complete a journey without collecting real money if demo mode is used.

Historical repository handoff notes describe a successful Stripe test-mode payment/webhook in a previous branch/preview on 31 July 2026. That historical test does not establish that the current Vercel project has active Stripe credentials or that current production billing works.

Decision:
- Do not present current checkout as live billing.
- Do not sell the new report or subscriptions until a dedicated Stripe test-mode environment, products/prices, signed webhook and entitlement flow are verified.
- Do not add or reveal secrets during this audit.
- Do not make a production billing configuration change without explicit approval.

## 6. Revised source strategy for MarketVibe V1

### First usable intelligence layers
1. Brownfield land inventory: development-site context, with record-level age and status labels.
2. Planning application data: historical context only until freshness is restored or direct local authority feeds are authorised and validated.
3. Land Registry Price Paid Data: aggregated price/transaction context using only fields whose commercial rights are clear.
4. Procurement notices: separate live tender/opportunity category, with notice deadline/status and original source links.
5. Companies House: company identity enrichment only, not buying-intent evidence.

### What V1 must not claim
- Complete UK coverage.
- Live planning application alerts from the current central planning-application dataset.
- That an old brownfield site record is a new lead.
- That Land Registry sales identify a motivated seller, buyer or development opportunity.
- That a public company record indicates active purchasing intent.
- That checkout or subscription is live before real Stripe test-mode verification.

## 7. Next safe actions

1. Build a read-only local/preview source harness for Planning Data and permitted Land Registry fields. Do not write to production Supabase.
2. Prepare a security remediation migration proposal only after table ownership and application access paths are mapped. Do not apply it to production.
3. Configure and verify test-mode billing only after the owner approves the required environment changes.
4. Present a preview build and a separate production release checklist for explicit approval.

## Non-actions
No production deployment, database migration, RLS/grant change, provider enablement, Stripe setup, plan upgrade, DNS change, live customer email or paid API activation occurred during these tests.
