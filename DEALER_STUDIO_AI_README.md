# Dealer Studio AI — MVP
UK launch, English and German output. Built on a separate branch from main; no production release is included.

## Working in this MVP
- Responsive marketing homepage, pricing explainer and vehicle studio.
- Required vehicle brief validation.
- Generation endpoint with two modes:
  - OpenAI API mode when OPENAI_API_KEY is configured (model defaults to gpt-4o-mini; optional OPENAI_MODEL override).
  - Clearly labelled deterministic starter mode when no AI key is configured.
- English and German sales copy, SEO descriptions and enquiry replies, plus Facebook, Instagram, short-video script and buyer FAQs.
- Copy individual sections and download the complete pack as plain text.
- Recent packs saved in browser local storage only.

## Optional environment
- OPENAI_API_KEY: enables AI generation. Keep server-only; never use NEXT_PUBLIC_.
- OPENAI_MODEL: optional model override.

No Supabase migration, Stripe configuration, customer account, cloud sync, bulk inventory import, email sending, or live social publishing has been enabled. Pricing is a proposed validation hypothesis; checkout is intentionally not represented as active.

## Validation checklist
- npm run lint
- npm run build
- Exercise POST /api/generate with valid and invalid vehicle payloads.
- Verify English-only, German-only and bilingual output.
- Verify copy and .txt download in desktop and mobile browsers.
- Confirm public/google33537709fbd10e24.html remains present.

## Safety
- Vehicle facts come only from dealer-entered data.
- Never fabricate mileage, features, history, MOT, warranty, ownership, emissions, condition or availability.
- All output is draft copy and must be reviewed by the dealer before publishing.
- Do not scrape third-party marketplaces or auto-publish without platform permission.
- Do not enable billing until Stripe product/price IDs, webhook handling, customer access and refund terms are configured and tested.
