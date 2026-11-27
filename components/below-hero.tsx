import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { BUSINESS_HOURS, PHONE_DISPLAY, PHONE_URI } from "@/lib/contact";
import type { Product } from "@/components/landing-page";

type IconName = "tag" | "support" | "shield" | "tool";
function Icon({ name, className = "size-6" }: { name: IconName; className?: string }) {
  const common = { stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>{name === "tag" ? <><path d="M20 13.5 13.5 20 4 10.5V4h6.5L20 13.5Z" {...common} /><circle cx="8" cy="8" r="1" fill="currentColor" /></> : name === "support" ? <><path d="M4 13v-1a8 8 0 0 1 16 0v1M4 13h3v5H5a1 1 0 0 1-1-1v-4Zm16 0h-3v5h2a1 1 0 0 0 1-1v-4Zm-3 5c0 1.2-1 2-2.2 2H12" {...common} /></> : name === "shield" ? <><path d="M12 3 19 6v5c0 4.6-3 8.2-7 10-4-1.8-7-5.4-7-10V6l7-3Z" {...common} /><path d="m8.5 12 2.2 2.2 4.8-4.8" {...common} /></> : <><path d="M14.5 5.2a5 5 0 0 0-6.3 6.3L4 15.7A2.3 2.3 0 0 0 7.3 19l4.2-4.2a5 5 0 0 0 6.3-6.3l-2.7 2.7-2.3-.6-.6-2.3 2.3-2.7Z" {...common} /></>}</svg>;
}
function PhoneIcon() { return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4"><path d="M7.6 3.6 5.4 4.7c-.8.4-1.2 1.3-1 2.2C5.7 13.3 10.7 18.3 17.1 19.6c.9.2 1.8-.2 2.2-1l1.1-2.2c.4-.8 0-1.7-.7-2.1l-3-1.3c-.7-.3-1.6-.1-2 .5l-.8 1c-2.2-1.1-3.3-2.2-4.4-4.4l1-.8c.6-.5.8-1.3.5-2L9.7 4.3c-.4-.8-1.3-1.1-2.1-.7Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
const callClass = "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#DC2626] px-6 text-sm font-extrabold text-white hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]";
const strip: { title: string; copy: string; icon: IconName }[] = [
  { title: "Save 10%", copy: "With code PARTS10", icon: "tag" },
  { title: "Parts Specialists", copy: "Expert assistance", icon: "support" },
  { title: "Compatibility Guidance", copy: "Confirm before purchasing", icon: "shield" },
];
const advantages: { title: string; description: string; icon: IconName }[] = [
  { title: "Replacement Part Assistance", description: "Start your search with the details of your vehicle and the part you need.", icon: "tool" },
  { title: "Expert Parts Support", description: "Talk through your questions with an Auto King parts specialist.", icon: "support" },
  { title: "Affordable Alternatives", description: "Discuss used replacement options and pricing for your vehicle.", icon: "tag" },
  { title: "Compatibility Guidance", description: "Confirm the details and fit of your part before purchasing.", icon: "shield" },
];

function BenefitsStrip() {
  return <section className="border-b border-white/10 bg-[#171717] text-white" aria-label="Auto King benefits"><div className="mx-auto grid max-w-7xl gap-0 px-5 py-2 sm:grid-cols-3 sm:px-8 lg:px-10">{strip.map((item) => <div key={item.title} className="flex items-center gap-3 border-b border-white/10 py-4 last:border-b-0 sm:border-b-0 sm:border-l sm:px-5 sm:first:border-l-0 sm:first:pl-0"><span className="shrink-0 text-[#DC2626]"><Icon name={item.icon} /></span><div><p className="text-sm font-bold">{item.title}</p><p className="mt-0.5 text-xs leading-5 text-zinc-400">{item.copy}</p></div></div>)}</div></section>;
}

function WhyChoose({ product }: { product: Product }) {
  return <section className="bg-white py-14 text-zinc-950 sm:py-20" aria-labelledby="why-heading"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><p className="text-xs font-extrabold tracking-[0.15em] text-[#DC2626]">THE AUTO KING ADVANTAGE</p><h2 id="why-heading" className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Why Choose Our Used {product === "engine" ? "Engines" : "Transmissions"}?</h2><div className="mt-8 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">{advantages.map((item) => <article key={item.title} className="rounded-xl border border-zinc-200 bg-zinc-50 p-5"><span className="flex size-11 items-center justify-center rounded-lg bg-red-100 text-[#DC2626]"><Icon name={item.icon} /></span><h3 className="mt-4 text-base font-extrabold leading-6">{item.title}</h3><p className="mt-2 text-sm leading-6 text-zinc-600">{item.description}</p></article>)}</div><div className="mt-5 flex flex-col gap-4 rounded-xl border border-red-100 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-lg font-black text-[#B91C1C]">10% OFF on eligible parts</p><p className="mt-1 text-sm text-zinc-700">Mention code PARTS10 when calling.</p></div><a href={PHONE_URI} className={callClass}><PhoneIcon /> Call Now</a></div></div></section>;
}

function FAQ({ product }: { product: Product }) {
  const item = product === "engine" ? "engine" : "transmission";
  const faqs = [
    { q: `How do I find a replacement ${item}?`, a: `Select your vehicle year, make and model in the form, then call our team to discuss a replacement ${item}.` },
    { q: `How much does a used ${item} cost?`, a: `Pricing depends on the specific part and vehicle. Call a specialist to discuss available options and pricing.` },
    { q: `How can I confirm ${item} compatibility?`, a: `Have your vehicle details and VIN ready when you call. Our team can help confirm compatibility before you purchase.` },
    { q: `What warranty applies to a used ${item}?`, a: "Warranty terms can vary by part. Ask your specialist for the applicable coverage and terms before ordering." },
    { q: `How is a used ${item} shipped?`, a: "Shipping options, costs and timing depend on the part and destination. Our team can confirm the details for your order." },
    { q: "How do I claim the PARTS10 offer?", a: "Mention PARTS10 when calling. Ask your specialist whether your first order is eligible for the offer." },
  ];
  return <section className="bg-zinc-100 py-14 text-zinc-950 sm:py-20" aria-labelledby="faq-heading"><div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10"><p className="text-xs font-extrabold tracking-[0.15em] text-[#DC2626] uppercase">Frequently asked questions</p><h2 id="faq-heading" className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Answers for your {item} search</h2><div className="mt-8 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white px-5">{faqs.map((faq) => <details key={faq.q} className="group"><summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-bold leading-6 text-zinc-950 marker:content-none hover:text-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] sm:text-base">{faq.q}<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5 shrink-0 text-[#DC2626] group-open:rotate-180"><path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></summary><p className="pb-5 pr-8 text-sm leading-6 text-zinc-600">{faq.a}</p></details>)}</div></div></section>;
}

function FinalCTA({ product }: { product: Product }) {
  return <section className="bg-[#202020] py-10 text-white sm:py-12"><div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto_auto] lg:items-center lg:gap-8 lg:px-10"><div><p className="text-xs font-extrabold tracking-[0.15em] text-red-400 uppercase">Exclusive Sale Offer</p><h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Ready to Get Your {product === "engine" ? "Engine" : "Transmission"}?</h2><p className="mt-2 text-sm leading-6 text-zinc-300">Call our team and mention PARTS10 to save 10% on eligible first orders.</p></div><div className="grid grid-cols-2 gap-4 rounded-lg border border-white/15 bg-white/5 p-4 lg:min-w-60"><div><p className="text-[10px] font-extrabold tracking-wide text-red-400 uppercase">Exclusive offer</p><p className="mt-1 whitespace-nowrap text-2xl font-black">10% OFF</p><p className="text-xs text-zinc-400">Eligible first orders</p></div><div className="border-l border-white/20 pl-4"><p className="text-[10px] font-extrabold tracking-wide text-red-400 uppercase">Code</p><p className="mt-1 font-mono text-xl font-black">PARTS10</p></div></div><a href={PHONE_URI} className={`${callClass} whitespace-nowrap`}><PhoneIcon /> Call Now: {PHONE_DISPLAY}</a></div></section>;
}

async function CurrentYear() { await connection(); return new Date().getFullYear(); }
function Footer() {
  return <footer className="bg-[#0A0A0A] text-zinc-300"><div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-10"><div><Link href="/" aria-label="Auto King USA home" className="inline-flex"><Image src="/logo/logo.webp" alt="Auto King USA" width={300} height={100} className="h-auto w-36" /></Link></div><nav aria-label="Footer navigation"><h2 className="text-sm font-bold text-white">Parts</h2><div className="mt-3 grid gap-3 text-sm"><Link href="/" className="hover:text-white">Used Engines</Link><Link href="/used-transmissions" className="hover:text-white">Used Transmissions</Link></div></nav><div><h2 className="text-sm font-bold text-white">Business Hours</h2><p className="mt-3 text-sm leading-6 text-zinc-400">{BUSINESS_HOURS}</p></div><div><h2 className="text-sm font-bold text-white">Call Us</h2><a href={PHONE_URI} className="mt-3 inline-flex min-h-11 items-center text-sm font-bold text-red-400 hover:text-white">{PHONE_DISPLAY}</a></div></div><div className="border-t border-white/10 px-5 py-5 text-center text-xs text-zinc-500">© <Suspense fallback=""><CurrentYear /></Suspense> The Auto King USA. All rights reserved.</div></footer>;
}

export function BelowHero({ product }: { product: Product }) { return <><BenefitsStrip /><WhyChoose product={product} /><FAQ product={product} /><FinalCTA product={product} /><Footer /></>; }
