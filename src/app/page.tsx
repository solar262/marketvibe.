import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, CarFront, Languages, MessageSquareText, Megaphone, Sparkles, Video } from "lucide-react";
export const metadata: Metadata = { title: "Dealer Studio AI | Vehicle marketing, made in minutes", description: "Create polished used-car listings, English and German adverts, social posts, video scripts and buyer replies from one vehicle brief." };
const outputs = [
  { icon: CarFront, title: "Vehicle adverts", copy: "Clear, persuasive listings with the details buyers need and no invented specifications." },
  { icon: Languages, title: "English + German", copy: "Create both versions from one brief, ready for UK and German-speaking audiences." },
  { icon: Megaphone, title: "Social campaigns", copy: "Facebook and Instagram captions, promotional angles and calls to action." },
  { icon: Video, title: "Short-video scripts", copy: "Practical TikTok, Reels and YouTube Shorts scripts built around each car." },
  { icon: MessageSquareText, title: "Buyer responses", copy: "Helpful enquiry replies and FAQs your team can adapt before sending." },
  { icon: BadgeCheck, title: "One consistent source", copy: "Keep the vehicle facts together so every piece of copy starts from the same brief." },
];
export default function Home() {
 return <main className="min-h-screen bg-[#f7f5f0] text-[#20231f]">
  <section className="relative overflow-hidden border-b border-[#e6e2d9]"><div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(198,218,197,.55),transparent_30rem),radial-gradient(circle_at_10%_90%,rgba(233,219,196,.65),transparent_28rem)]"/>
   <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:py-24">
    <div><p className="inline-flex items-center gap-2 rounded-full border border-[#cbd6c7] bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[.16em] text-[#48644c]"><Sparkles className="h-4 w-4"/> Marketing toolkit for independent dealers</p>
     <h1 className="mt-7 max-w-3xl text-5xl font-semibold leading-[1.04] tracking-[-.045em] sm:text-6xl">Every car deserves a better advert.</h1>
     <p className="mt-6 max-w-xl text-lg leading-8 text-[#62665f]">Turn one set of vehicle details into a complete marketing pack: polished listings, English and German copy, social posts, short-video scripts and buyer replies.</p>
     <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link href="/studio" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#263e2b] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#38543d]">Build a vehicle pack <ArrowRight className="h-4 w-4"/></Link><Link href="/pricing" className="inline-flex items-center justify-center rounded-full border border-[#c8c9bf] bg-white/70 px-7 py-4 text-sm font-semibold text-[#30372f] hover:bg-white">View simple pricing</Link></div>
     <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#62665f]"><span>✓ No marketplace fees</span><span>✓ No listing scraping</span><span>✓ You review before publishing</span></div>
    </div>
    <div className="rounded-[2rem] border border-[#e0ddd4] bg-white/80 p-4 shadow-[0_30px_90px_-45px_rgba(38,62,43,.35)] backdrop-blur"><div className="rounded-[1.5rem] bg-[#202b22] p-6 text-white sm:p-8">
     <div className="flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-[.18em] text-[#b8cbb5]">Example vehicle pack</span><span className="rounded-full bg-[#425b45] px-3 py-1 text-xs text-[#e2f0df]">8 content assets</span></div>
     <h2 className="mt-7 text-2xl font-semibold">2021 Volkswagen Golf 1.5 TSI</h2><p className="mt-2 text-sm text-[#c2cfc0]">Illustrative example · replace with your vehicle facts</p>
     <div className="mt-6 grid grid-cols-2 gap-3">{["Sales listing","SEO description","English + German","Facebook post","Instagram caption","Video script","Buyer FAQs","Enquiry reply"].map((item,i)=><div key={item} className="rounded-xl border border-white/10 bg-white/[.06] p-3"><span className="text-xs text-[#a9c1a6]">0{i+1}</span><p className="mt-2 text-sm font-medium">{item}</p></div>)}</div>
     <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#b8cbb5]"><span>One vehicle brief</span><span>One downloadable pack ↗</span></div>
    </div></div>
   </div>
  </section>
  <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20"><div className="max-w-2xl"><p className="text-sm font-semibold uppercase tracking-[.16em] text-[#58745a]">From details to demand</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">The repetitive work, in one place.</h2><p className="mt-4 leading-7 text-[#62665f]">Dealer Studio AI is designed for small and independent used-car dealers who need consistent marketing without spending hours writing every advert from scratch.</p></div>
   <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{outputs.map(({icon:Icon,title,copy})=><article key={title} className="rounded-2xl border border-[#e2ded5] bg-white p-6"><div className="grid h-11 w-11 place-items-center rounded-xl bg-[#edf2e9] text-[#49634b]"><Icon className="h-5 w-5"/></div><h3 className="mt-5 text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#686d65]">{copy}</p></article>)}</div>
  </section>
  <section className="bg-[#e9eee5]"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between"><div><h2 className="text-2xl font-semibold">Create your first vehicle pack.</h2><p className="mt-2 text-sm text-[#626b60]">Try the studio with your own vehicle details. Review every claim before publishing.</p></div><Link href="/studio" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#263e2b] px-7 py-4 text-sm font-semibold text-white hover:bg-[#38543d]">Open the studio <ArrowRight className="h-4 w-4"/></Link></div></section>
 </main>;
}