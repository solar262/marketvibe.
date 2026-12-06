import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Calculator,
  Check,
  Compass,
  FileSearch,
  Gauge,
  Radar,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

const toolGroups = [
  {
    icon: Compass,
    label: "Find your next move",
    title: "Turn an idea into a plan.",
    body: "Explore business models, compare opportunities and identify practical ways to get started before spending money.",
    href: "/tools/ai-side-hustle-finder",
    link: "Explore business idea tools",
    tag: "Opportunity discovery",
  },
  {
    icon: Calculator,
    label: "Know the numbers",
    title: "Check the maths before you commit.",
    body: "Model margins, fees, costs and realistic profit scenarios so a promising idea is grounded in numbers.",
    href: "/calculators/digital-product-profit-calculator",
    link: "Open profit calculators",
    tag: "Business calculators",
  },
  {
    icon: FileSearch,
    label: "See the market",
    title: "Find signals worth acting on.",
    body: "Explore MarketVibe's opportunity intelligence workflow for researching public signals and understanding why they matter.",
    href: "/engine",
    link: "Explore opportunity intelligence",
    tag: "Market intelligence",
  },
];

const workflow = [
  ["01", "Discover", "Find a niche, problem or opportunity worth testing."],
  ["02", "Decide", "Use research and calculators to test demand, effort and economics."],
  ["03", "Execute", "Turn the best option into a practical marketing or sales action."],
];

const principles = [
  "Useful outputs, not AI theatre",
  "Clear limits and transparent pricing",
  "Evidence before big claims",
  "Tools designed for real work",
];

export const metadata = {
  title: "MarketVibe | Business Tools for the AI Era",
  description:
    "Discover practical AI business tools, opportunity intelligence and profit calculators to research ideas, make better decisions and grow with confidence.",
};

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#080b12] text-white">
      <section className="relative border-b border-white/10">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_8%,rgba(124,58,237,0.22),transparent_34rem),radial-gradient(ellipse_at_88%_22%,rgba(14,165,233,0.13),transparent_30rem)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_0.92fr] md:py-24 lg:px-8 lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-violet-200">
              <Sparkles className="h-3.5 w-3.5" />
              Business tools for the AI era
            </p>
            <h1 className="mt-7 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Make your next business move a <span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-sky-300 bg-clip-text text-transparent">smarter one.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Research opportunities, test the numbers and turn ideas into practical action with interactive business tools and opportunity intelligence. We are building AI workflows around useful outputs, not hype.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/tools" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-violet-100">
                Explore free tools <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/pricing" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
                View platform plans
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium text-slate-400">
              {["Start with useful free tools", "Make decisions with evidence", "Upgrade when you need more"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-emerald-300" /> {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-violet-500/20 via-sky-400/10 to-fuchsia-500/15 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111827]/90 p-4 shadow-2xl shadow-black/50 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">The MarketVibe workflow</p>
                  <h2 className="mt-1.5 text-lg font-semibold">From idea to action</h2>
                </div>
                <span className="rounded-full border border-sky-300/20 bg-sky-300/10 px-3 py-1 text-[10px] font-semibold text-sky-200">Illustrative preview</span>
              </div>
              <div className="mt-5 space-y-3">
                <div className="rounded-2xl border border-violet-300/20 bg-violet-300/[0.07] p-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-300/10 text-violet-200"><BrainCircuit className="h-5 w-5" /></span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">Opportunity brief</p>
                      <p className="mt-0.5 text-xs text-slate-400">Clarify the customer, problem and demand</p>
                    </div>
                    <span className="ml-auto text-xs text-emerald-300">01</span>
                  </div>
                </div>
                <div className="ml-5 h-4 border-l border-dashed border-white/20" />
                <div className="rounded-2xl border border-sky-300/20 bg-sky-300/[0.06] p-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-300/10 text-sky-200"><Calculator className="h-5 w-5" /></span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">Reality check</p>
                      <p className="mt-0.5 text-xs text-slate-400">Estimate costs, pricing and potential margin</p>
                    </div>
                    <span className="ml-auto text-xs text-sky-300">02</span>
                  </div>
                </div>
                <div className="ml-5 h-4 border-l border-dashed border-white/20" />
                <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/[0.06] p-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-300/10 text-emerald-200"><Workflow className="h-5 w-5" /></span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">Next-step playbook</p>
                      <p className="mt-0.5 text-xs text-slate-400">Turn the decision into a focused action plan</p>
                    </div>
                    <span className="ml-auto text-xs text-emerald-300">03</span>
                  </div>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.035] p-3">
                  <p className="text-[10px] uppercase tracking-wider text-slate-500">Built for</p>
                  <p className="mt-1 text-sm font-semibold">Founders & creators</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.035] p-3">
                  <p className="text-[10px] uppercase tracking-wider text-slate-500">Focus</p>
                  <p className="mt-1 text-sm font-semibold">Real business outcomes</p>
                </div>
              </div>
              <p className="mt-4 text-[11px] leading-5 text-slate-500">Illustrative product journey, not a claim of live AI processing or customer results.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#0c111b]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm font-medium text-slate-300">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-emerald-300/15 bg-emerald-300/[0.06] text-emerald-300"><Check className="h-4 w-4" /></span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">The platform</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Tools that help you move from guesswork to decisions.</h2>
            <p className="mt-4 leading-7 text-slate-400">Start with a focused tool. Go deeper with research and intelligence when the opportunity is worth pursuing.</p>
          </div>
          <Link href="/tools" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-200 transition hover:text-white">Browse all tools <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {toolGroups.map(({ icon: Icon, label, title, body, href, link, tag }) => (
            <article key={title} className="group rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition hover:-translate-y-1 hover:border-violet-300/30 hover:bg-white/[0.06]">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-violet-300/20 bg-violet-300/[0.08] text-violet-200"><Icon className="h-5 w-5" /></span>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">{tag}</span>
              </div>
              <p className="mt-7 text-xs font-semibold uppercase tracking-wider text-violet-300">{label}</p>
              <h3 className="mt-2 text-xl font-semibold">{title}</h3>
              <p className="mt-3 min-h-20 text-sm leading-7 text-slate-400">{body}</p>
              <Link href={href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-violet-200">{link} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0c111b]">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">A better way to build</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">A simple workflow. More confident decisions.</h2>
            <p className="mt-5 leading-7 text-slate-400">AI should help you think, research and execute—not replace evidence with confident-sounding guesses.</p>
            <Link href="/engine" className="mt-7 inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold transition hover:bg-white/5">How the platform works <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="space-y-3">
            {workflow.map(([number, title, body]) => (
              <div key={number} className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.035] p-5">
                <span className="pt-0.5 text-sm font-bold text-violet-300">{number}</span>
                <div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-400">{body}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="relative overflow-hidden rounded-3xl border border-violet-300/20 bg-gradient-to-br from-[#1a1530] via-[#111827] to-[#0c1725] p-7 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-violet-200"><Zap className="h-4 w-4" /> Start with one useful result</div>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Your next idea deserves more than a guess.</h2>
              <p className="mt-4 leading-7 text-slate-300">Explore the free tool library, test the numbers and decide what is worth building next.</p>
            </div>
            <Link href="/tools" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-violet-100">Find your first tool <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
