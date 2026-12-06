import Link from "next/link";

const columns = [
  {
    title: "Platform",
    links: [["Overview", "/engine"], ["AI tools", "/tools"], ["Opportunity intelligence", "/lead-search"], ["Pricing", "/pricing"]],
  },
  {
    title: "Explore",
    links: [["Business idea tools", "/business-ideas"], ["Profit calculators", "/calculators"], ["Affiliate research", "/affiliate-niches"], ["Free leads", "/free-leads"]],
  },
  {
    title: "Company",
    links: [["About", "/about"], ["Contact", "/contact"], ["FAQ", "/faq"], ["Sign in", "/login"]],
  },
  {
    title: "Legal",
    links: [["Privacy", "/privacy"], ["Terms", "/terms"], ["Cookies", "/cookies"], ["Legal notice", "/impressum"]],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080b12] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.3fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 font-semibold">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-400 to-sky-400 text-xs font-black text-[#090b12]">MV</span>
              <span>MarketVibe<span className="ml-1 text-violet-300">AI</span></span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">Practical AI tools and opportunity intelligence to help people build, market and grow businesses with better information.</p>
            <p className="mt-5 text-xs text-slate-600">Useful work. Clear evidence. Better decisions.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-300">{column.title}</h2>
                <nav className="mt-4 grid gap-3">
                  {column.links.map(([label, href]) => <Link key={href} href={href} className="text-sm text-slate-500 transition hover:text-white">{label}</Link>)}
                </nav>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MarketVibe. All rights reserved.</p>
          <p>AI-assisted tools should support informed decisions, not promise guaranteed results.</p>
        </div>
      </div>
    </footer>
  );
}
