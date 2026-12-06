import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Database, FileCheck2, MapPinned, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "MarketVibe | Research Method",
  description: "How MarketVibe plans to turn public UK property data into traceable research context.",
};

const steps = [
  [Database, "Collect public context", "Start with permitted public datasets and retain the original source, reference and relevant dates."],
  [MapPinned, "Confirm the location", "Use a property location only when the source supports it. Never substitute a publisher location or customer target area."],
  [FileCheck2, "Check the lifecycle", "Treat brownfield registers as site inventory. Check current planning position, ownership and status before calling anything actionable."],
  [ShieldCheck, "Show the limitations", "Separate source facts, derived context and checks that remain outstanding. Do not invent confidence scores or promise outcomes."],
] as const;

export default function EnginePage() {
  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.2),transparent_34rem)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="text-sm font-semibold text-violet-300">Research method</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">Evidence first. Assumptions clearly labelled.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">MarketVibe is developing a research workflow for UK property businesses. The aim is to make public property context easier to inspect without presenting incomplete records as verified leads.</p>
          <div className="mt-8">
            <Link href="/contact?offer=property-research" className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-violet-100">Discuss a research brief <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8">
        {steps.map(([Icon, title, body]) => (
          <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <Icon className="h-7 w-7 text-violet-300" />
            <h2 className="mt-5 text-xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-7 text-slate-400">{body}</p>
          </article>
        ))}
      </section>
    </main>
  );
}