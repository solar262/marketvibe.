import type { Metadata } from "next";
import { ApplianceCostCalculator } from "@/components/ApplianceCostCalculator";

export const metadata: Metadata = {
  title: "Electricity Cost Calculator UK | Appliance Running Costs",
  description: "Calculate how much an appliance costs to run using its wattage, daily usage and your own electricity unit rate in pence per kWh.",
  alternates: { canonical: "/tools/electricity-cost-calculator" },
};

export default function ElectricityCostCalculatorPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-bold uppercase tracking-wider text-emerald-700">Free UK tool</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">Electricity cost calculator</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">Estimate the electricity cost of running a household appliance. Use the wattage shown on the appliance label, the number of hours it runs and your own unit rate in pence per kilowatt-hour (kWh).</p>
        <div className="mt-8"><ApplianceCostCalculator /></div>
        <article className="mt-10 max-w-none">
          <h2 className="text-2xl font-bold text-slate-950">How the calculator works</h2>
          <p className="mt-3 leading-7 text-slate-700">First, convert watts to kilowatts by dividing by 1,000. Multiply that figure by the hours used to estimate kilowatt-hours. Finally, multiply the kWh by your electricity unit rate. For example, a 100-watt device running for five hours uses 0.5 kWh. At 25p per kWh, that is an estimated 12.5p.</p>
          <h2 className="mt-8 text-2xl font-bold text-slate-950">Where to find your electricity unit rate</h2>
          <p className="mt-3 leading-7 text-slate-700">Look for the electricity unit rate on your latest bill or in your supplier's online account. It is normally shown in pence per kWh. Do not enter the daily standing charge in this calculator; the standing charge is a separate fixed cost.</p>
          <h2 className="mt-8 text-2xl font-bold text-slate-950">Why your actual cost may differ</h2>
          <p className="mt-3 leading-7 text-slate-700">Many appliances do not draw their maximum rated power continuously. Fridges cycle their compressors, washing machines vary power during a programme, and thermostatically controlled heaters switch on and off. Treat the result as an estimate and use a suitable energy monitor if you need to measure actual consumption.</p>
        </article>
      </div>
    </main>
  );
}
