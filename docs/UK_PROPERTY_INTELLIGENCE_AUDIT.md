# MarketVibe UK Property Intelligence — Read-only Technical & Data Source Audit

Audit date: 6 December 2026  
Territory: United Kingdom  
Initial customer segment: all property businesses  
Branch: `strategy/uk-property-intelligence-audit`  
Base: `revamp/marketvibe-ai-platform`  
Status: research and audit only; no application, database, billing, environment, DNS or production changes made.

## Executive decision

Do not build another general-purpose AI platform. Reuse the existing opportunity pipeline, but replace its current broad, loosely configured discovery inputs with a UK-specific, source-governed property intelligence layer.

The first sellable product should be a paid, evidence-backed UK property opportunity report. Recurring monitoring should follow only after source coverage, freshness, accuracy and customer willingness to pay have been demonstrated.

Do not claim comprehensive UK coverage at launch. Start with the datasets that can be evidenced and licensed; label geographic and source coverage on every record and report.

## 1. Existing technical baseline

### Repository and release state

- Repository: `solar262/marketvibe.`
- Default branch: `main`
- Existing visual/product rebuild branch: `revamp/marketvibe-ai-platform`
- Existing draft PR: #41, open and draft; not merged.
- PR #41 includes a generic AI-era platform redesign and calculators, but does not yet implement a UK property intelligence product.
- Vercel Preview attempts for the rebuild have been rejected by the team's free daily deployment API limit. No plan upgrade is authorised.
- The latest inspected Vercel deployment history includes a READY production deployment on `main`; this audit did not deploy or alter it.

### Existing application

- Next.js App Router, TypeScript, Supabase, Stripe, Brevo and Vercel.
- Existing tests include `property-opportunity-sources.test.ts`, `opportunity-lifecycle.test.ts`, `public-opportunity-discovery.test.ts` and operational/payment tests.
- Existing source modules include `src/lib/property-opportunity-integrity.ts` and `src/lib/opportunity-quality.ts`.
- Existing code has normalisation, deduplication, fit/intent/evidence/freshness scoring, qualification, source references, run tracking, delivery and exclusivity concepts. Reuse after verification.

### Current source-engine limitations observed in code

- The property discovery implementation includes GDELT DOC 2.0 news search, not an authoritative UK planning or property register integration.
- The query is keyword-based and location is added as a text phrase; the implementation does not explicitly enforce UK country scope.
- Candidate conversion assigns the customer's configured target location to the candidate's company location, rather than independently proving the article's actual property location.
- Missing GDELT publication dates fall back to the current time, which can make undated material appear fresh. This must be changed to preserve an unknown date and reduce confidence.
- The current property source test fixture is Dallas, Texas, not a UK validation fixture.
- GDELT is suitable only as a supplementary news-discovery signal, not as proof of a planning application, land ownership, project award or buyer intent.

## 2. Supabase baseline (read-only inspection)

Project: `marketvibe` (`yzphhszvrigxllxokfbi`), region `eu-west-1`, status `ACTIVE_HEALTHY`.

Observed table counts:
- `opportunities`: 103 rows.
- `opportunity_source_runs`: 1,099 rows.
- `opportunity_source_errors`: 9 rows.
- `customer_search_profiles`: 2 rows.
- `marketvibe_provider_configurations`: 12 rows.
- `marketvibe_provider_runs`: 0 rows.
- `marketvibe_company_evidence`: 305 rows.
- `marketvibe_buyer_companies`: 369 rows.
- `marketvibe_score_breakdowns`: 522 rows.

These are database counts, not counts of current, saleable opportunities or customers.

### Important data-quality findings

- Both active customer search profiles are not configured for the UK: one targets Dallas, United States; the other has no target locations.
- All 103 rows in the inspected `opportunities` table were either REJECTED or EXPIRED. The records included 18 UK public-RSS records marked EXPIRED, 29 US public-RSS records marked REJECTED, 20 public-RSS records with missing country marked REJECTED, and further rejected records from US and other sources.
- Recent cron discovery, verification and delivery runs on 6 December completed with zero records discovered in the latest run; the discovery run's error summary showed an empty `sources_attempted` list.
- Historical discovery totals show records have previously been collected and qualified, but this does not demonstrate a current, UK-ready inventory.
- Configured public RSS sources have historical timeout errors. The observed examples include RFPmart RSS feeds; commercial reuse rights and publisher terms have not been established in this audit.
- The `licensed_json_opportunities` provider is disabled and explicitly blocked until a feed URL and documented licence basis are supplied.
- The `vercel_cron` provider is marked Degraded because production schedule and secret status need verification.
- The Stripe provider registry row is marked disabled / not configured. This must be reconciled with the application Stripe integration before selling a new product; do not assume the live billing state from the registry alone.

### Security review — high priority, no changes made

The Supabase security advisor reported 69 public-schema tables with RLS enabled but no policies. That can be intentional for server-only tables, but it requires a documented access model.

More importantly, the inspected existing public policies include broad policies:
- `app_settings`: public SELECT and public UPDATE with unrestricted `true` conditions.
- `blog_posts`: public SELECT, INSERT and UPDATE with unrestricted conditions.
- `social_posts`: public ALL operations with unrestricted conditions.
- `leads` and `audits`: public SELECT with unrestricted conditions.

These policies warrant an urgent, table-by-table exposure review. The audit did not test unauthenticated access and did not change policies, grants or data. Before adding customer data, confirm which tables are exposed through the Data API, whether public grants are necessary, and move privileged operations behind server-only authorization. Never expose the Supabase service-role/secret key to a browser.

## 3. UK data-source assessment

### Tier 1 — suitable candidates for controlled proof-of-concept

#### England: Planning Data API
- Official API: https://www.planning.data.gov.uk/docs
- Provides planning and housing datasets, including planning applications, brownfield land, local planning authority boundaries and planning constraints.
- Useful for planning/development activity and location context.
- Critical limitation: local planning authorities are not currently required to share application data to this specification. Coverage must be measured by authority and dataset.
- API is documented as beta; changes may occur. The documentation records a 10,000-result cap in certain entity searches and recommends narrower queries/bulk downloads for large datasets.
- Decision: first planning-data proof of concept; store coverage metadata and never interpret missing results as proof of no planning constraints or applications.

#### England and Wales: HM Land Registry Price Paid Data
- Official guidance: https://www.gov.uk/guidance/about-the-price-paid-data
- Downloads: https://www.gov.uk/government/statistical-data-sets/price-paid-data-downloads
- Commercial and non-commercial reuse is allowed under the Open Government Licence, subject to OGL conditions and required attribution.
- Published monthly; latest data can be incomplete or amended. It is transaction evidence, not a live listing feed or direct buyer-intent signal.
- Required attribution from current guidance: “Contains HM Land Registry data © Crown copyright and database right 2021. This data is licensed under the Open Government Licence v3.0.”
- Decision: use for area/transaction context and trend analysis, not as a standalone lead source.

#### UK: Companies House API
- Developer portal: https://developer.company-information.service.gov.uk/
- Getting started: https://developer.company-information.service.gov.uk/get-started/
- API requires registered credentials. Default rate limit is 600 requests per five-minute period; exceeding it triggers 429 responses and attempts to bypass limits can lead to bans.
- Useful for company identity, status and company-level enrichment, not evidence that a firm has an active property requirement.
- Decision: optional enrichment after the property opportunity itself is independently evidenced. Keep API keys server-side and follow developer terms.

#### UK public procurement: Find a Tender / Contracts Finder
- Government OCDS overview: https://www.gov.uk/government/publications/open-contracting
- Find a Tender OCDS release package API: https://www.find-tender.service.gov.uk/api/1.0/ocdsReleasePackages
- Useful for construction, refurbishment, maintenance and public-property contract opportunities.
- These are procurement notices, not the complete private construction or property market.
- Decision: useful separate opportunity category for builders and contractors. Retain the notice ID, buyer, deadline, stage, source URL and original publication date.

### Tier 2 — geographic expansion candidates; licence/coverage validation still required

#### Scotland
- Data catalogue/API guidance: https://data.gov.scot/help/technical-support/how-to-access-the-data-using-the-api
- Planning Applications - Scotland dataset: https://www.data.gov.uk/dataset/e3d2d4a3-0028-4ad3-af32-b4f5fe32cab9/planning-applications-scotland1
- Dataset metadata says all 34 planning authorities were providing data daily as at 13 November 2025, and public access has no access constraints.
- However, the dataset catalogue's licence field is “Not set”. Do not assume commercial reuse is permitted until the publisher confirms the licence basis.
- Decision: technical pilot may inspect schema and coverage; no commercial ingestion or redistribution until licence is confirmed.

#### Wales
- Welsh Government says planning applications are publicly available through local planning authorities and provides a national submission portal, but this research did not establish a single, documented, licensed national public application-data API suitable for commercial ingestion.
- Relevant government guidance: https://www.gov.wales/comment-planning-application and https://www.gov.wales/open-data-publication-guide-html
- Decision: investigate individual authority open-data endpoints and DataMapWales/OpenDataWales metadata. Do not promise nationwide live planning feed coverage.

#### Northern Ireland
- Official annual planning statistics datasets are available under OGL, but the identified dataset is annual/statistical rather than a live site-level opportunity feed.
- Source: https://www.data.gov.uk/dataset/77d2f25e-cc5a-495a-9e6c-d2fe2e3b6869/northern-ireland-planning-statistics-annual-dataset
- Decision: use for market context only unless an authority-level live source with commercial reuse terms is verified.

### Tier 3 — not approved for automated ingestion yet

- Existing RFP/RSS feeds: historical timeouts observed; commercial reuse, attribution, data completeness and source terms unverified.
- GDELT DOC 2.0: supplementary global news search only. It must not be used to label a record as a verified planning application or live property lead. Preserve original article publication time; never replace a missing date with the current time.
- General search engines, social networks and property portals: no automated scraping or bulk copying without documented permission and applicable API/contract rights.
- LinkedIn/Sales Navigator: current provider configuration describes owner-initiated visible-card imports and says unattended automation is disabled. Preserve that boundary.

## 4. Compliance and product controls

- Maintain a source registry with publisher, dataset, licence, commercial-use basis, attribution, allowed storage/redistribution, rate limits, geography, update schedule, last successful check and owner.
- Store source record ID, canonical source URL, original publication date, capture date, last verification date, source jurisdiction, location evidence and source checksum.
- Keep a clear distinction between: raw signal, source-verified fact, inferred opportunity and human/customer-confirmed outcome.
- Do not infer the property's exact location from a customer's search area.
- Do not infer publication dates when missing.
- Do not sell personal contact lists or use public contact data as a shortcut around UK GDPR/PECR.
- ICO B2B guidance: https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/
- ICO marketing detail: https://ico.org.uk/for-organisations/advice-for-small-organisations/direct-marketing-and-data-protection/marketing-and-data-protection-in-detail/
- Corporate subscribers and sole traders/partnerships have different PECR rules; personal data remains subject to UK GDPR, and objections/opt-outs must be honoured. Treat uncertain subscriber type conservatively.

## 5. Recommended V1 product scope

### Product
A customer-configured UK Property Opportunity Report, followed by recurring Radar monitoring.

### First opportunity categories
1. Planning application / planning permission events (coverage-labelled; England first).
2. Brownfield and development-site context.
3. Public construction/property procurement notices.
4. Transaction and local market context from Land Registry.
5. Company identity/context enrichment from Companies House.

### Customer onboarding
- Business type: agent, developer, builder/contractor, commercial property, investor, property services, other.
- Geographic targets: postcode, local authority, town/region; explicit nation.
- Opportunity categories and exclusions.
- Minimum relevance threshold.
- Delivery preference and subscription entitlement.

### Opportunity record
- Unique source ID and source URL.
- Source and dataset licence reference.
- Jurisdiction and exact geographic evidence.
- Original publication/decision date (nullable, never fabricated).
- Capture and verification timestamps.
- Event type and lifecycle state.
- Property/site identifier, address/postcode and coordinates only where source-backed.
- Summary of the underlying fact.
- Opportunity interpretation clearly labelled as inference.
- Relevance score with component breakdown.
- Evidence quality/confidence and reason.
- Status, duplicate key and last checked timestamp.

### Commercial sequence
- Paid report: proposed £39–£79 test range (validate willingness to pay).
- Radar: proposed £59–£119/month test range.
- Pro: defer until usage, data costs and retention are measured.
- These are experiments, not established market prices.
- Do not launch a consumer product or display advertising until B2B product-market evidence exists.

## 6. Implementation sequence

### Gate 0 — protect and establish baseline
- Preserve production and all existing data.
- Review public Supabase policies and role grants before new customer-facing data is added.
- Verify current Stripe integration, webhook and entitlements in a non-production test environment.
- Record Vercel deployment limits; no plan upgrade.

### Gate 1 — prove sources (no customer sales claims)
- Build read-only source adapters for England Planning Data, Land Registry and procurement notices.
- Test one representative local authority and several property/business categories.
- Record response counts, freshness, pagination, missing fields, duplicates, coverage and source errors.
- Establish the source-specific licence/attribution register.
- Do not write to the live production database.

### Gate 2 — build a separate UK pipeline
- Introduce provider adapters and jurisdiction-aware source metadata.
- Normalize events into the existing opportunity model only after mapping and migration review.
- Preserve raw source provenance.
- Add source coverage and freshness indicators.
- Add UK fixtures and regression tests.
- No production schema migration.

### Gate 3 — paid report preview
- Create a clearly labelled sample report and customer-configurable report preview.
- Add test-mode checkout and delivery using a non-production environment.
- Test access controls and source citations.
- Measure cost per report.

### Gate 4 — subscription and release approval
- Add monitoring schedules, saved opportunities and alerts only after the paid report is reliable.
- Verify recurring billing, cancellation, refunds and entitlements.
- Complete security and data-quality checks.
- Present preview URL, test evidence, known coverage gaps, expected costs and rollback plan for explicit production approval.

## 7. Immediate blockers and priorities

1. **Security:** broad public RLS policies on `app_settings`, `blog_posts` and `social_posts` need review; `leads` and `audits` are publicly readable under their current policies.
2. **UK data readiness:** active profiles are not configured for UK targeting; existing inventory is rejected/expired and not a saleable UK feed.
3. **Source governance:** existing RSS source rights are unverified and historic fetches timed out; licensed JSON feeds are blocked pending a licence basis.
4. **Automation:** provider registry marks Vercel Cron degraded; recent discovery run attempted no sources.
5. **Billing:** provider registry's Stripe state must be reconciled with actual application configuration before taking payments for the new product.
6. **Coverage:** England Planning Data is incomplete at local authority level; Scotland dataset licence is not set; Wales and Northern Ireland require separate source mapping.

## 8. Explicit non-actions

This audit did not:
- merge PR #41;
- deploy or modify production;
- change DNS or Vercel settings/billing;
- read or modify secret values;
- change Supabase schema, RLS policies, grants or records;
- enable new providers or cron jobs;
- send emails or marketing;
- activate paid APIs or services.

Next engineering action: create a local/preview-only proof-of-source harness and test the England Planning Data API plus Land Registry data against a small sample geography, with no production writes.
