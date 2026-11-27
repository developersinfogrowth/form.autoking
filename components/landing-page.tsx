import { Navbar } from "@/components/navbar";
import { VehicleSearchCard } from "@/components/vehicle-search-card";
import { BelowHero } from "@/components/below-hero";
import { PHONE_DISPLAY, PHONE_URI } from "@/lib/contact";
import { connection } from "next/server";
import { Suspense } from "react";

export type Product = "engine" | "transmission";
async function SearchCard({ part }: { part: string }) {
  await connection();
  return <VehicleSearchCard defaultPartName={part} currentYear={new Date().getFullYear()} />;
}
const content = {
  engine: { title: "Quality Used Engines, Matched to Your Vehicle.", label: "Used engines", part: "Engine", copy: "Tell us about your vehicle and our parts specialists will help you confirm the right used engine." },
  transmission: { title: "Reliable Used Transmissions, Ready for the Road.", label: "Used transmissions", part: "Transmission", copy: "Select your vehicle details and speak with an Auto King specialist about a compatible used transmission." },
};

export function LandingPage({ product }: { product: Product }) {
  const page = content[product];
  return <main className="min-h-screen bg-[#0A0A0A]"><Navbar />
    <section className="relative overflow-hidden border-b border-white/10 bg-[#0A0A0A]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(220,38,38,0.22),transparent_34%),radial-gradient(circle_at_88%_75%,rgba(255,255,255,0.07),transparent_30%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_530px] lg:items-center lg:gap-16 lg:px-10 lg:py-20">
        <div className="max-w-2xl"><p className="inline-flex rounded-full border border-red-500/35 bg-red-500/10 px-3 py-1.5 text-xs font-bold tracking-[0.16em] text-red-200 uppercase">Auto King USA · {page.label}</p>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.05]">{page.title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">{page.copy}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"><a href={PHONE_URI} className="inline-flex min-h-14 items-center justify-center rounded-lg bg-[#DC2626] px-6 font-extrabold text-white shadow-lg shadow-red-950/50 transition hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Call Now</a><p className="text-sm leading-5 text-zinc-400">Prefer to talk it through? Call a parts specialist<br className="hidden sm:block" /> at <strong className="text-white">{PHONE_DISPLAY}</strong>.</p></div>
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-3 border-t border-white/15 pt-6 text-sm sm:gap-4">
            <div><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2 size-6 text-[#DC2626]"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 16.99 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" /></svg><strong className="block text-white">Quality Tested</strong><span className="text-xs leading-5 text-zinc-400">Quality-checked parts</span></div>
            <div><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2 size-6 text-[#DC2626]"><path d="M14 18V6a2 2 0 0 0-2-2H3a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h2m9 0h-5m5 0h1m4 0h2a1 1 0 0 0 1-1v-3.7a1 1 0 0 0-.2-.6l-3.5-4.4a1 1 0 0 0-.8-.3H14" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></svg><strong className="block text-white">Nationwide Shipping</strong><span className="text-xs leading-5 text-zinc-400">Across the USA</span></div>
            <div><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2 size-6 text-[#DC2626]"><path d="M3 14h3v6H5a2 2 0 0 1-2-2v-4Zm18 0h-3v6h1a2 2 0 0 0 2-2v-4ZM3 14v-1a9 9 0 0 1 18 0v1M18 20a3 3 0 0 1-3 2h-3" /></svg><strong className="block text-white">Expert Support</strong><span className="text-xs leading-5 text-zinc-400">Dedicated parts specialists</span></div>
          </div>
        </div>
        <Suspense fallback={<div className="min-h-80 rounded-xl bg-white" aria-label="Loading vehicle search" />}><SearchCard part={page.part} /></Suspense>
      </div>
    </section>
    <BelowHero product={product} />
  </main>;
}
