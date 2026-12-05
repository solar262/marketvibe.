import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Calculator, CheckCircle2, Lightbulb, PlugZap, ShieldCheck, Zap } from "lucide-react";
import { ApplianceCostCalculator } from "@/components/ApplianceCostCalculator";

export const metadata: Metadata = {
  title: "Free UK Appliance Running Cost Calculator",
  description: "Estimate how much your appliances cost to run. Free UK electricity calculator with your own p/kWh tariff, plus practical home-energy guides.",
};

const guides = [
  { title: "How to find your electricity unit rate", text: "Where to look on a bill, what p/kWh means, and why the standing charge is separate.", tag: "Energy bills" },
  { title: "Watts, kilowatts and kWh explained", text: "A plain-English guide to the numbers on appliance labels and electricity meters.", tag: "The basics" },
  { title: "Why appliance running costs vary", text: "Understand cycles, thermostats, standby use and why rated power is only an estimate.", tag: "Appliance use" },
];

export default function Home() {
  return (
    <main className="bg-white text-slate-900">
      <section className="overflow-hidden border-b border-emerald-100 bg-[radial-gradient(circle_at_85%_15%,rgba(16,185,129,0.16),transparent_25rem),linear-gradient(135deg,#f0fdf4_0%,#ffffff_55%,#ecfdf5_100%)]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:items-center lg:px-8 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-800"><Zap className="h-4 w-4" /> MarketVibe Savings Lab</p>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">Know what your home energy is really costing.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Use straightforward calculators to estimate appliance electricity costs, understand your tariff and make more informed decisions about everyday energy use.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#calculator" className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/10 transition hover:bg-emerald-800">Calculate a running cost <ArrowRight className="h-4 w-4" /></a>
              <Link href="/guides" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50">Read free guides</Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
              {["Free to use", "Your tariff, your estimate", "No account required"].map(item => <span key={item} className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-700" />{item}</span>)}
            </div>
          </div>
          <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-2xl shadow-emerald-950/10">
            <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-800"><PlugZap className="h-6 w-6" /></span><div><p className="text-sm font-semibold text-emerald-800">Start with one appliance</p><p className="text-xs text-slate-500">A simple example, not a typical bill</p></div></div>
            <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white">
              <p className="text-sm text-slate-300">Example: 100-watt appliance</p>
              <p className="mt-2 text-3xl font-bold">0.5 kWh</p>
              <p className="mt-1 text-sm text-slate-300">Used for 5 hours</p>
              <div className="mt-5 border-t border-white/15 pt-4"><p className="text-xs text-slate-400">At an example rate of 25p/kWh</p><p className="mt-1 text-2xl font-semibold">12.5p</p><p className="mt-1 text-xs text-slate-400">Estimated cost for those 5 hours</p></div>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-500">The example is illustrative only. Enter the unit rate from your own bill in the calculator below.</p>
          </div>
        </div>
      </section>
      <section id="calculator" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8"><ApplianceCostCalculator /></section>
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <article className="rounded-2xl border border-slate-200 bg-white p-6"><Calculator className="h-6 w-6 text-emerald-700" /><h2 className="mt-4 font-bold">Use your own tariff</h2><p className="mt-2 text-sm leading-6 text-slate-600">Enter the pence-per-kWh rate from your bill. We do not guess your supplier's tariff or present old prices as current.</p></article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6"><ShieldCheck className="h-6 w-6 text-emerald-700" /><h2 className="mt-4 font-bold">See the working</h2><p className="mt-2 text-sm leading-6 text-slate-600">The estimate uses watts × hours ÷ 1,000 to calculate kWh, then multiplies by your unit rate.</p></article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6"><Lightbulb className="h-6 w-6 text-emerald-700" /><h2 className="mt-4 font-bold">Understand the result</h2><p className="mt-2 text-sm leading-6 text-slate-600">Learn what can change real-world use, including appliance cycles, thermostats and standby consumption.</p></article>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-sm font-bold uppercase tracking-wider text-emerald-700">Learn the basics</p><h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Clear answers to everyday energy questions.</h2></div><Link href="/guides" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950">All guides <ArrowRight className="h-4 w-4" /></Link></div>
        <div className="mt-7 grid gap-4 md:grid-cols-3">{guides.map(guide => <article key={guide.title} className="rounded-2xl border border-slate-200 p-6"><BookOpen className="h-5 w-5 text-emerald-700" /><p className="mt-4 text-xs font-bold uppercase tracking-wider text-emerald-700">{guide.tag}</p><h3 className="mt-2 text-lg font-bold text-slate-950">{guide.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{guide.text}</p></article>)}</div>
      </section>
      <section className="bg-emerald-950 px-4 py-12 text-white sm:px-6 lg:px-8"><div className="mx-auto max-w-7xl"><h2 className="text-2xl font-bold">A useful estimate, not a promise.</h2><p className="mt-3 max-w-3xl text-sm leading-7 text-emerald-100/80">This calculator is an educational estimate based on the values you enter. Actual electricity use can differ because appliances cycle on and off, thermostats change demand, and rated power may not equal average power. It excludes standing charges, taxes and any supplier-specific adjustments. Check your bill and appliance manual for the most accurate figures.</p></div></section>
    </main>
  );
}
