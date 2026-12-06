"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["Platform", "/engine"],
  ["AI Tools", "/tools"],
  ["Opportunity Intel", "/lead-search"],
  ["Pricing", "/pricing"],
  ["Resources", "/business-ideas"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080b12]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 font-semibold text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-400 to-sky-400 text-xs font-black text-[#090b12]">MV</span>
          <span className="text-[15px] tracking-tight">MarketVibe<span className="ml-1 text-violet-300">AI</span></span>
        </Link>
        <nav className="hidden items-center gap-1 text-sm font-medium text-slate-300 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-lg px-3 py-2 transition hover:bg-white/[0.06] hover:text-white">{label}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className="px-2 py-2 text-sm font-semibold text-slate-300 transition hover:text-white">Sign in</Link>
          <Link href="/tools" className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-violet-100">Explore tools <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <button aria-label="Toggle menu" aria-expanded={open} className="rounded-lg border border-white/15 p-2 text-white lg:hidden" onClick={() => setOpen((value) => !value)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-[#080b12] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1 text-sm font-medium text-slate-200">
            {links.map(([label, href]) => <Link key={href} href={href} className="rounded-lg px-3 py-3 hover:bg-white/[0.06]" onClick={() => setOpen(false)}>{label}</Link>)}
            <Link href="/login" className="rounded-lg px-3 py-3 hover:bg-white/[0.06]" onClick={() => setOpen(false)}>Sign in</Link>
            <Link href="/tools" className="mt-2 rounded-xl bg-white px-3 py-3 text-center font-bold text-slate-950" onClick={() => setOpen(false)}>Explore free tools</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
