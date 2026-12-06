# MarketVibe

MarketVibe is being rebuilt as a practical business platform for the AI era. The product combines free interactive business tools, opportunity intelligence, and a roadmap for AI-assisted workflows that create useful outputs rather than generic chatbot responses.

## Current product

- Public platform: responsive homepage, platform overview, tool library, pricing, and resources.
- Free tools: interactive profit calculators and user-input opportunity scorecards.
- Opportunity intelligence: existing public-signal research, scoring, evidence, deduplication, and delivery modules.
- Commerce: existing Stripe Checkout, webhook handling, entitlements, and paid offers.
- Customer lifecycle: existing Supabase persistence and Brevo transactional/opt-in email paths.

## Current monetization

- Free tool library for organic discovery and activation.
- Proof Pack — €99 one-time.
- Radar — €299/month.
- Growth Desk — €750/month.
- Future: paid AI workspace, one-off AI-generated reports, disclosed affiliate recommendations, and clearly labelled sponsorships.
- Display ads are deferred until organic traffic and user experience justify them.

Do not advertise AI subscriptions or AI features as live until the provider integration, usage metering, saved workspaces, payment entitlements, and end-to-end tests are complete. No income, sales, or market outcomes are guaranteed.

## Technology

- Next.js App Router, React, TypeScript, Tailwind CSS
- Supabase for persistence and access data
- Stripe for checkout, subscriptions, webhooks and entitlements
- Brevo for transactional email and consent-based lifecycle email
- Vercel for hosting and deployment

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Required environment

See `.env.example`. Production payments require the Stripe secret and webhook signing secret. Supabase service-role access must remain server-only. Brevo is used for transactional and opted-in email. No AI model provider key is currently part of the baseline configuration; AI workflows must remain disabled until a provider and spending controls are explicitly configured.

## Tests

```bash
npm run lint
npm test
npm run build
```

## Release policy

- Work on feature branches and verify Preview before production.
- Never merge, deploy production, change DNS, modify production environment variables, or change provider plans without explicit approval.
- Preserve existing Stripe product codes and entitlements unless a migration is planned and tested.
- Do not use fabricated testimonials, customer counts, usage metrics, pipeline values, or revenue claims.
- Verify source provenance and data permissions for all opportunity data.
- Keep sponsored and affiliate placements clearly disclosed.
