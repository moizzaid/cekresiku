// BinderByte provider - credit-based tracking API.
// Docs: https://binderbyte.com/docs/resi
// Auth: api_key query parameter (as documented by BinderByte).
// Base URL: https://api.binderbyte.com
// Courier codes: lion = Lion Parcel, jnt_cargo = J&T Cargo, jnt = J&T Express.

export const PROVIDER = "binderbyte";

const BASE_URL = "https://api.binderbyte.com";

export const BINDERBYTE_COURIERS = Object.freeze({
  lion: "lion",
  jnt_cargo: "jnt_cargo",
  jnt: "jnt",
});

function mapError(status, message) {
  const lower = String(message || "").toLowerCase();
  if (status === 401 || status === 403) return "AUTH_FAILED";
  if (status === 429) return "QUOTA_EXCEEDED";
  if (lower.includes("credit tidak cukup") || lower.includes("kuota")) return "QUOTA_EXCEEDED";
  if (status === 404 || lower.includes("not found") || lower.includes("tidak ditemukan")) return "NOT_FOUND";
  if (status === 400 && (lower.includes("awb") || lower.includes("parameter"))) return "BAD_REQUEST";
  if (status === 503) return "UPSTREAM_UNAVAILABLE";
  return "UPSTREAM_ERROR";
}

/**
 * Track one resi with BinderByte. Requires a courier code.
 * Returns { ok: true, result } or { ok: false, error }.
 * Never returns made-up data.
 */
export async function trackWithBinderByte({ resi, courier, fetchImpl = fetch }) {
  const apiKey = process.env.BINDERBYTE_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      error: {
        code: "MISSING_CREDENTIALS",
        provider: PROVIDER,
        message: "BINDERBYTE_API_KEY is not set. Create a key at https://binderbyte.com",
      },
    };
  }

  const code = BINDERBYTE_COURIERS[String(courier ?? "").toLowerCase()];
  if (!code) {
    return {
      ok: false,
      error: {
        code: "COURIER_REQUIRED",
        provider: PROVIDER,
        message: "BinderByte needs a courier parameter (lion or jnt_cargo) for this endpoint.",
      },
    };
  }

  const url = `${BASE_URL}/v1/track?api_key=${encodeURIComponent(apiKey)}&courier=${encodeURIComponent(code)}&awb=${encodeURIComponent(resi)}`;

  let res;
  try {
    res = await fetchImpl(url, {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(15000),
    });
  } catch (err) {
    return {
      ok: false,
      error: {
        code: "UPSTREAM_UNAVAILABLE",
        provider: PROVIDER,
        message: `Cannot reach BinderByte: ${err?.message ?? "network error"}`,
      },
    };
  }

  const body = await res.json().catch(() => null);

  if (!res.ok || !body || Number(body.status) !== 200 || !body.data) {
    const message = body?.message || `BinderByte returned HTTP ${res.status}`;
    const code2 = mapError(Number(body?.status) || res.status, message);
    return {
      ok: false,
      error: {
        code: code2,
        provider: PROVIDER,
        http_status: Number(body?.status) || res.status,
        message,
      },
    };
  }

  const d = body.data;
  const s = d.summary ?? {};
  const dt = d.detail ?? null;
  const history = (Array.isArray(d.history) ? d.history : []).map((h) => ({
    date: h.date ?? null,
    desc: h.desc ?? "",
    location: h.location ?? "",
  }));

  return {
    ok: true,
    result: {
      resi: s.awb ?? resi,
      courier_name: s.courier ?? null,
      status: String(s.status ?? "unknown").trim().toLowerCase() || "unknown",
      summary: {
        awb: s.awb ?? resi,
        courier: s.courier ?? null,
        service: s.service ?? null,
        status: s.status ?? null,
        date: s.date ?? null,
        desc: s.desc ?? "",
      },
      detail: dt
        ? {
            origin: dt.origin ?? null,
            destination: dt.destination ?? null,
            shipper: dt.shipper ?? null,
            receiver: dt.receiver ?? null,
          }
        : null,
      history,
      source: { provider: PROVIDER },
      raw: body,
    },
  };
}
