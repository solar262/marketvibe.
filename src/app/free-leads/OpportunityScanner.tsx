"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, LoaderCircle, Search, ShieldCheck } from "lucide-react";
import type { BusinessLead } from "@/lib/types";

const countries = ["United Kingdom", "Ireland", "Germany", "France", "Spain", "United States"];
const categories = ["estate agents", "building contractors", "architects", "property services", "roofers", "plumbers", "local shops"];
const services = ["Property development", "Website design", "SEO", "Lead generation", "Digital marketing"];

type ScanResponse = { leads?: BusinessLead[]; sourceNote?: string; error?: string };

export function OpportunityScanner() {
  const [country, setCountry] = useState("United Kingdom");
  const [city, setCity] = useState("London");
  const [businessType, setBusinessType] = useState("estate agents");
  const [serviceCategory, setServiceCategory] = useState("Property development");
  const [leads, setLeads] = useState<BusinessLead[]>([]);
  const [message, setMessage] = useState("");
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  async function runScan(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setLeads([]);
    setMessage("");
    setSearched(false);
    try {
      const response = await fetch("/api/public-opportunity-scan", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ country, city, businessType, serviceCategory }),
      });
      const data = await response.json() as ScanResponse;
      if (!response.ok) throw new Error(data.error || "The scan could not be completed.");
      setLeads(data.leads || []);
      setMessage(data.sourceNote || "");
      setSearched(true);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "The scan is temporarily unavailable. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#08030f] text-white">
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.34),transparent_34rem)]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-violet-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-violet-200"><Search className="h-4 w-4" /> Free market scanner</p>
            <h1 className="mt-6 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">Discover businesses in your target market.</h1>
            <p className="mt-5 text-base leading-8 text-violet-100/70 sm:text-lg">Choose a location and business category. MarketVibe searches public business listings, checks publicly accessible websites and returns up to three real matches when available.</p>
          </div>

          <form onSubmit={runScan} className="mt-9 grid gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5 shadow-2xl shadow-black/25 sm:grid-cols-2 sm:p-7 lg:grid-cols-4">
            <label className="grid gap-2 text-sm font-semibold text-violet-100">Country
              <select value={country} onChange={(event) => setCountry(event.target.value)} className="h-12 rounded-lg border border-white/15 bg-[#160b24] px-3 text-white outline-none focus:border-violet-300">{countries.map((value) => <option key={value}>{value}</option>)}</select>
            </label>
            <label className="grid gap-2 text-sm font-semibold text-violet-100">City or area
              <input required minLength={2} maxLength={80} value={city} onChange={(event) => setCity(event.target.value)} placeholder="e.g. London" className="h-12 rounded-lg border border-white/15 bg-[#160b24] px-3 text-white outline-none placeholder:text-violet-100/35 focus:border-violet-300" />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-violet-100">Business category
              <select value={businessType} onChange={(event) => setBusinessType(event.target.value)} className="h-12 rounded-lg border border-white/15 bg-[#160b24] px-3 text-white outline-none focus:border-violet-300">{categories.map((value) => <option key={value}>{value}</option>)}</select>
            </label>
            <label className="grid gap-2 text-sm font-semibold text-violet-100">Service opportunity
              <select value={serviceCategory} onChange={(event) => setServiceCategory(event.target.value)} className="h-12 rounded-lg border border-white/15 bg-[#160b24] px-3 text-white outline-none focus:border-violet-300">{services.map((value) => <option key={value}>{value}</option>)}</select>
            </label>
            <div className="sm:col-span-2 lg:col-span-4">
              <button type="submit" disabled={loading} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-6 py-3 text-sm font-bold text-white transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60 sm:w-auto">
                {loading ? <><LoaderCircle className="h-4 w-4 animate-spin" /> Scanning public sources…</> : <>Run free scan <ArrowRight className="h-4 w-4" /></>}
              </button>
              <p className="mt-3 text-xs leading-5 text-violet-100/45">No account or payment required. Results depend on public listing coverage and website availability.</p>
            </div>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {message && <div role="status" className="mb-6 rounded-xl border border-white/10 bg-white/[0.05] p-4 text-sm leading-6 text-violet-100/75">{message}</div>}
        {searched && leads.length === 0 && <div className="rounded-xl border border-white/10 bg-white/[0.04] p-7"><h2 className="text-xl font-semibold">No verified matches returned</h2><p className="mt-2 text-sm leading-6 text-violet-100/65">Try a nearby city or a broader business category. MarketVibe will not fill this screen with invented companies or sample records.</p></div>}
        {leads.length > 0 && <>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-semibold text-violet-300">Live public-source results</p><h2 className="mt-1 text-2xl font-semibold">{leads.length} businesses found</h2></div><span className="inline-flex items-center gap-2 text-xs text-emerald-300"><ShieldCheck className="h-4 w-4" /> Public website checks completed</span></div>
          <div className="grid gap-4 lg:grid-cols-3">
            {leads.map((lead) => <article key={lead.id} className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex items-start justify-between gap-3"><h3 className="text-lg font-semibold">{lead.businessName}</h3><span className="rounded-lg border border-violet-300/20 bg-violet-300/10 px-3 py-1 text-right text-xs font-bold text-violet-200">Website audit<br />{lead.audit.score}/100</span></div>
              <p className="mt-2 text-xs text-violet-100/50">{lead.businessCategory} · {lead.city}, {lead.country}</p>
              <p className="mt-4 text-sm leading-6 text-violet-100/70">{lead.audit.summary}</p>
              <div className="mt-4 border-t border-white/10 pt-4"><p className="text-xs font-semibold uppercase tracking-wider text-violet-300">Website observations</p><ul className="mt-2 space-y-2">{lead.audit.issues.slice(0, 3).map((issue) => <li key={issue} className="text-xs leading-5 text-violet-100/65">• {issue}</li>)}</ul></div>
              <a href={lead.website} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-200 hover:text-white">Visit public website <ExternalLink className="h-4 w-4" /></a>
            </article>)}
          </div>
          <div className="mt-8 rounded-xl border border-violet-300/20 bg-violet-400/[0.08] p-6"><h3 className="text-xl font-semibold">Want a verified opportunity feed?</h3><p className="mt-2 max-w-2xl text-sm leading-6 text-violet-100/65">The free scanner checks public business listings and websites. Paid MarketVibe products add evidence-led opportunity discovery, customer-specific matching and scheduled delivery where qualified source data is available.</p><div className="mt-5 flex flex-wrap gap-3"><Link href="/sample" className="rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 py-3 text-sm font-bold text-white">Get Proof Pack · €99</Link><Link href="/pricing" className="rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-white">Compare plans</Link></div></div>
        </>}
        <div className="mt-10 space-y-2 text-xs leading-6 text-violet-100/40"><p>Important: a website score measures observable website characteristics. It is not a buying-intent score and does not establish that a business is seeking or ready to purchase a service. Contact details are not shown in this free preview.</p><p>Business discovery uses OpenStreetMap data. © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="underline hover:text-violet-200">OpenStreetMap contributors</a>, available under the Open Database License (ODbL).</p></div>
      </section>
    </main>
  );
}
