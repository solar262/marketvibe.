import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#D8D5C9] bg-[#F3F0E7] text-[#18231F]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-sm sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <p className="font-semibold text-[#18231F]">MarketVibe</p>
          <p className="mt-3 max-w-md leading-6 text-[#6B756D]">Evidence-led UK property research in development for builders, developers, estate agents and other property businesses.</p>
        </div>
        <div>
          <p className="font-semibold text-[#18231F]">Explore</p>
          <div className="mt-3 grid gap-2 text-[#6B756D]">
            <Link href="/engine">How it works</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold text-[#18231F]">Information</p>
          <div className="mt-3 grid gap-2 text-[#6B756D]">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/refund-policy">Refund Policy</Link>
            <Link href="/cookies">Cookies</Link>
            <Link href="/impressum">Legal Notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}