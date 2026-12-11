# MarketVibe AI Platform — Product & Revenue Blueprint

Status: Active rebuild plan
Branch: revamp/marketvibe-ai-platform
Production safety: Preview-only until explicitly approved

## Product direction

MarketVibe becomes an AI-powered business growth platform for solo founders, creators, freelancers, agencies, and small businesses. It combines practical AI software, market/opportunity intelligence, and a discoverable library of free tools.

It is not a generic AI directory, an “AI makes money for you” promise, or a thin wrapper around one model. Every paid feature must produce a concrete work output or measurable workflow improvement.

## Target users and jobs to be done

1. Solo founders and creators: choose viable offers, validate demand, plan content, and calculate realistic unit economics.
2. Freelancers and agencies: research prospects, identify buying signals, prepare tailored outreach, and manage a pipeline.
3. Small businesses: create campaign briefs, landing-page copy, SEO plans, and repeatable marketing workflows.

## Revenue model (ranked by time-to-validation)

1. Paid software subscriptions: recurring access to saved workspaces, usage allowances, reusable workflows, market intelligence, and exports.
2. One-off paid outputs: market opportunity reports, campaign packs, competitor briefs, and prospect research packs.
3. Affiliate commissions: clearly disclosed recommendations for relevant software and services; no pay-to-rank claims.
4. Sponsorships and paid placements: clearly labelled placements in relevant tools, guides, newsletters, or directories once traffic and audience fit are demonstrated.
5. Display advertising: only after meaningful organic traffic exists; do not clutter the product experience or sacrifice conversion for premature ad inventory.
6. Existing buyer-intent products: retain as a specialist module while validating whether the original Proof Pack / Radar / Growth Desk offers deserve continued prominence.

No revenue is guaranteed. No fabricated testimonials, customer counts, usage metrics, pipeline values, “live” activity, or performance claims.

## Product architecture

- Public acquisition layer: fast, accessible, SEO-ready homepage, tool directory, practical guides, changelog, and newsletter opt-in.
- Free utility layer: genuinely useful calculators, checklists, generators, and previews that work without an account where practical.
- AI workspace: account-based saved projects, AI-assisted research and creation, history, exports, and transparent usage limits.
- Opportunity intelligence: existing lead discovery, evidence, scoring, deduplication, and delivery capabilities; preserve source links, provenance, freshness, and consent safeguards.
- Commerce: existing Stripe checkout, webhooks, entitlements, and customer delivery. Reuse rather than duplicate.
- Lifecycle: existing Brevo integration for opted-in updates, onboarding, receipts, and product education.
- Measurement: analytics events for acquisition, activation, tool completion, signup, checkout start, purchase, retention, and refunds.

## Product experience

The visual system should feel like a modern, premium software product: editorial typography, warm neutral/ink base, electric violet/blue accents used sparingly, clear hierarchy, real product UI previews, strong whitespace, and responsive layouts. Avoid generic purple gradients everywhere, fake dashboard numbers, decorative cards without function, and invented social proof.

Navigation should lead to: Platform, AI Tools, Opportunity Intelligence, Pricing, Resources, and Sign in.

## Commercial principles

- Lead with a real free outcome, not a vague waitlist.
- Show a working preview and sample output before asking for payment.
- Make the free-to-paid upgrade boundary explicit.
- Price around value and operating cost; don't sell unlimited AI usage without cost controls.
- Keep provider/model costs observable and set per-user quotas and abuse limits.
- Track activation and conversion before adding more features.
- Sponsorships and affiliate links must be disclosed.
- Ads must be labelled and must not imitate editorial recommendations.
- Respect privacy, consent, data protection, platform terms, and email opt-in requirements.
- Never fabricate leads, scrape restricted sources, or send unsolicited bulk outreach.

## Delivery sequence

### Phase 0 — Trust and foundation
- Remove unverified metrics and testimonials.
- Establish a clear platform proposition and consistent navigation.
- Audit existing routes, integrations, data flows, billing, and environment requirements.
- Preserve working Stripe, Supabase, Brevo, authentication, and lead-intelligence paths.
- Establish event tracking and a truthful status/feature matrix.

### Phase 1 — Conversion-ready public platform
- Rebuild homepage, navigation, product overview, pricing, and footer.
- Make free tools discoverable and link each tool to a useful next step.
- Publish real sample outputs and transparent product limits.
- Add a clear, consent-based email capture path.

### Phase 2 — Paid AI workspace
- Prioritize a small set of high-value workflows: business opportunity validation, campaign/content brief generation, and prospect research.
- Save outputs to user workspaces and support export.
- Connect payments to verified entitlements and usage metering.
- Do not expose AI actions that are only decorative or return hard-coded demo answers.

### Phase 3 — Organic acquisition and partner revenue
- Build a focused SEO cluster around actual tool use cases.
- Publish original, useful guides with calculators/tools embedded.
- Add relevant disclosed affiliate recommendations and sponsor inventory.
- Defer display ads until traffic is large enough to justify the UX and revenue trade-off.

### Phase 4 — Retention and optimisation
- Measure activation, paid conversion, churn, repeat usage, refund rate, and contribution margin.
- Improve based on observed funnel data, not vanity metrics.
- Add automation only where it reduces real work and has monitoring/failure recovery.

## Safety and release rules

- All redesign work is isolated on this branch and Vercel Preview.
- Do not merge to main, deploy production, change DNS, rotate secrets, or change billing/provider plans without explicit approval.
- Do not modify production environment variables.
- Do not break or silently repurpose existing paid entitlements.
- Every release must pass build, tests, route smoke checks, and preview QA.
- Record blockers and evidence; never label a feature “live” unless verified.
