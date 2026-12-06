import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Calculator, Database, Radar, ShieldCheck, Workflow } from "lucide-react";

export const metadata: Metadata = {
  title: "The MarketVibe Platform | Tools, Research & Opportunity Intelligence",
  description: "Explore the MarketVibe approach to business research: practical tools, decision support, public opportunity signals and evidence-led workflows.",
};

const layers = [
  [Calculator, "Practical tools", "Interactive calculators and guided scorecards help you test assumptions before you commit time or money."],
  [BrainCircuit, "AI-assisted workflows", "The platform roadmap is focused on AI that creates useful research and business outputs, with clear limits and transparent usage—not novelty chatbots."],
  [Radar, "Opportunity intelligence", "The existing specialist engine organizes public opportunity signals with source context, scoring and delivery workflows."],
  [Workflow, "From insight to action", "The goal is to connect research, decisions and repeatable next steps in one useful workspace."],
] as const;

export default function EnginePage() {
  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <section className="border-b border-white/10 bg-[radial-gradient(ellipse_at_18%_0%,rgba(124,58,237,0.2),transparent_34rem)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/[0.07] px-3 py-1.5 text-xs font-semibold text-violet-200"><BrainCircuit className="h-4 w-4" /> Platform overview</p>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">AI should help you do the work—not just talk about it.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">MarketVibe is being rebuilt around practical business tools, opportunity research and workflows that turn information into action. We prioritise useful outputs, evidence and transparent limits over inflated AI promises.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/tools" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 hover:bg-violet-100">Explore free tools <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/pricing" className="inline-flex items-center justify-center rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/5">View current pricing</Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-4 md:grid-cols-2">
          {layers.map(([Icon, title, body]) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-white/[0.035] p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl border border-violet-300/20 bg-violet-300/[0.08] text-violet-200"><Icon className="h-5 w-5" /></span>
              <h2 className="mt-5 text-xl font-semibold">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="border-y border-white/10 bg-[#0c111b]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1fr_1fr] lg:px-8">
          <div><h2 className="text-2xl font-semibold">Evidence is part of the product.</h2><p className="mt-3 text-sm leading-7 text-slate-400">Opportunity data should retain its source, freshness and limitations. User-entered scorecards must be labelled as estimates. Customer counts, results and testimonials only appear when independently verified.</p></div>
          <div className="rounded-2xl border border-emerald-300/15 bg-emerald-300/[0.04] p-5"><ShieldCheck className="h-6 w-6 text-emerald-300" /><h3 className="mt-4 font-semibold">No fabricated proof</h3><p className="mt-2 text-sm leading-6 text-slate-400">We will not use invented usage figures, fake customer quotes, unsupported market claims or guaranteed-income language to sell the platform.</p></div>
        </div>
      </section>
    </main>
  );
}
