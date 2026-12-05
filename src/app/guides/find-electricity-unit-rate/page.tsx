import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Find Your Electricity Unit Rate",
  description: "Find the pence-per-kWh electricity unit rate on your bill and understand the difference between unit rate and standing charge.",
  alternates: { canonical: "/guides/find-electricity-unit-rate" },
};

export default function GuidePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-wider text-emerald-700">Energy bills · 5 minute read</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">How to find your electricity unit rate</h1>
      <p className="mt-5 text-lg leading-8 text-slate-600">Your electricity unit rate is the amount you pay for each kilowatt-hour of electricity you use. It is usually shown in pence per kWh (p/kWh) on your bill or in your supplier's online account.</p>
      <div className="prose prose-slate mt-8 max-w-none">
        <h2>Look for the electricity charges section</h2>
        <p>Open your latest electricity bill and find the section that explains your tariff or itemises your electricity charges. Look for wording such as “unit rate”, “price per kWh” or “electricity rate”. The figure may be shown in pence, for example 25.0p per kWh. Your own figure may be different.</p>
        <h2>Do not confuse it with the standing charge</h2>
        <p>The standing charge is a separate daily amount for having a supply. It is charged regardless of how much electricity you use. A calculator estimating the cost of one appliance should use the unit rate only. It should not add the standing charge to every appliance.</p>
        <h2>Check whether your tariff has more than one rate</h2>
        <p>Some tariffs have different unit rates at different times, such as a day rate and a cheaper overnight rate. If your tariff works this way, use the rate that applies during the hours the appliance runs. For an appliance used across several time periods, calculate each part separately and add the results.</p>
        <h2>Enter the number in the calculator</h2>
        <p>Our <Link href="/tools/electricity-cost-calculator">electricity cost calculator</Link> asks for a rate in pence per kWh. If your bill shows pounds rather than pence, convert it before entering it: £0.25 per kWh is 25p per kWh.</p>
        <h2>Check the bill date</h2>
        <p>Tariffs can change. Use a current bill or the current tariff information in your supplier account, rather than an old comparison or a rate from someone else's bill.</p>
      </div>
      <p className="mt-8 rounded-xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-950">This guide explains bill terminology; it does not recommend an energy supplier or tariff. Your supplier's bill and tariff documents are the authoritative source for your rate.</p>
    </main>
  );
}
