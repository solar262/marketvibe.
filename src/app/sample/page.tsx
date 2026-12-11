import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileSearch, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "MarketVibe | Request a Research Example",
  description: "Discuss a UK property research example with MarketVibe.",
};

export default function SamplePage() {
  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:px-8 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-violet-200"><FileSearch className="h-4 w-4" /> Research example</p>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">See what useful property evidence should look like.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">We are shaping a UK property research service around public planning and brownfield context. Before preparing an example, we need to understand your target area and the kind of property decisions you make.</p>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <ShieldCheck className="h-6 w-6 text-emerald-300" />
            <p className="mt-3 text-sm leading-7 text-slate-400">A public-register entry is not automatically an available site, a planning approval or a sales lead. Any example must preserve its source and show what still needs independent verification.</p>
          </div>
        </div>
        <div className="rounded-3xl border border-violet-300/20 bg-gradient-to-br from-violet-500/10 to-sky-400/[0.06] p-7">
          <h2 className="text-xl font-semibold">Request a conversation</h2>
          <p className="mt-3 text-sm leading-7 text-slate-400">Tell us your business type, preferred location and research needs. We will confirm whether we can support them before discussing any paid work.</p>
          <Link href="/contact?offer=property-research" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-violet-100">Contact MarketVibe <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </main>
  );
}