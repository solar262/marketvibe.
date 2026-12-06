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
    <main className="min-h-screen bg-[#F3F0E7] text-[#18231F]">
      <section className="border-b border-[#D8D5C9] bg-[radial-gradient(circle_at_top,rgba(184,108,75,0.14),transparent_34rem)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <p className="text-sm font-semibold text-[#A85F43]">Research method</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">Evidence first. Assumptions clearly labelled.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#59675F]">MarketVibe is developing a research workflow for UK property businesses. The aim is to make public property context easier to inspect without presenting incomplete records as verified leads.</p>
          <div className="mt-8">
            <Link href="/contact?offer=property-research" className="inline-flex items-center gap-2 rounded-xl bg-[#142B26] px-5 py-3.5 text-sm font-bold text-[#F8F5EC] transition hover:bg-[#25483D]">Discuss a research brief <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-14 sm:px-6 md:grid-cols-2 lg:px-8">
        {steps.map(([Icon, title, body]) => (
          <article key={title} className="rounded-2xl border border-[#D8D5C9] bg-white/60 p-6">
            <Icon className="h-7 w-7 text-[#A85F43]" />
            <h2 className="mt-5 text-xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-7 text-[#6B756D]">{body}</p>
          </article>
        ))}
      </section>
    </main>
  );
}