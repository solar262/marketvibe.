import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Home Energy Guides | MarketVibe Savings Lab",
  description: "Plain-English guides to electricity unit rates, watts, kilowatt-hours and appliance running costs for UK households.",
  alternates: { canonical: "/guides" },
};

const articles = [
  { href: "/guides/find-electricity-unit-rate", title: "How to find your electricity unit rate", category: "Energy bills", description: "Find the p/kWh figure on your bill, understand the standing charge and enter the right number in a running-cost calculator." },
  { href: "/guides/watts-kilowatts-kwh", title: "Watts, kilowatts and kWh explained", category: "The basics", description: "Understand the difference between power and energy, with simple examples you can use around the home." },
  { href: "/guides/why-appliance-costs-vary", title: "Why appliance running costs vary", category: "Appliance use", description: "Learn why rated wattage is not always the same as average consumption and what can affect an estimate." },
];

export default function GuidesPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-bold uppercase tracking-wider text-emerald-700">MarketVibe Savings Lab</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">Home energy guides</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">Straightforward explanations to help you understand your electricity bill and make better use of our free calculators.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {articles.map(article => <article key={article.href} className="rounded-2xl border border-slate-200 p-6"><BookOpen className="h-5 w-5 text-emerald-700" /><p className="mt-4 text-xs font-bold uppercase tracking-wider text-emerald-700">{article.category}</p><h2 className="mt-2 text-xl font-bold text-slate-950">{article.title}</h2><p className="mt-3 text-sm leading-6 text-slate-600">{article.description}</p><Link href={article.href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">Read guide <ArrowRight className="h-4 w-4" /></Link></article>)}
        </div>
      </div>
    </main>
  );
}
