import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-[#d9ded2] bg-[#e9ede4] text-[#294536]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_.7fr_.7fr] lg:px-10">
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#294536] text-[10px] font-bold text-[#f4f2e9]">MV</span>
            <span className="font-serif text-xl tracking-tight">MarketVibe</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-[#69766d]">Evidence-led UK property research in development for builders, developers, estate agents and property businesses.</p>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[.18em] text-[#87947f]">Look closer. Know the source.</p>
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#87947f]">Explore</p>
          <div className="mt-4 grid gap-3 text-sm text-[#526458]">
            <Link className="hover:text-[#1d3528]" href="/engine">Research approach</Link>
            <Link className="hover:text-[#1d3528]" href="/about">About</Link>
            <Link className="inline-flex items-center gap-1 hover:text-[#1d3528]" href="/contact">Contact <ArrowUpRight className="h-3 w-3"/></Link>
          </div>
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#87947f]">Information</p>
          <div className="mt-4 grid gap-3 text-sm text-[#526458]">
            <Link className="hover:text-[#1d3528]" href="/privacy">Privacy</Link>
            <Link className="hover:text-[#1d3528]" href="/terms">Terms</Link>
            <Link className="hover:text-[#1d3528]" href="/refund-policy">Refund Policy</Link>
            <Link className="hover:text-[#1d3528]" href="/cookies">Cookies</Link>
            <Link className="hover:text-[#1d3528]" href="/impressum">Legal Notice</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-[#d1d9cb]"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-[11px] text-[#879087] sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10"><span>© {new Date().getFullYear()} MarketVibe. All rights reserved.</span><span>UK property research · Development stage</span></div></div>
    </footer>
  );
}
