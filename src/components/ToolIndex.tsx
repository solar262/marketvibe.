import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { toolCards } from "@/lib/business-tools";

type ToolIndexProps = {
  title: string;
  description: string;
  filter?: (category: string) => boolean;
};

export function ToolIndex({ title, description, filter }: ToolIndexProps) {
  const tools = filter ? toolCards.filter((tool) => filter(tool.category)) : toolCards;

  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <section className="border-b border-white/10 bg-[radial-gradient(ellipse_at_18%_0%,rgba(124,58,237,0.18),transparent_32rem)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-300">MarketVibe toolkit</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{description}</p>
          <p className="mt-4 text-xs text-slate-500">Free interactive tools and planning scorecards. Results depend on the assumptions you enter and are not guarantees of market demand or profit.</p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link key={tool.slug} href={tool.href} className="group rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:-translate-y-1 hover:border-violet-300/30 hover:bg-white/[0.06]">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-violet-300/20 bg-violet-300/[0.08] text-violet-200"><Icon className="h-5 w-5" /></span>
                  <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">{tool.category}</span>
                </div>
                <p className="mt-5 text-xs font-semibold text-violet-300">{tool.keyword}</p>
                <h2 className="mt-2 text-lg font-semibold text-white">{tool.name}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">{tool.description}</p>
                <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-violet-200">Open tool <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" /></p>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
