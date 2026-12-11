import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { businessGuides, getToolBySlug, toolCards } from "@/lib/business-tools";
import { ToolWorkbench } from "@/components/ToolWorkbench";

type ToolLandingProps = { slug: string };

export function ToolLanding({ slug }: ToolLandingProps) {
  const tool = getToolBySlug(slug);
  if (!tool) return null;

  const relatedGuide = businessGuides.find((guide) => guide.href === tool.relatedGuide);
  const relatedTools = toolCards.filter((item) => item.slug !== tool.slug && item.category === tool.category).slice(0, 3);

  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <section className="border-b border-white/10 bg-[radial-gradient(ellipse_at_18%_0%,rgba(124,58,237,0.2),transparent_32rem)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">{tool.category} · Free MarketVibe tool</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{tool.name}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{tool.description}</p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-3 py-1.5 text-xs font-medium text-emerald-200">
            <ShieldCheck className="h-3.5 w-3.5" /> Free to use · No account required
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <ToolWorkbench slug={slug} />
      </section>

      <section className="border-t border-white/10 bg-[#0c111b]">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-8">
          {relatedGuide && (
            <Link href={relatedGuide.href} className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-violet-300/30 hover:bg-white/[0.06]">
              <p className="text-xs font-bold uppercase tracking-wider text-violet-300">Related guide</p>
              <h2 className="mt-2 text-lg font-semibold">{relatedGuide.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{relatedGuide.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">Read the guide <ArrowRight className="h-4 w-4" /></span>
            </Link>
          )}
          <Link href="/tools" className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-violet-300/30 hover:bg-white/[0.06]">
            <p className="text-xs font-bold uppercase tracking-wider text-violet-300">Explore more</p>
            <h2 className="mt-2 text-lg font-semibold">Browse the MarketVibe tool library</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">Find another calculator or opportunity worksheet for your next business decision.</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">View all tools <ArrowRight className="h-4 w-4" /></span>
          </Link>
        </div>
        {relatedTools.length > 0 && (
          <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
            <h2 className="text-sm font-semibold text-slate-300">Related tools</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {relatedTools.map((item) => <Link key={item.slug} href={item.href} className="rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white">{item.name}</Link>)}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
