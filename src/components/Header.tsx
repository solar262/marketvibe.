"use client";

import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";

const links = [
  ["Research approach", "/engine"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#d9ded2]/90 bg-[#f4f2e9]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
        <Link href="/" className="group flex items-center gap-3 text-[#243d30]">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#294536] text-[11px] font-bold tracking-tight text-[#f4f2e9] transition group-hover:bg-[#71866b]">MV</span>
          <span className="leading-tight"><span className="block font-serif text-[1.3rem] tracking-[-.03em]">MarketVibe</span><span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[.19em] text-[#829078]">Property intelligence</span></span>
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map(([label, href]) => <Link key={href} href={href} className="text-[13px] font-medium text-[#68766b] transition hover:text-[#294536]">{label}</Link>)}
          <Link href="/contact?topic=property-research" className="inline-flex items-center gap-2 rounded-full bg-[#294536] px-5 py-3 text-xs font-semibold text-[#f7f5ed] transition hover:bg-[#1d3528]">Discuss a brief <ArrowUpRight className="h-3.5 w-3.5"/></Link>
        </nav>
        <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} className="rounded-full border border-[#cbd2c5] p-2.5 text-[#294536] lg:hidden" onClick={() => setOpen(v => !v)}>{open ? <X className="h-5 w-5"/> : <Menu className="h-5 w-5"/>}</button>
      </div>
      {open && <div className="border-t border-[#d9ded2] bg-[#f4f2e9] px-5 py-4 sm:px-8 lg:hidden"><nav className="mx-auto flex max-w-7xl flex-col gap-1">{links.map(([label, href]) => <Link key={href} href={href} className="rounded-xl px-4 py-3 text-sm font-medium text-[#526458] hover:bg-[#e9ede4]" onClick={() => setOpen(false)}>{label}</Link>)}<Link href="/contact?topic=property-research" className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#294536] px-5 py-3.5 text-sm font-semibold text-white" onClick={() => setOpen(false)}>Discuss a brief <ArrowUpRight className="h-4 w-4"/></Link></nav></div>}
    </header>
  );
}
