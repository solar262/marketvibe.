import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-semibold text-white">MarketVibe Savings Lab</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">Practical UK home-energy calculators and clear guides to help households understand what everyday energy use may cost.</p>
        </div>
        <div>
          <p className="font-semibold text-white">Free tools</p>
          <div className="mt-3 grid gap-2 text-sm">
            <Link href="/tools/electricity-cost-calculator" className="hover:text-white">Electricity cost calculator</Link>
            <Link href="/guides" className="hover:text-white">Home energy guides</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold text-white">Information</p>
          <div className="mt-3 grid gap-2 text-sm">
            <Link href="/about" className="hover:text-white">About</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <Link href="/privacy" className="hover:text-white">Privacy policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of use</Link>
            <Link href="/cookies" className="hover:text-white">Cookies</Link>
            <Link href="/impressum" className="hover:text-white">Legal notice</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-500">© {new Date().getFullYear()} MarketVibe. Calculations are estimates based on the inputs you provide.</div>
    </footer>
  );
}
