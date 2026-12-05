"use client";

import Link from "next/link";
import { Menu, Calculator, X } from "lucide-react";
import { useState } from "react";

const links = [
  ["Home", "/"],
  ["Electricity calculator", "/tools/electricity-cost-calculator"],
  ["Home energy guides", "/guides"],
  ["About", "/about"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3 font-semibold text-slate-950">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-700 text-sm font-bold text-white">MV</span>
          <span className="truncate">MarketVibe <span className="font-normal text-emerald-700">Savings Lab</span></span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-slate-600 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-full px-2 py-1 transition hover:bg-emerald-50 hover:text-emerald-800">{label}</Link>
          ))}
        </nav>
        <Link href="/tools/electricity-cost-calculator" className="hidden items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800 lg:inline-flex">
          <Calculator className="h-4 w-4" /> Free calculator
        </Link>
        <button aria-label="Menu" className="rounded-md border border-slate-200 p-2 text-slate-800 lg:hidden" onClick={() => setOpen(value => !value)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-xl lg:hidden">
          <div className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            {links.map(([label, href]) => (
              <Link key={href} href={href} className="rounded-lg px-3 py-2 hover:bg-emerald-50" onClick={() => setOpen(false)}>{label}</Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
