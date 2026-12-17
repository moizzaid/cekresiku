// api.co.id provider - free /courier/v1/* tracking endpoint.
// Docs: https://docs.api.co.id/en/kurir-api/tracking-balance
// Auth: header "x-api-co-id". Base URL: https://use.api.co.id
// The endpoint takes only the tracking number (resi). It has no courier parameter.

export const PROVIDER = "apico";

const BASE_URL = "https://use.api.co.id";

function mapHttpError(status, message) {
  if (status === 401 || status === 403) return "AUTH_FAILED";
  if (status === 404) return "NOT_FOUND";
  if (status === 429) return "QUOTA_EXCEEDED";
  if (status === 400 || status === 422) return "BAD_REQUEST";
  return "UPSTREAM_ERROR";
}

/**
 * Track one resi with api.co.id.
 * Returns { ok: true, result } or { ok: false, error }.
 * Never returns made-up data.
 */
export async function trackWithApiCoId({ resi, fetchImpl = fetch }) {
  const apiKey = process.env.APICO_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      error: {
        code: "MISSING_CREDENTIALS",
        provider: PROVIDER,
        message: "APICO_API_KEY is not set. Create a free key at https://dashboard.api.co.id",
      },
    };
  }

  const url = `${BASE_URL}/courier/v1/orders/track/${encodeURIComponent(resi)}`;

  let res;
  try {
    res = await fetchImpl(url, {
      headers: { "x-api-co-id": apiKey, accept: "application/json" },
      signal: AbortSignal.timeout(15000),
    });
  } catch (err) {
    return {
      ok: false,
      error: {
        code: "UPSTREAM_UNAVAILABLE",
        provider: PROVIDER,
        message: `Cannot reach api.co.id: ${err?.message ?? "network error"}`,
      },
    };
  }

  const body = await res.json().catch(() => null);

  if (!res.ok || !body || body.is_success !== true) {
    const message = body?.message || `api.co.id returned HTTP ${res.status}`;
    const code = mapHttpError(res.status, message);
    return {
      ok: false,
      error: {
        code,
        provider: PROVIDER,
        http_status: res.status,
        message,
        ...(code === "NOT_FOUND" ? { note: "api.co.id did not find this tracking number. It may be invalid, not yet scanned, or not supported by this endpoint." } : {}),
      },
    };
  }

  const data = body.data ?? {};
  const rawHistory = Array.isArray(data.history) ? data.history : [];
  const history = rawHistory.map((h) => ({
    date: h.occurred_at ?? h.date ?? null,
    desc: h.message ?? h.desc ?? h.status ?? "",
    location: h.location ?? "",
  }));
  const latest = history.at(-1) ?? null; // docs example lists the oldest event first

  return {
    ok: true,
    result: {
      resi: data.resi ?? resi,
      courier_name: data.courier ?? null,
      status: String(data.status ?? "unknown").toLowerCase(),
      summary: {
        awb: data.resi ?? resi,
        courier: data.courier ?? null,
        service: data.service ?? null,
        status: data.status ?? null,
        date: latest?.date ?? null,
        desc: latest?.desc ?? "",
      },
      detail: data.origin || data.destination || data.shipper || data.receiver
        ? {
            origin: data.origin ?? null,
            destination: data.destination ?? null,
            shipper: data.shipper ?? null,
            receiver: data.receiver ?? null,
          }
        : null,
      history,
      source: { provider: PROVIDER },
      raw: body,
    },
  };
}
