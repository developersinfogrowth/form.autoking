import { connection } from "next/server";
import { getSupabaseOptions, ReferenceDataError } from "@/lib/supabase-reference";
export async function GET() { await connection(); try { return Response.json({ options: await getSupabaseOptions("makes?select=id%2Cname&order=name.asc") }); } catch (error) { console.error("Makes reference data failed", { kind: error instanceof ReferenceDataError ? error.kind : "unknown" }); return Response.json({ error: "Makes are unavailable." }, { status: 502 }); } }
