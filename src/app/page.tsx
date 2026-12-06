import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  FileSearch,
  MapPinned,
  ShieldCheck,
  Workflow,
} from "lucide-react";

export const metadata: Metadata = {
  title: "MarketVibe | UK Property Opportunity Research",
  description:
    "Evidence-led UK property research for developers, builders, estate agents and property businesses. Understand public planning and brownfield signals with clear sources and limitations.",
};

const principles = [
  {
    icon: FileSearch,
    title: "Source-led research",
    body: "Every useful finding should point back to its original public source, with dates and context kept visible.",
  },
  {
    icon: MapPinned,
    title: "Location that means something",
    body: "A signal is only useful when the property location is supported by evidence—not guessed from a publisher or search profile.",
  },
  {
    icon: ShieldCheck,
    title: "Clear confidence and limits",
    body: "Separate confirmed facts from context and items that still need checking. No invented leads or guaranteed outcomes.",
  },
];

const workflow = [
  ["01", "Define the brief", "Choose the UK area and the type of property opportunity relevant to your business."],
  ["02", "Review public evidence", "Use source-backed planning and brownfield information, with dates and provenance attached."],
  ["03", "Check before acting", "Verify current status, ownership and suitability independently before contacting anyone or making a decision."],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F3F0E7] text-[#18231F]">
      <section className="relative border-b border-[#D8D5C9]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_8%,rgba(184,108,75,0.16),transparent_34rem),radial-gradient(ellipse_at_88%_22%,rgba(42,91,67,0.12),transparent_30rem)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_0.92fr] md:py-24 lg:px-8 lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#B86C4B]/30 bg-[#B86C4B]/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#96543C]">
              <Building2 className="h-3.5 w-3.5" />
              UK property opportunity intelligence
            </p>
            <h1 className="mt-7 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Find the property signals worth a closer look.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#59675F] sm:text-lg">
              MarketVibe is developing evidence-led research for UK property businesses. Bring public planning and brownfield context together, understand where each finding came from, and see what still needs verifying before you act.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact?topic=property-research" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#142B26] px-5 py-3.5 text-sm font-bold text-[#F8F5EC] transition hover:bg-[#DDE5D4]">
                Discuss your research needs <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/about" className="inline-flex items-center justify-center rounded-xl border border-[#C9C6BA] bg-[#142B26]/55 px-5 py-3.5 text-sm font-semibold text-[#18231F] transition hover:bg-[#142B26]/10">
                About MarketVibe
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs font-medium text-[#6B756D]">
              {["UK-focused direction", "Public-source evidence", "No fabricated lead claims"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#477553]" /> {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-[#B86C4B]/15 via-[#6E8B69]/10 to-[#D6C8AE]/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-[#D8D5C9] bg-[#EAE6DA]/95 p-5 shadow-2xl shadow-[#142B26]/10 sm:p-7">
              <div className="flex items-center justify-between border-b border-[#D8D5C9] pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A85F43]">Illustrative research brief</p>
                  <h2 className="mt-1.5 text-lg font-semibold">Property opportunity review</h2>
                </div>
                <span className="rounded-full border border-[#B86C4B]/35 bg-[#B86C4B]/10 px-3 py-1 text-[10px] font-semibold text-[#9C563C]">Example only</span>
              </div>
              <div className="mt-5 space-y-3">
                <div className="rounded-2xl border border-[#B86C4B]/30 bg-[#B86C4B]/[0.07] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#96543C]">Public source</p>
                  <p className="mt-2 text-sm font-semibold">Brownfield land register</p>
                  <p className="mt-1 text-xs leading-5 text-[#6B756D]">A site inventory entry can provide useful context; it is not proof that a site is available or ready for development.</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#D8D5C9] bg-[#142B26]/45 p-4">
                    <p className="text-xs font-semibold text-[#355E4D]">Evidence to retain</p>
                    <p className="mt-2 text-sm text-[#59675F]">Source link, reference, location and publication or update date.</p>
                  </div>
                  <div className="rounded-2xl border border-[#D8D5C9] bg-[#142B26]/45 p-4">
                    <p className="text-xs font-semibold text-[#9C563C]">Checks still needed</p>
                    <p className="mt-2 text-sm text-[#59675F]">Current planning position, ownership, site status and suitability.</p>
                  </div>
                </div>
                <div className="rounded-2xl border border-[#6E8B69]/35 bg-[#6E8B69]/[0.10] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#315B45]">
                    <ShieldCheck className="h-4 w-4" /> Evidence before assumptions
                  </div>
                  <p className="mt-2 text-xs leading-5 text-[#6B756D]">This is a product illustration, not a live property record or a verified lead.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#A85F43]">Built around useful evidence</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Research you can inspect, not claims you have to trust.</h2>
          <p className="mt-4 leading-7 text-[#6B756D]">Property data changes, public registers have limitations, and a promising signal is not automatically a sales opportunity. MarketVibe is being designed to make those distinctions clear.</p>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {principles.map(({ icon: Icon, title, body }) => (
            <article key={title} className="rounded-2xl border border-[#D8D5C9] bg-[#142B26]/55 p-6">
              <Icon className="h-7 w-7 text-[#A85F43]" />
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#6B756D]">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#D8D5C9] bg-[#EAE6DA]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Workflow className="h-6 w-6 text-[#A85F43]" />
            <p className="text-sm font-semibold text-[#A85F43]">How the research should work</p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {workflow.map(([number, title, body]) => (
              <article key={number} className="border-l border-[#B86C4B]/35 pl-5">
                <p className="text-sm font-bold text-[#A85F43]">{number}</p>
                <h3 className="mt-3 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6B756D]">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#B86C4B]/30 bg-gradient-to-br from-[#E4E8D9] via-[#F8F5EC] to-[#E8D8CC] p-7 sm:p-10">
          <h2 className="max-w-2xl text-2xl font-semibold sm:text-3xl">Tell us what kind of property opportunities matter to your business.</h2>
          <p className="mt-3 max-w-2xl leading-7 text-[#59675F]">We are validating the first UK research workflows with property businesses. No payment is requested on this page and no live data coverage is implied.</p>
          <Link href="/contact?topic=property-research" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#142B26] px-5 py-3 text-sm font-bold text-[#F8F5EC] transition hover:bg-[#DDE5D4]">
            Contact MarketVibe <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
