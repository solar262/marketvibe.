import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardList, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "MarketVibe | Research Access",
  description: "Discuss UK property research requirements and early access to MarketVibe.",
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-violet-300">Access and pricing</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">A research brief built around your property business.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">MarketVibe is validating its first UK property research workflows. Scope, coverage and delivery need to be agreed before a paid service is offered. We are not taking payments for an unverified data feed.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <ClipboardList className="h-7 w-7 text-violet-300" />
            <h2 className="mt-5 text-xl font-semibold">Start with your brief</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">Tell us your target area, property type and the decisions you need the research to support. We will confirm whether the available public sources can support that brief.</p>
          </article>
          <article className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <ShieldCheck className="h-7 w-7 text-emerald-300" />
            <h2 className="mt-5 text-xl font-semibold">Agree scope before cost</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">Any future price will be clear before work begins. No subscription, automatic renewal or payment is started from this page.</p>
          </article>
        </div>
        <Link href="/contact?offer=property-research" className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-violet-100">Discuss your requirements <ArrowRight className="h-4 w-4" /></Link>
      </section>
    </main>
  );
}