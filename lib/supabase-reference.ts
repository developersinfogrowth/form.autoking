import "server-only";
import type { VehicleOption } from "@/lib/vehicle-data";

type Failure = "configuration" | "network" | "upstream" | "invalid-response";
type SupabaseRow = { id?: unknown; name?: unknown };
const TIMEOUT_MS = 5_000;

export class ReferenceDataError extends Error {
  constructor(readonly kind: Failure, readonly status?: number, readonly code?: string) { super(kind); }
}

function config() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) throw new ReferenceDataError("configuration");
  return { url: url.replace(/\/$/, ""), anonKey };
}

function options(payload: unknown): VehicleOption[] {
  if (!Array.isArray(payload) || !payload.every((row): row is SupabaseRow => Boolean(row) && typeof row === "object" && (typeof row.id === "string" || (typeof row.id === "number" && Number.isSafeInteger(row.id))) && typeof row.name === "string")) throw new ReferenceDataError("invalid-response");
  return payload.map((row) => ({ id: String(row.id), name: String(row.name) }));
}

async function fetchOptions(url: string, anonKey: string): Promise<VehicleOption[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    let response: Response;
    try { response = await fetch(url, { headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` }, next: { revalidate: 300 }, signal: controller.signal }); }
    catch { throw new ReferenceDataError("network"); }
    if (!response.ok) {
      let code: string | undefined;
      try { const body: unknown = await response.json(); const candidate = (body as { code?: unknown })?.code; if (typeof candidate === "string" && /^[A-Za-z0-9_]{1,32}$/.test(candidate)) code = candidate; } catch { /* Response may not be JSON. */ }
      throw new ReferenceDataError("upstream", response.status, code);
    }
    try { return options(await response.json()); }
    catch (error) { if (error instanceof ReferenceDataError) throw error; throw new ReferenceDataError("invalid-response"); }
  } finally { clearTimeout(timeout); }
}

export async function getSupabaseOptions(query: string): Promise<VehicleOption[]> {
  const { url, anonKey } = config();
  const requestUrl = `${url}/rest/v1/${query}`;
  try { return await fetchOptions(requestUrl, anonKey); }
  catch (error) {
    if (!(error instanceof ReferenceDataError) || (error.kind !== "network" && !(error.kind === "upstream" && error.status && error.status >= 500))) throw error;
    await new Promise((resolve) => setTimeout(resolve, 150));
    return fetchOptions(requestUrl, anonKey);
  }
}
