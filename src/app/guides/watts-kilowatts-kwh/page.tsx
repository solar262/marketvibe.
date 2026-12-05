import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Watts, Kilowatts and kWh Explained",
  description: "Learn the difference between appliance power in watts and energy use in kilowatt-hours, with simple examples.",
  alternates: { canonical: "/guides/watts-kilowatts-kwh" },
};

export default function GuidePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-wider text-emerald-700">The basics · 4 minute read</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">Watts, kilowatts and kWh explained</h1>
      <p className="mt-5 text-lg leading-8 text-slate-600">The labels look similar, but watts and kilowatt-hours describe different things. Knowing the difference makes it easier to estimate what an appliance may cost to run.</p>
      <div className="prose prose-slate mt-8 max-w-none">
        <h2>Watts measure power</h2>
        <p>Watts (W) describe the rate at which an appliance uses or transfers energy at a particular moment. A small lamp might be rated at 10 W, while a kettle may have a rating around 3,000 W. These are examples only; check the label on your own appliance.</p>
        <h2>Kilowatts are 1,000 watts</h2>
        <p>A kilowatt (kW) is simply 1,000 watts. Divide watts by 1,000 to convert to kilowatts. For example, 500 W is 0.5 kW and 2,000 W is 2 kW.</p>
        <h2>kWh measures energy used over time</h2>
        <p>A kilowatt-hour (kWh) is the amount of energy used by a 1 kW appliance running for one hour. A 500 W appliance running continuously for two hours would use 1 kWh: 0.5 kW multiplied by two hours.</p>
        <h2>Estimate a running cost</h2>
        <p>Convert the appliance rating to kW, multiply by the hours it runs, then multiply the resulting kWh by your unit rate. For example, 100 W is 0.1 kW. Used for five hours, that is 0.5 kWh. At an illustrative rate of 25p per kWh, the estimated energy cost is 12.5p.</p>
        <p>Try the <Link href="/tools/electricity-cost-calculator">free electricity cost calculator</Link> to use your own appliance rating, hours and tariff.</p>
        <h2>Why this is an estimate</h2>
        <p>The calculation assumes the appliance uses its stated power for the full time entered. Some appliances cycle, heat up, cool down or change their power demand. The actual average can therefore be lower or vary during use.</p>
      </div>
    </main>
  );
}
