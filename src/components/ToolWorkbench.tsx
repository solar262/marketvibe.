"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Info, SlidersHorizontal, Sparkles } from "lucide-react";

type Field = {
  key: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  prefix?: string;
  suffix?: string;
};

const calculatorFields: Record<string, Field[]> = {
  "digital-product-profit-calculator": [
    { key: "price", label: "Selling price", value: 19, min: 1, max: 500, prefix: "€", step: 0.5 },
    { key: "sales", label: "Sales per month", value: 80, min: 0, max: 10000 },
    { key: "fee", label: "Platform + payment fees", value: 8, min: 0, max: 30, suffix: "%" },
    { key: "refunds", label: "Refund allowance", value: 3, min: 0, max: 50, suffix: "%" },
    { key: "fixed", label: "Monthly fixed costs", value: 35, min: 0, max: 10000, prefix: "€" },
  ],
  "dropshipping-profit-calculator": [
    { key: "price", label: "Selling price", value: 49, min: 1, max: 5000, prefix: "€", step: 0.5 },
    { key: "cost", label: "Supplier product cost", value: 17, min: 0, max: 3000, prefix: "€", step: 0.5 },
    { key: "shipping", label: "Shipping per order", value: 5, min: 0, max: 500, prefix: "€", step: 0.5 },
    { key: "fee", label: "Payment/platform fees", value: 3, min: 0, max: 30, suffix: "%" },
    { key: "ads", label: "Advertising cost per sale", value: 12, min: 0, max: 1000, prefix: "€", step: 0.5 },
    { key: "returns", label: "Returns/refunds reserve", value: 4, min: 0, max: 50, suffix: "%" },
  ],
  "shopify-product-margin-calculator": [
    { key: "price", label: "Selling price", value: 59, min: 1, max: 5000, prefix: "€", step: 0.5 },
    { key: "cost", label: "Product cost", value: 21, min: 0, max: 3000, prefix: "€", step: 0.5 },
    { key: "shipping", label: "Shipping / fulfilment", value: 5, min: 0, max: 500, prefix: "€", step: 0.5 },
    { key: "fee", label: "Payment fees", value: 2.9, min: 0, max: 30, suffix: "%", step: 0.1 },
    { key: "apps", label: "Apps and other cost per order", value: 1.5, min: 0, max: 500, prefix: "€", step: 0.5 },
    { key: "ads", label: "Marketing cost per order", value: 10, min: 0, max: 1000, prefix: "€", step: 0.5 },
  ],
};

const scoreFields: Field[] = [
  { key: "demand", label: "Evidence of customer demand", value: 5, min: 1, max: 10 },
  { key: "skill", label: "Your ability to deliver it", value: 6, min: 1, max: 10 },
  { key: "reach", label: "Ability to reach buyers", value: 5, min: 1, max: 10 },
  { key: "margin", label: "Potential profit margin", value: 5, min: 1, max: 10 },
];

const euro = (value: number) => new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 2 }).format(Number.isFinite(value) ? value : 0);

export function ToolWorkbench({ slug }: { slug: string }) {
  const fields = calculatorFields[slug];
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries((fields ?? scoreFields).map((field) => [field.key, field.value])),
  );
  const [idea, setIdea] = useState("");

  const update = (key: string, value: number) => setValues((current) => ({ ...current, [key]: value }));

  const result = useMemo(() => {
    const price = values.price ?? 0;
    const sales = values.sales ?? 0;
    if (slug === "digital-product-profit-calculator") {
      const gross = price * sales;
      const fees = gross * (values.fee ?? 0) / 100;
      const refunds = gross * (values.refunds ?? 0) / 100;
      const profit = gross - fees - refunds - (values.fixed ?? 0);
      return { title: "Estimated monthly result", primary: euro(profit), primaryLabel: "Estimated net profit", secondary: euro(gross), secondaryLabel: "Gross sales", margin: gross > 0 ? profit / gross * 100 : 0, note: "Net estimate after platform fees, refund allowance and fixed monthly costs." };
    }
    if (slug === "dropshipping-profit-calculator" || slug === "shopify-product-margin-calculator") {
      const fee = price * (values.fee ?? 0) / 100;
      const reserve = slug === "dropshipping-profit-calculator" ? price * (values.returns ?? 0) / 100 : 0;
      const other = slug === "shopify-product-margin-calculator" ? values.apps ?? 0 : 0;
      const profit = price - (values.cost ?? 0) - (values.shipping ?? 0) - fee - (values.ads ?? 0) - reserve - other;
      return { title: "Estimated unit economics", primary: euro(profit), primaryLabel: "Profit per order", secondary: (price > 0 ? (profit / price * 100) : 0).toFixed(1) + "%", secondaryLabel: "Profit margin", margin: price > 0 ? profit / price * 100 : 0, note: "Estimate excludes tax, overheads and any costs you have not entered." };
    }
    const score = ((values.demand ?? 5) * 0.35 + (values.skill ?? 5) * 0.25 + (values.reach ?? 5) * 0.2 + (values.margin ?? 5) * 0.2) * 10;
    const verdict = score >= 75 ? "Worth validating further" : score >= 55 ? "Promising, but test the weak points" : "Needs more evidence before investing";
    return { title: "Your self-assessed opportunity score", primary: Math.round(score) + "/100", primaryLabel: verdict, secondary: idea.trim() || "Your business idea", secondaryLabel: "Idea being assessed", margin: score, note: "This score uses only the ratings you entered. It is not live market research, an AI prediction or a guarantee of demand." };
  }, [slug, values, idea]);

  return (
    <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="rounded-2xl border border-white/10 bg-[#111827] p-5 sm:p-7">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-violet-300/20 bg-violet-300/10 text-violet-200"><SlidersHorizontal className="h-5 w-5" /></span>
          <div><p className="text-sm font-semibold text-white">Adjust your assumptions</p><p className="text-xs text-slate-400">Change the inputs to see the result update.</p></div>
        </div>
        {!fields && <label className="mt-6 grid gap-2 text-sm font-medium text-slate-300">What idea are you assessing?
          <input value={idea} onChange={(event) => setIdea(event.target.value)} placeholder="e.g. digital templates for property agents" className="rounded-xl border border-white/10 bg-[#080b12] px-3 py-3 text-white outline-none placeholder:text-slate-600 focus:border-violet-300/50" />
        </label>}
        <div className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
          {(fields ?? scoreFields).map((field) => (
            <label key={field.key} className="grid gap-2 text-sm">
              <span className="flex items-center justify-between gap-3 text-slate-300"><span>{field.label}</span><strong className="tabular-nums text-white">{field.prefix ?? ""}{values[field.key]}{field.suffix ?? ""}</strong></span>
              <input type="range" min={field.min} max={field.max} step={field.step ?? 1} value={values[field.key]} onChange={(event) => update(field.key, Number(event.target.value))} className="w-full accent-violet-400" />
              <span className="flex justify-between text-[10px] text-slate-600"><span>{field.prefix ?? ""}{field.min}{field.suffix ?? ""}</span><span>{field.prefix ?? ""}{field.max}{field.suffix ?? ""}</span></span>
            </label>
          ))}
        </div>
        <div className="mt-6 flex items-start gap-2 rounded-xl border border-sky-300/15 bg-sky-300/[0.05] p-3 text-xs leading-5 text-sky-100/70">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" />
          {fields ? "This is a planning estimate, not accounting, tax or investment advice. Use your actual supplier, platform and operating costs." : "This is a structured self-assessment. Validate demand with real customers and independent research before spending money."}
        </div>
      </div>
      <aside className="rounded-2xl border border-violet-300/20 bg-gradient-to-br from-[#21163b] to-[#101827] p-5 sm:p-7">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-violet-200"><Sparkles className="h-4 w-4" /> Your result</div>
        <h2 className="mt-5 text-lg font-semibold text-white">{result.title}</h2>
        <p className="mt-2 text-4xl font-semibold tracking-tight text-white tabular-nums">{result.primary}</p>
        <p className="mt-1 text-sm text-violet-100/65">{result.primaryLabel}</p>
        <div className="mt-7 border-t border-white/10 pt-5">
          <p className="text-xs uppercase tracking-wider text-violet-200/70">{result.secondaryLabel}</p>
          <p className="mt-2 text-xl font-semibold text-white">{result.secondary}</p>
        </div>
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs text-violet-100/70"><span>{fields ? "Margin indicator" : "Assessment indicator"}</span><span>{Math.max(0, Math.min(100, result.margin)).toFixed(1)}%</span></div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/30"><div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-sky-300 transition-all" style={{ width: String(Math.max(0, Math.min(100, result.margin))) + "%" }} /></div>
        </div>
        <p className="mt-6 text-sm leading-6 text-violet-100/70">{result.note}</p>
        <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-emerald-200"><CheckCircle2 className="h-4 w-4" /> Updates instantly as you adjust inputs</div>
      </aside>
    </section>
  );
}
