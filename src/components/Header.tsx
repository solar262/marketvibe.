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
    <header className="sticky top-0 z-40 border-b border-[#D8D5C9] bg-[#F3F0E7]/90 shadow-sm shadow-[#142B26]/10 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3 font-semibold text-[#18231F]">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#B86C4B]/35 bg-[#142B26] text-sm font-bold text-[#18231F] shadow-lg">MV</span>
          <span className="truncate">MarketVibe</span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-medium text-[#59675F] lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-full px-2 py-1 transition hover:bg-[#142B26]/10 hover:text-[#18231F]">{label}</Link>
          ))}
        </nav>
        <Link href="/contact?offer=property-research" className="hidden rounded-xl bg-[#142B26] px-4 py-2 text-sm font-bold text-[#F8F5EC] transition hover:bg-[#DDE5D4] lg:inline-flex">
          Discuss a brief
        </Link>
        <button aria-label="Menu" className="rounded-md border border-[#C9C6BA] p-2 text-[#18231F] lg:hidden" onClick={() => setOpen((value) => !value)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-[#D8D5C9] bg-[#F3F0E7]/95 px-4 py-4 shadow-xl backdrop-blur lg:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-[#35483F]">
            {links.map(([label, href]) => (
              <Link key={href} href={href} className="rounded-lg px-3 py-2 hover:bg-[#142B26]/10 hover:text-[#18231F]" onClick={() => setOpen(false)}>{label}</Link>
            ))}
            <Link href="/contact?offer=property-research" className="rounded-lg bg-[#142B26] px-3 py-2 text-center font-semibold text-[#F8F5EC]" onClick={() => setOpen(false)}>Discuss a brief</Link>
          </div>
        </div>
      )}
    </header>
  );
}