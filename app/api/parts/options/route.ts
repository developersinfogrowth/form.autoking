import type { VehicleOption } from "@/lib/vehicle-data";

const upstreamUrl = "https://www.infoautoparts.com/api/parts/options";
const timeoutMs = 5_000;

class PartsUpstreamError extends Error {
  constructor(readonly kind: "network" | "upstream" | "invalid-response", readonly status?: number) {
    super(kind);
  }
}

function toOptions(payload: unknown): VehicleOption[] {
  if (!Array.isArray(payload) || !payload.every((item): item is VehicleOption => Boolean(item) && typeof item === "object" && typeof item.id === "string" && typeof item.name === "string")) {
    throw new Error("Parts upstream returned an invalid response.");
  }

  return payload.map(({ id, name }) => ({ id, name }));
}

function isTransient(error: unknown) {
  return error instanceof PartsUpstreamError && (error.kind === "network" || (error.kind === "upstream" && Boolean(error.status && error.status >= 500)));
}

async function getPartsOptions(): Promise<VehicleOption[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    let response: Response;
    try {
      response = await fetch(upstreamUrl, { next: { revalidate: 3_600 }, signal: controller.signal });
    } catch {
      throw new PartsUpstreamError("network");
    }
    if (!response.ok) throw new PartsUpstreamError("upstream", response.status);
    try {
      return toOptions(await response.json());
    } catch (error) {
      if (error instanceof PartsUpstreamError) throw error;
      throw new PartsUpstreamError("invalid-response");
    }
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET() {
  try {
    try {
      return Response.json({ options: await getPartsOptions() });
    } catch (error) {
      if (!isTransient(error)) throw error;
      await new Promise((resolve) => setTimeout(resolve, 150));
      return Response.json({ options: await getPartsOptions() });
    }
  } catch (error) {
    console.error("Parts reference-data request failed", {
      kind: error instanceof PartsUpstreamError ? error.kind : "unknown",
      status: error instanceof PartsUpstreamError ? error.status : undefined,
    });
    return Response.json({ error: "Parts are unavailable." }, { status: 502 });
  }
}
