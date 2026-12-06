"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["Home", "/"],
  ["How it works", "/engine"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#080b12]/90 shadow-sm shadow-black/20 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3 font-semibold text-white">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-violet-300/25 bg-gradient-to-br from-violet-700 to-sky-700 text-sm font-bold text-white shadow-lg">MV</span>
          <span className="truncate">MarketVibe</span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-slate-300 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-full px-2 py-1 transition hover:bg-white/10 hover:text-white">{label}</Link>
          ))}
        </nav>
        <Link href="/contact?offer=property-research" className="hidden rounded-xl bg-white px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-violet-100 lg:inline-flex">
          Discuss a brief
        </Link>
        <button aria-label="Menu" className="rounded-md border border-white/15 p-2 text-white lg:hidden" onClick={() => setOpen((value) => !value)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-[#080b12]/95 px-4 py-4 shadow-xl backdrop-blur lg:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-200">
            {links.map(([label, href]) => (
              <Link key={href} href={href} className="rounded-lg px-3 py-2 hover:bg-white/10 hover:text-white" onClick={() => setOpen(false)}>{label}</Link>
            ))}
            <Link href="/contact?offer=property-research" className="rounded-lg bg-white px-3 py-2 text-center font-semibold text-slate-950" onClick={() => setOpen(false)}>Discuss a brief</Link>
          </div>
        </div>
      )}
    </header>
  );
}