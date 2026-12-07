import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Building2, Check,
  FileSearch, MapPin, ShieldCheck, Sparkles, Workflow,
} from "lucide-react";

export const metadata: Metadata = {
  title: "MarketVibe | UK Property Opportunity Research",
  description: "Evidence-led UK property research for developers, builders, estate agents and property businesses. Understand public planning and brownfield signals with clear sources and limitations.",
};

const principles = [
  { icon: FileSearch, number: "01", title: "Trace every signal", body: "Findings should link back to the original public source, with dates and context kept visible." },
  { icon: MapPin, number: "02", title: "Put it on the map", body: "Location matters. Keep the site, local context and source tied together—not guessed from a profile." },
  { icon: ShieldCheck, number: "03", title: "Know what is verified", body: "Separate confirmed facts from context and checks still outstanding. No invented leads or guaranteed outcomes." },
];

const stages = [
  { n: "01", title: "Set your focus", body: "Choose the UK area and property opportunity relevant to your business." },
  { n: "02", title: "Follow the evidence", body: "Review public planning and brownfield information with source details attached." },
  { n: "03", title: "Make an informed next move", body: "Check current status, ownership and suitability independently before acting." },
];

function ResearchIllustration() {
  return (
    <div className="relative min-h-[440px] overflow-hidden rounded-[1.8rem] bg-[#243d33] p-5 text-[#f4f1e8] shadow-2xl shadow-[#17271f]/20 sm:p-7">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(220,229,211,.13) 1px, transparent 1px), linear-gradient(90deg, rgba(220,229,211,.13) 1px, transparent 1px)", backgroundSize: "34px 34px" }} />
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#b8c5a9]/20" />
      <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-[#b8c5a9]/20" />
      <div className="relative flex items-center justify-between border-b border-white/15 pb-4">
        <div><p className="text-[10px] font-semibold uppercase tracking-[.22em] text-[#c2cdb5]">MarketVibe / Fieldnotes</p><p className="mt-1 text-sm font-medium">Opportunity research</p></div>
        <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] text-[#d9e1d1]">Concept view</span>
      </div>
      <div className="relative mt-7 grid grid-cols-[1fr_auto] items-end gap-3">
        <div><p className="text-xs text-[#bdcbb9]">A better starting point</p><h2 className="mt-2 max-w-xs font-serif text-3xl leading-tight sm:text-4xl">Look closer.<br/>Know the source.</h2></div>
        <div className="mb-1 rounded-full bg-[#d7dfca] p-3 text-[#243d33]"><Building2 className="h-5 w-5"/></div>
      </div>
      <div className="relative mt-8 rounded-2xl border border-white/15 bg-[#f3f0e7]/[.07] p-4 backdrop-blur-sm">
        <div className="flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#c2cdb5]">Illustrative site record</span><span className="text-[10px] text-[#e2c7a8]">Example only</span></div>
        <div className="mt-4 grid grid-cols-[1fr_104px] gap-3">
          <div className="space-y-3">
            <div><p className="text-[10px] text-[#bdcbb9]">Public register</p><p className="mt-1 text-sm font-medium">Brownfield land entry</p></div>
            <div><p className="text-[10px] text-[#bdcbb9]">Evidence to retain</p><p className="mt-1 text-xs leading-5 text-[#e2e8dd]">Source · reference · location · update date</p></div>
          </div>
          <div className="relative flex min-h-[120px] items-center justify-center overflow-hidden rounded-xl bg-[#c4cbb6]/15">
            <svg viewBox="0 0 120 130" className="h-full w-full" aria-label="Abstract illustrative site boundary">
              <path d="M12 18 L93 10 L109 52 L91 115 L25 105 L8 62 Z" fill="none" stroke="#d8dfce" strokeWidth="1.5" strokeDasharray="4 4"/>
              <path d="M28 34 L80 25 L92 58 L74 91 L32 84 Z" fill="#d8dfce" fillOpacity=".16" stroke="#e2c7a8" strokeWidth="2"/>
              <path d="M0 72 L120 58 M58 0 L50 130" stroke="#d8dfce" strokeOpacity=".25"/>
              <circle cx="60" cy="59" r="5" fill="#e2c7a8"/>
            </svg>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-xs text-[#dce4d5]"><ShieldCheck className="h-4 w-4 text-[#d8c29e]"/> Evidence first. Assumptions clearly labelled.</div>
      </div>
      <p className="relative mt-4 text-[10px] leading-5 text-[#bdcbb9]">Illustration only — not a live property record, verified lead or statement of site availability.</p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#f4f2e9] text-[#1d2b24]">
      <section className="relative border-b border-[#d9ded2]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_0%,rgba(190,201,174,.42),transparent_38rem)]"/>
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.04fr_.96fr] md:gap-10 md:py-24 lg:px-10 lg:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#9eac96] bg-[#e6eadf] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#435b49]"><Sparkles className="h-3.5 w-3.5"/> UK property intelligence</div>
            <h1 className="mt-7 font-serif text-[2.85rem] leading-[1.06] tracking-[-.045em] text-[#20372c] sm:text-6xl lg:text-[4.35rem]">The next opportunity starts with <em className="font-normal text-[#75866b]">better evidence.</em></h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#647168] sm:text-lg">A clearer way for UK property businesses to explore public planning and brownfield signals, understand where each finding came from, and decide what deserves a closer look.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact?topic=property-research" className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#294536] px-6 py-4 text-sm font-semibold text-[#f7f5ed] shadow-lg shadow-[#294536]/15 transition hover:-translate-y-0.5 hover:bg-[#1d3528]">Discuss your research needs <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></Link>
              <Link href="/about" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#cbd2c5] bg-white/50 px-6 py-4 text-sm font-semibold text-[#294536] transition hover:bg-white">Discover MarketVibe <ArrowRight className="h-4 w-4"/></Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#d9ded2] pt-5 text-xs text-[#6c796f]">
              <span className="inline-flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#71866b]"/> Public-source evidence</span>
              <span className="inline-flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#71866b]"/> Clear limitations</span>
              <span className="inline-flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#71866b]"/> UK-focused direction</span>
            </div>
          </div>
          <ResearchIllustration/>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-end">
          <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#78896f]">The MarketVibe approach</p><h2 className="mt-4 font-serif text-3xl leading-tight tracking-tight text-[#243d30] sm:text-4xl">Useful intelligence.<br/><em className="font-normal text-[#829078]">Without the guesswork.</em></h2></div>
          <p className="max-w-xl text-sm leading-7 text-[#69766d] md:justify-self-end">Property data changes. Public registers have limitations. A promising signal is not automatically a sales opportunity. The research experience is being designed to make those distinctions visible.</p>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[#d9ded2] bg-[#d9ded2] md:grid-cols-3">
          {principles.map(({icon:Icon,number,title,body})=><article key={number} className="bg-[#f8f7f1] p-7 transition hover:bg-white sm:p-9"><div className="flex items-center justify-between"><span className="font-serif text-2xl text-[#9aa68e]">{number}</span><Icon className="h-6 w-6 text-[#71866b]"/></div><h3 className="mt-8 text-lg font-semibold text-[#294536]">{title}</h3><p className="mt-3 text-sm leading-7 text-[#69766d]">{body}</p></article>)}
        </div>
      </section>

      <section className="border-y border-[#d9ded2] bg-[#e9ede4]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#78896f]">From signal to context</p><h2 className="mt-3 font-serif text-3xl text-[#243d30] sm:text-4xl">A considered process.</h2></div><Workflow className="h-8 w-8 text-[#87977d]"/></div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {stages.map((s,i)=><article key={s.n} className="relative border-t border-[#aebba6] pt-5"><div className="flex items-center justify-between"><span className="font-serif text-3xl text-[#8b9b80]">{s.n}</span>{i===2?<ArrowUpRight className="h-5 w-5 text-[#71866b]"/>:<ArrowDownRight className="h-5 w-5 text-[#71866b]"/>}</div><h3 className="mt-6 text-lg font-semibold text-[#294536]">{s.title}</h3><p className="mt-2 max-w-sm text-sm leading-7 text-[#69766d]">{s.body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="relative overflow-hidden rounded-[1.8rem] bg-[#294536] px-7 py-12 text-[#f7f5ed] sm:px-12 sm:py-14">
          <div className="absolute -right-16 -top-28 h-80 w-80 rounded-full border border-white/10"/><div className="absolute -right-2 -top-14 h-52 w-52 rounded-full border border-white/10"/>
          <div className="relative max-w-2xl"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#c5d0ba]">Start a conversation</p><h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">What would a better property signal look like for your business?</h2><p className="mt-4 max-w-xl text-sm leading-7 text-[#d1d9cb]">We are validating the first UK research workflows with property businesses. Tell us what you need to understand before deciding where to focus.</p><Link href="/contact?topic=property-research" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#e5e9dc] px-6 py-3.5 text-sm font-semibold text-[#294536] transition hover:bg-white">Talk to MarketVibe <ArrowUpRight className="h-4 w-4"/></Link></div>
        </div>
        <p className="mt-5 text-center text-[11px] leading-5 text-[#849087]">MarketVibe is in development. This page does not represent live data coverage, verified leads or guaranteed outcomes.</p>
      </section>
    </main>
  );
}
