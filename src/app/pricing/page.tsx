import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Radar, Search, Sparkles } from "lucide-react";
import { CheckoutButton } from "@/components/CheckoutButton";

export const metadata: Metadata = {
  title: "MarketVibe Pricing | Free Tools & Opportunity Intelligence",
  description: "Start with free business tools, then pay for specialist buyer-intent intelligence when you need ongoing opportunity research and delivery.",
};

const features = [
  "Public source context where available",
  "Clear opportunity and pain-point summaries",
  "Practical outreach angles",
  "Downloadable delivery",
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <section className="border-b border-white/10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(124,58,237,0.2),transparent_34rem)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/[0.07] px-3 py-1.5 text-xs font-semibold text-violet-200"><Sparkles className="h-3.5 w-3.5" /> Simple, transparent pricing</p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">Start free. Pay when you need more.</h1>
            <p className="mt-5 text-lg leading-8 text-slate-300">Use the free tool library to research ideas and check your numbers. Upgrade to specialist opportunity intelligence when you need sourced prospecting signals and recurring delivery.</p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-4">
            <article className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-6">
              <Search className="h-7 w-7 text-sky-300" />
              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-sky-200">Free toolkit</p>
              <h2 className="mt-2 text-3xl font-semibold">€0</h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">Explore interactive calculators and structured business opportunity scorecards.</p>
              <ul className="mt-5 space-y-3 text-sm text-slate-300">
                {["No account required", "Instant calculator results", "Business planning scorecards"].map((item) => <li key={item} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-300" />{item}</li>)}
              </ul>
              <Link href="/tools" className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-950 hover:bg-violet-100">Explore free tools <ArrowRight className="h-4 w-4" /></Link>
            </article>

            <article className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-6">
              <Sparkles className="h-7 w-7 text-violet-300" />
              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-violet-200">One-time research</p>
              <h2 className="mt-2 text-3xl font-semibold">€99</h2>
              <p className="mt-1 text-xs text-slate-500">Proof Pack · one-off</p>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">A focused buyer-intent opportunity pack to evaluate signal quality before committing to ongoing delivery.</p>
              <ul className="mt-5 space-y-3 text-sm text-slate-300">{features.map((item) => <li key={item} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-300" />{item}</li>)}</ul>
              <CheckoutButton product="proof_pack" className="mt-7 inline-flex w-full items-center justify-center rounded-xl border border-violet-300/30 bg-violet-300/10 px-4 py-3 text-sm font-bold text-white transition hover:bg-violet-300/20">Buy Proof Pack</CheckoutButton>
            </article>

            <article className="flex flex-col rounded-2xl border border-violet-300/40 bg-gradient-to-b from-violet-500/[0.12] to-white/[0.035] p-6 shadow-xl shadow-violet-950/20">
              <Radar className="h-7 w-7 text-fuchsia-300" />
              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-fuchsia-200">Recurring intelligence</p>
              <h2 className="mt-2 text-3xl font-semibold">€299</h2>
              <p className="mt-1 text-xs text-slate-500">Radar · per month</p>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-300">Ongoing access to a focused buyer-intent workflow for teams that need repeatable opportunity research.</p>
              <ul className="mt-5 space-y-3 text-sm text-slate-200">{["Recurring opportunity feed", "Signal context and scoring", "Saved opportunities and exports", "Dashboard access"].map((item) => <li key={item} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-300" />{item}</li>)}</ul>
              <CheckoutButton product="radar" className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-950 transition hover:bg-violet-100">Start Radar</CheckoutButton>
            </article>

            <article className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.035] p-6">
              <Radar className="h-7 w-7 text-sky-300" />
              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-sky-200">Managed intelligence</p>
              <h2 className="mt-2 text-3xl font-semibold">€750</h2>
              <p className="mt-1 text-xs text-slate-500">Growth Desk · per month</p>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">A more tailored opportunity workflow for businesses that need niche and territory focus with reporting.</p>
              <ul className="mt-5 space-y-3 text-sm text-slate-300">{["Custom niche and territory focus", "Weekly opportunity delivery", "Priority filtering and reporting", "Priority support"].map((item) => <li key={item} className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-300" />{item}</li>)}</ul>
              <CheckoutButton product="growth_desk" className="mt-7 inline-flex w-full items-center justify-center rounded-xl border border-sky-300/30 bg-sky-300/10 px-4 py-3 text-sm font-bold text-white transition hover:bg-sky-300/20">Start Growth Desk</CheckoutButton>
            </article>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-6 text-slate-500">Opportunity availability, source coverage and delivery cadence depend on configured sources and verified data. MarketVibe does not guarantee sales, revenue or conversion outcomes. AI workspace subscriptions are not advertised until the underlying paid AI workflows are implemented and tested.</p>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold">Not sure where to start?</h2>
        <p className="mt-3 text-sm leading-7 text-slate-400">Try the free tools first. If you need sourced buyer-intent opportunities, start with the one-off Proof Pack.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/tools" className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 hover:bg-violet-100">Use free tools</Link>
          <Link href="/contact" className="rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/5">Ask a question</Link>
        </div>
      </section>
    </main>
  );
}
