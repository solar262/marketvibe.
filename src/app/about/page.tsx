import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About MarketVibe Savings Lab",
  description: "Our approach to practical home-energy calculators and clear household energy information.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-wider text-emerald-700">About us</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">Useful tools. Clear calculations. No guessed tariffs.</h1>
      <div className="mt-6 space-y-4 text-base leading-7 text-slate-700">
        <p>MarketVibe Savings Lab is building a practical library of free household energy calculators and plain-English guides for UK readers.</p>
        <p>Our first tool estimates appliance electricity costs from the wattage, hours of use and unit rate entered by the visitor. The calculation is shown openly so people can check the assumptions rather than relying on unexplained scores or headline savings claims.</p>
        <p>We do not claim to know your personal tariff, guarantee a saving, or recommend a supplier based on incomplete information. Where a guide uses an example number, it is labelled as an example and should not be mistaken for a current market price.</p>
        <p>We aim to expand the toolkit carefully, checking calculations and explaining limitations before adding new features.</p>
        <p>Contact: <a className="font-semibold text-emerald-800 underline" href="mailto:hello@marketvibe1.com">hello@marketvibe1.com</a></p>
      </div>
    </main>
  );
}
