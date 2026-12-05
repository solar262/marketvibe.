import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Why Appliance Running Costs Vary",
  description: "Learn why rated wattage does not always equal average electricity use and how cycles, thermostats and standby affect estimates.",
  alternates: { canonical: "/guides/why-appliance-costs-vary" },
};

export default function GuidePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-wider text-emerald-700">Appliance use · 5 minute read</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">Why appliance running costs vary</h1>
      <p className="mt-5 text-lg leading-8 text-slate-600">A wattage-based calculator is useful for a first estimate, but the number on an appliance label does not always describe the power it draws every minute.</p>
      <div className="prose prose-slate mt-8 max-w-none">
        <h2>Rated power is not always average power</h2>
        <p>An appliance label often gives a rated or maximum power figure. Some devices draw close to that amount while operating; others use different amounts at different stages. A washing machine, for example, can change its power demand during filling, heating, washing and spinning.</p>
        <h2>Thermostats switch equipment on and off</h2>
        <p>Fridges, freezers, water heaters and room heaters may cycle to maintain a temperature. They do not necessarily run at full rated power for every hour you enter. Room temperature, door openings, insulation, settings and appliance condition can all affect the pattern.</p>
        <h2>Standby use is separate</h2>
        <p>Some devices continue to use a small amount of electricity when they appear to be switched off but remain plugged in. The amount varies by model and age. If standby consumption matters, a suitable plug-in energy monitor can help measure it.</p>
        <h2>How to improve your estimate</h2>
        <ul><li>Use the rating shown on the actual appliance, not a generic online example.</li><li>Estimate realistic daily operating hours.</li><li>For devices that cycle, treat a maximum-power calculation as an upper-style estimate rather than a precise bill forecast.</li><li>Use a suitable energy monitor if you need measured consumption over time.</li></ul>
        <p>Our <Link href="/tools/electricity-cost-calculator">electricity cost calculator</Link> shows the arithmetic using your own inputs. It does not claim to measure the appliance.</p>
      </div>
    </main>
  );
}
