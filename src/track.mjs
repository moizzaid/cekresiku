// Tracking orchestrator: validates input, tries configured providers in order,
// caches successful results in memory, and returns normalized data or a clear error.

import { trackWithApiCoId, PROVIDER as APICO } from "./providers/api_co_id.mjs";
import { trackWithBinderByte, PROVIDER as BINDERBYTE } from "./providers/binderbyte.mjs";

// Courier codes match the api.co.id courier list. Lion Parcel and J&T Cargo are the priority couriers.
export const COURIERS = Object.freeze({
  lion: "Lion Parcel",
  jnt_cargo: "J&T Cargo",
  anteraja: "AnterAja",
  idx: "ID Express",
  jne: "JNE",
  jnt: "J&T Express",
  ninja: "Ninja Xpress",
  paxel: "Paxel",
  sap: "SAP Express",
  spx: "SPX (Shopee Express)",
  sicepat: "SiCepat Express",
});

export const RESI_PATTERN = /^[A-Za-z0-9-]{6,40}$/;

const DEFAULT_ORDER = [APICO, BINDERBYTE];
const cache = new Map();

export function clearCache() {
  cache.clear();
}

export function configuredProviders() {
  return {
    [APICO]: { configured: Boolean(process.env.APICO_API_KEY), env: "APICO_API_KEY" },
    [BINDERBYTE]: { configured: Boolean(process.env.BINDERBYTE_API_KEY), env: "BINDERBYTE_API_KEY" },
  };
}

function providerOrder() {
  const raw = process.env.TRACKING_PROVIDER_ORDER;
  const list = raw
    ? raw.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean)
    : DEFAULT_ORDER;
  return list.filter((p) => p === APICO || p === BINDERBYTE);
}

function cacheTtlMs() {
  const n = Number(process.env.TRACKING_CACHE_TTL_SECONDS ?? 300);
  return Number.isFinite(n) && n > 0 ? n * 1000 : 0;
}

/**
 * Track a parcel.
 * @param {{ resi: string, courier?: string, fetchImpl?: typeof fetch }} input
 * @returns {Promise<{ ok: true, data: object } | { ok: false, status: number, error: object }>}
 */
export async function trackResi({ resi, courier, fetchImpl = fetch } = {}) {
  const cleanResi = typeof resi === "string" ? resi.trim().toUpperCase() : "";
  if (!RESI_PATTERN.test(cleanResi)) {
    return {
      ok: false,
      status: 400,
      error: { code: "INVALID_RESI", message: "Parameter resi must be 6-40 letters, digits, or hyphens." },
    };
  }

  const cleanCourier = courier ? String(courier).trim().toLowerCase() : null;
  if (cleanCourier && !(cleanCourier in COURIERS)) {
    return {
      ok: false,
      status: 400,
      error: {
        code: "INVALID_COURIER",
        message: `Parameter courier must be one of: ${Object.keys(COURIERS).join(", ")}, or omit it.`,
      },
    };
  }

  const cacheKey = `${cleanCourier ?? "any"}:${cleanResi}`;
  const hit = cache.get(cacheKey);
  if (hit && hit.expiresAt > Date.now()) {
    return { ok: true, data: hit.data, cached: true };
  }

  const attempts = [];

  for (const provider of providerOrder()) {
    const out =
      provider === APICO
        ? await trackWithApiCoId({ resi: cleanResi, fetchImpl })
        : await trackWithBinderByte({ resi: cleanResi, courier: cleanCourier, fetchImpl });

    if (out.ok) {
      const r = out.result;
      const data = {
        resi: r.resi,
        courier: { code: cleanCourier ?? null, name: r.courier_name ?? (cleanCourier ? COURIERS[cleanCourier] : null) },
        status: r.status,
        summary: r.summary,
        detail: r.detail,
        history: r.history,
        source: r.source,
        fetched_at: new Date().toISOString(),
        raw: r.raw,
      };
      const ttl = cacheTtlMs();
      if (ttl > 0) cache.set(cacheKey, { data, expiresAt: Date.now() + ttl });
      return { ok: true, data };
    }

    attempts.push(out.error);
  }

  const meaningful = attempts.find((a) => a.code !== "MISSING_CREDENTIALS");
  if (!meaningful) {
    return {
      ok: false,
      status: 503,
      error: {
        code: "NO_PROVIDER_CONFIGURED",
        message:
          "No tracking provider has an API key. Set APICO_API_KEY (free, https://dashboard.api.co.id) or BINDERBYTE_API_KEY in .env. See .env.example.",
        attempts,
      },
    };
  }

  const status =
    meaningful.code === "NOT_FOUND"
      ? 404
      : meaningful.code === "QUOTA_EXCEEDED"
        ? 429
        : meaningful.code === "BAD_REQUEST" || meaningful.code === "COURIER_REQUIRED"
          ? 400
          : 502;

  return { ok: false, status, error: { ...meaningful, attempts } };
}
