import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | MarketVibe Savings Lab",
  description: "How MarketVibe Savings Lab handles website visits, calculator inputs and messages sent through the contact page.",
};

const sections = [
  ["Calculator inputs", "The electricity calculator runs in your browser. The values you enter are used to calculate the estimate on the page and are not submitted to MarketVibe as part of the calculation."],
  ["Information you send us", "If you contact us, we receive the information you choose to include in your message, such as your email address and the contents of your enquiry. We use it to respond and keep an appropriate support record."],
  ["Website analytics", "The website uses Vercel Analytics to understand general website usage and improve performance. Analytics may process technical and usage information such as page views, referring pages and device/browser details."],
  ["Cookies and similar technologies", "The site and its hosting or analytics providers may use essential or similar technologies for security, performance and measurement. If advertising or additional analytics services are introduced, this notice and any required consent controls will be updated before they are enabled."],
  ["Advertising and affiliate links", "The site may introduce advertising or affiliate links in the future. If that happens, relevant disclosures will be shown clearly. Third-party sites have their own privacy policies and practices."],
  ["Service providers", "We use service providers to host and operate the website, including Vercel. Providers process information only as needed to provide their services and under their applicable terms."],
  ["Retention and your rights", "We retain contact messages only for as long as reasonably needed to respond, maintain records and meet legal obligations. Depending on your location and applicable law, you may have rights to access, correct, delete or restrict the use of personal information."],
  ["Contact", "For privacy questions or requests, email hello@marketvibe1.com."],
] as const;

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-wider text-emerald-700">MarketVibe Savings Lab</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">Privacy policy</h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: 5 December 2026</p>
      <p className="mt-6 leading-7 text-slate-700">This notice explains how information is handled when you use MarketVibe Savings Lab. It should be read alongside any notices shown by third-party services you choose to visit.</p>
      <section className="mt-8 space-y-5">
        {sections.map(([title, body]) => <article key={title} className="border-b border-slate-200 pb-5"><h2 className="text-lg font-bold text-slate-950">{title}</h2><p className="mt-2 leading-7 text-slate-700">{body}</p></article>)}
      </section>
    </main>
  );
}
