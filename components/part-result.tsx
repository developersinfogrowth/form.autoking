"use client";

import { useState } from "react";
import { PHONE_URI } from "@/lib/contact";

export function PartResult({ vehicle, onChange }: { vehicle: string; onChange: () => void }) {
  const [copyStatus, setCopyStatus] = useState("");
  async function copyCode() {
    try { await navigator.clipboard.writeText("PARTS10"); setCopyStatus("Promo code copied."); }
    catch { setCopyStatus("Could not copy. Please select and copy PARTS10."); }
  }
  return <section className="mt-4 rounded-lg border border-zinc-200 p-3" aria-labelledby="result-heading">
    <div className="flex items-start gap-2"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="mt-0.5 size-5 shrink-0 text-green-700"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" /><path d="m8 12 2.5 2.5L16.5 8.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg><div><h3 id="result-heading" className="text-base font-extrabold text-zinc-950">Your Part Search Is Complete!</h3><p className="mt-1 text-sm text-zinc-600">{vehicle}</p></div></div>
    <div className="mt-3 grid grid-cols-2 gap-2 rounded-lg bg-red-50 p-3"><div><p className="text-[10px] font-extrabold tracking-wide text-red-700 uppercase">Exclusive Sale Offer</p><p className="mt-1 text-2xl font-black leading-none text-red-700">10% OFF</p><p className="mt-1 text-xs text-zinc-700">On eligible first orders</p></div><div className="border-l border-red-200 pl-3"><p className="text-[10px] font-extrabold tracking-wide text-red-700">USE CODE</p><div className="mt-1 flex items-center gap-2"><strong className="font-mono text-lg font-black text-zinc-950">PARTS10</strong><button type="button" onClick={copyCode} aria-label="Copy promo code PARTS10" className="inline-flex size-9 items-center justify-center rounded border border-red-200 bg-white text-red-700 hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4"><rect x="8" y="8" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.8" /><path d="M16 8V6.5A1.5 1.5 0 0 0 14.5 5h-8A1.5 1.5 0 0 0 5 6.5v8A1.5 1.5 0 0 0 6.5 16H8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></button></div><p role="status" aria-live="polite" className="text-xs text-zinc-700">{copyStatus}</p></div></div>
    <a href={PHONE_URI} className="mt-3 flex min-h-12 w-full items-center justify-center rounded-md bg-[#DC2626] px-3 text-center text-sm font-extrabold text-white hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">Call Now &amp; Claim 10% Off</a>
    <p className="mt-2 text-xs leading-5 text-zinc-600">Mention PARTS10 when calling. Offer applies to eligible first orders. Availability and vehicle compatibility must be confirmed.</p>
    <button type="button" onClick={onChange} className="mt-2 text-sm font-bold text-zinc-700 underline underline-offset-2 hover:text-red-700">Change vehicle details</button>
  </section>;
}
