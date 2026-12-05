import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight, BadgeCheck, Building2, ChartNoAxesCombined, CheckCircle2,
  Clock3, FileSearch, Radar, ShieldCheck, Sparkles, Workflow,
} from "lucide-react";

export const metadata: Metadata = {
  title: "MarketVibe | Automated Business Opportunity Intelligence",
  description: "Discover public business opportunities, verify websites and evidence, and receive scored prospect intelligence automatically.",
};

const stages = [
  { icon: FileSearch, title: "Discover", body: "Search public business listings and opportunity signals across your chosen market." },
  { icon: ShieldCheck, title: "Verify", body: "Check source links, business websites, contact visibility and evidence freshness." },
  { icon: ChartNoAxesCombined, title: "Prioritise", body: "See transparent fit, intent, evidence and freshness scores with reasons." },
  { icon: Workflow, title: "Deliver", body: "Receive matched opportunities through your secure dashboard and scheduled reports." },
];

const capabilities = [
  ["Public-source discovery", "Opportunity records retain their original source and capture context."],
  ["Evidence-led scoring", "Scores explain why a record qualifies; weak or stale evidence is filtered out."],
  ["Automated delivery", "Paid access, onboarding, matching and report delivery are connected to your account."],
  ["Customer control", "Manage your subscription and review delivered opportunities from your dashboard."],
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#08030f] text-white">
      <section className="relative border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(124,58,237,0.38),transparent_25rem),radial-gradient(circle_at_82%_0%,rgba(217,70,239,0.18),transparent_28rem),linear-gradient(135deg,#08030f_0%,#18072b_55%,#05010a_100%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_0.9fr] md:items-center lg:px-8 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-violet-300/25 bg-violet-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-violet-200">
              <Sparkles className="h-4 w-4" /> Automated opportunity intelligence
            </p>
            <h1 className="mt-6 max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Find business opportunities with evidence behind them.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-violet-100/75 sm:text-lg">
              MarketVibe discovers public business signals, checks the evidence, scores relevance and freshness, then delivers opportunities to your dashboard. Less guesswork. No fabricated lead lists.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/free-leads" className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-violet-950/30 transition hover:brightness-110">
                Try the free scanner <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/pricing" className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
                View plans
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-violet-100/70">
              {["Public-source evidence", "Transparent scoring", "Secure customer delivery"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-violet-300" />{item}</span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-5">
            <div className="rounded-xl border border-white/10 bg-[#10071c] p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">Opportunity workspace</p>
                  <h2 className="mt-2 text-xl font-semibold">Your market, made actionable</h2>
                  <p className="mt-1 text-sm text-violet-100/55">Illustrative interface · not customer data</p>
                </div>
                <span className="rounded-lg border border-emerald-300/20 bg-emerald-300/10 p-3 text-emerald-200"><Radar className="h-6 w-6" /></span>
              </div>
              <div className="mt-5 space-y-3">
                <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold">Source evidence</span>
                    <span className="text-xs text-emerald-300">Link retained</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-violet-100/65">Original source, capture date and verification status stay attached to each opportunity.</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                    <ChartNoAxesCombined className="h-5 w-5 text-violet-300" />
                    <p className="mt-3 text-sm font-semibold">Score breakdown</p>
                    <p className="mt-1 text-xs leading-5 text-violet-100/55">Fit · intent · evidence · freshness</p>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                    <Clock3 className="h-5 w-5 text-violet-300" />
                    <p className="mt-3 text-sm font-semibold">Scheduled delivery</p>
                    <p className="mt-1 text-xs leading-5 text-violet-100/55">Matched to your active plan</p>
                  </div>
                </div>
                <div className="rounded-lg border border-violet-300/20 bg-violet-400/10 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-violet-100"><BadgeCheck className="h-4 w-4" /> Evidence before volume</div>
                  <p className="mt-2 text-xs leading-5 text-violet-100/65">If the system cannot verify enough suitable records, it reports the shortage instead of inventing companies or intent.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#08030f]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-violet-300">How it works</p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">From public signal to usable opportunity.</h2>
            <p className="mt-4 leading-7 text-violet-100/65">A repeatable research and delivery workflow, with source evidence attached at every stage.</p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map(({ icon: Icon, title, body }, index) => (
              <article key={title} className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-center justify-between"><Icon className="h-6 w-6 text-violet-300" /><span className="text-xs font-semibold text-violet-200/50">0{index + 1}</span></div>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-violet-100/60">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[linear-gradient(180deg,#10071c_0%,#08030f_100%)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2">
            {capabilities.map(([title, body]) => (
              <div key={title} className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-5">
                <Building2 className="mt-1 h-5 w-5 shrink-0 text-violet-300" />
                <div><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-violet-100/60">{body}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-violet-300/20 bg-white/[0.05] p-7 sm:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold">See what is publicly discoverable in your market.</h2>
              <p className="mt-3 leading-7 text-violet-100/65">Run a free scan for businesses in a location. The preview uses public listings and website checks; it is not a promise that a business is actively buying.</p>
            </div>
            <Link href="/free-leads" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-6 py-3.5 text-sm font-bold text-white transition hover:brightness-110">
              Open free scanner <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
