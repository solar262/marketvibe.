"use client";

import { useMemo, useState } from "react";

const money = (value: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(value);

export function ApplianceCostCalculator() {
  const [watts, setWatts] = useState("100");
  const [hours, setHours] = useState("5");
  const [rate, setRate] = useState("25");
  const [quantity, setQuantity] = useState("1");
  const [days, setDays] = useState("30");

  const result = useMemo(() => {
    const power = Math.max(0, Number(watts) || 0);
    const dailyHours = Math.min(24, Math.max(0, Number(hours) || 0));
    const pence = Math.max(0, Number(rate) || 0);
    const units = Math.max(0, Number(quantity) || 0);
    const period = Math.min(366, Math.max(1, Number(days) || 30));
    const kwhPerDay = (power / 1000) * dailyHours * units;
    const kwh = kwhPerDay * period;
    const cost = kwh * (pence / 100);
    return { kwhPerDay, kwh, cost, daily: cost / period, annual: cost / period * 365 };
  }, [watts, hours, rate, quantity, days]);

  const fields = [
    { label: "Appliance power (watts)", value: watts, set: setWatts, min: "0", max: "100000", step: "1", help: "Look for the wattage on the appliance label or in its manual." },
    { label: "Hours used each day", value: hours, set: setHours, min: "0", max: "24", step: "0.5", help: "Use an average across a typical day." },
    { label: "Your electricity rate (p/kWh)", value: rate, set: setRate, min: "0", max: "1000", step: "0.1", help: "Enter the unit rate shown on your electricity bill, not the standing charge." },
    { label: "Number of identical appliances", value: quantity, set: setQuantity, min: "0", max: "1000", step: "1", help: "For example, two freezers or three lamps." },
    { label: "Calculate over (days)", value: days, set: setDays, min: "1", max: "366", step: "1", help: "Choose a month-like period or a full year." },
  ];

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/5 sm:p-8" aria-labelledby="calculator-title">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">Free calculator</p>
        <h2 id="calculator-title" className="mt-2 text-2xl font-bold tracking-tight text-slate-950">How much does an appliance cost to run?</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Enter the appliance's wattage, your electricity unit rate and how long you use it. The estimate updates as you type.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <label key={field.label} className="block text-sm font-semibold text-slate-800">
              {field.label}
              <input type="number" inputMode="decimal" min={field.min} max={field.max} step={field.step} value={field.value} onChange={(event) => field.set(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-3 text-base font-normal text-slate-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
              <span className="mt-1 block text-xs font-normal leading-5 text-slate-500">{field.help}</span>
            </label>
          ))}
        </div>
        <div className="rounded-2xl bg-emerald-950 p-5 text-white sm:p-6">
          <p className="text-sm font-semibold text-emerald-200">Estimated electricity cost</p>
          <p className="mt-3 text-4xl font-bold tracking-tight">{money(result.cost)}</p>
          <p className="mt-1 text-xs text-emerald-100/70">Over {Math.min(366, Math.max(1, Number(days) || 30))} days, using your inputs</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/10 p-3"><p className="text-xs text-emerald-100/70">Per day</p><p className="mt-1 text-xl font-semibold">{money(result.daily)}</p></div>
            <div className="rounded-xl bg-white/10 p-3"><p className="text-xs text-emerald-100/70">Estimated per year</p><p className="mt-1 text-xl font-semibold">{money(result.annual)}</p></div>
            <div className="col-span-2 rounded-xl bg-white/10 p-3"><p className="text-xs text-emerald-100/70">Energy used over this period</p><p className="mt-1 text-xl font-semibold">{result.kwh.toFixed(2)} kWh</p></div>
          </div>
          <p className="mt-5 text-xs leading-5 text-emerald-100/70">Estimate only. Actual use varies with appliance cycles, thermostat settings, age, condition and usage. Standing charges and taxes are not included.</p>
        </div>
      </div>
    </section>
  );
}
