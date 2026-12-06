import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About MarketVibe | UK Property Research",
  description: "MarketVibe is developing evidence-led property research for UK property businesses.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F3F0E7] text-[#18231F]">
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-[#A85F43]">About</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">Property research should show its working.</h1>
        <p className="mt-6 leading-8 text-[#59675F]">
          MarketVibe is developing evidence-led research for UK property businesses, including builders, developers, estate agents and related professionals. The focus is public property context that can help people decide what deserves a closer look.
        </p>
        <p className="mt-4 leading-8 text-[#6B756D]">
          We believe source links, dates, location accuracy and clear limitations matter more than impressive-looking lead counts. Public register entries are not automatically available sites, planning approvals or sales opportunities. Important details such as current status and ownership must be checked independently.
        </p>
        <p className="mt-4 leading-8 text-[#6B756D]">
          The first research workflows are being validated. We will only describe a dataset as live, verified or comprehensive when that claim is supported by current evidence.
        </p>
        <p className="mt-8 text-sm text-[#6B756D]">Contact: <a className="font-semibold text-[#A85F43] underline" href="mailto:hello@marketvibe1.com">hello@marketvibe1.com</a></p>
      </section>
    </main>
  );
}