import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use | MarketVibe Savings Lab",
  description: "Terms for using MarketVibe Savings Lab calculators and educational guides.",
};

const sections = [
  ["Purpose", "MarketVibe Savings Lab provides free calculators and educational information about household energy use. The content is general information, not personalised energy, financial, legal or engineering advice."],
  ["Estimates only", "Calculator results are estimates based on the inputs you provide and the assumptions described beside the tool. Actual consumption and bills can differ because of appliance cycles, operating conditions, tariff structures, taxes, standing charges and supplier-specific terms."],
  ["Your responsibility", "You are responsible for checking appliance labels, manuals, bills and tariff documents before making decisions. Do not rely on an estimate where a precise measurement or professional assessment is needed."],
  ["No guarantee", "We work to keep calculations and guides accurate, but we do not guarantee that all information is complete, current or suitable for every situation. We do not guarantee savings, lower bills or any particular outcome."],
  ["Third-party services", "The website may link to third-party websites, products or services. Those services are operated independently and are subject to their own terms, prices, availability and privacy practices."],
  ["Advertising and affiliate disclosure", "If advertising or affiliate links are introduced, they will be identified where required. An affiliate relationship does not change the calculation or editorial explanation in a guide."],
  ["Changes and availability", "We may update tools, guides or these terms as the site develops. The website may occasionally be unavailable or contain errors while updates are made."],
  ["Contact", "For questions about these terms, email hello@marketvibe1.com."],
] as const;

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-wider text-emerald-700">MarketVibe Savings Lab</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">Terms of use</h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: 5 December 2026</p>
      <p className="mt-6 leading-7 text-slate-700">By using this website, you agree to use the calculators and information as general educational tools and to check important figures against the original source.</p>
      <section className="mt-8 space-y-5">
        {sections.map(([title, body]) => <article key={title} className="border-b border-slate-200 pb-5"><h2 className="text-lg font-bold text-slate-950">{title}</h2><p className="mt-2 leading-7 text-slate-700">{body}</p></article>)}
      </section>
    </main>
  );
}
