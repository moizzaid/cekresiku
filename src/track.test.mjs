// Unit tests for the tracking engine with mocked HTTP responses.
// These tests do not call the network. Live tests need real keys (see scripts/probe.mjs).

import test, { beforeEach } from "node:test";
import assert from "node:assert/strict";
import { trackResi, clearCache, COURIERS } from "./track.mjs";

const KEYS = [
  "APICO_API_KEY",
  "BINDERBYTE_API_KEY",
  "TRACKING_PROVIDER_ORDER",
  "TRACKING_CACHE_TTL_SECONDS",
];
const saved = Object.fromEntries(KEYS.map((k) => [k, process.env[k]]));

beforeEach(() => {
  clearCache();
  for (const k of KEYS) delete process.env[k];
  process.env.TRACKING_CACHE_TTL_SECONDS = "0";
});

function jsonResponse(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

const APICO_OK = {
  is_success: true,
  message: "OK",
  data: {
    resi: "11LP00000001",
    status: "shipping",
    history: [
      { status: "processing", message: "Order dibuat", occurred_at: "2026-08-07T14:03:00+07:00" },
      { status: "shipping", message: "Paket dijemput kurir", occurred_at: "2026-08-08T09:20:00+07:00" },
    ],
  },
};

const BINDERBYTE_OK = {
  status: 200,
  message: "Successfully tracked package",
  data: {
    summary: {
      awb: "JP1234567890",
      courier: "J&T Cargo",
      service: "REG",
      status: "DELIVERED",
      date: "2026-10-02 13:33:00",
      desc: "",
    },
    detail: { origin: "JAKARTA", destination: "BANDUNG", shipper: "SHOP A", receiver: "BUYER B" },
    history: [{ date: "2026-10-02 13:33:00", desc: "DELIVERED TO [BUYER B]", location: "BANDUNG" }],
  },
};

test("api.co.id: normalizes a real response shape and sends the key header", async () => {
  process.env.APICO_API_KEY = "test-key";
  let seen;
  const fetchImpl = async (url, init) => {
    seen = { url: String(url), headers: init.headers };
    return jsonResponse(200, APICO_OK);
  };

  const out = await trackResi({ resi: "11lp00000001", courier: "lion", fetchImpl });

  assert.equal(out.ok, true);
  assert.equal(seen.url, "https://use.api.co.id/courier/v1/orders/track/11LP00000001");
  assert.equal(seen.headers["x-api-co-id"], "test-key");
  assert.equal(out.data.resi, "11LP00000001");
  assert.equal(out.data.courier.name, "Lion Parcel");
  assert.equal(out.data.status, "shipping");
  assert.equal(out.data.history.length, 2);
  assert.equal(out.data.history[1].desc, "Paket dijemput kurir");
  assert.equal(out.data.history[1].date, "2026-08-08T09:20:00+07:00");
  assert.equal(out.data.source.provider, "apico");
});

test("no API keys: returns a clear 503 error and never fabricates data", async () => {
  const out = await trackResi({
    resi: "11LP00000001",
    fetchImpl: async () => {
      throw new Error("network must not be called without a key");
    },
  });

  assert.equal(out.ok, false);
  assert.equal(out.status, 503);
  assert.equal(out.error.code, "NO_PROVIDER_CONFIGURED");
  assert.equal(out.data, undefined);
  assert.equal(out.error.attempts.length, 2);
});

test("rejects malformed resi and unknown courier with 400", async () => {
  const badResi = await trackResi({ resi: "ab", fetchImpl: async () => jsonResponse(500, {}) });
  assert.equal(badResi.ok, false);
  assert.equal(badResi.status, 400);
  assert.equal(badResi.error.code, "INVALID_RESI");

  const badCourier = await trackResi({ resi: "11LP00000001", courier: "dhl", fetchImpl: async () => jsonResponse(500, {}) });
  assert.equal(badCourier.status, 400);
  assert.equal(badCourier.error.code, "INVALID_COURIER");
});

test("api.co.id 401 with only api.co.id configured: AUTH_FAILED, no fake result", async () => {
  process.env.APICO_API_KEY = "bad-key";
  const out = await trackResi({
    resi: "11LP00000001",
    courier: "lion",
    fetchImpl: async () => jsonResponse(401, { is_success: false, message: "Invalid API key" }),
  });

  assert.equal(out.ok, false);
  assert.equal(out.status, 502);
  assert.equal(out.error.code, "AUTH_FAILED");
  assert.equal(out.error.provider, "apico");
  assert.equal(out.data, undefined);
});

test("falls back to BinderByte when api.co.id fails, and lowercases status", async () => {
  process.env.APICO_API_KEY = "bad-key";
  process.env.BINDERBYTE_API_KEY = "bb-key";
  let bbUrl;
  const fetchImpl = async (url) => {
    if (String(url).includes("use.api.co.id")) {
      return jsonResponse(401, { is_success: false, message: "Invalid API key" });
    }
    bbUrl = new URL(String(url));
    return jsonResponse(200, BINDERBYTE_OK);
  };

  const out = await trackResi({ resi: "jp1234567890", courier: "jnt_cargo", fetchImpl });

  assert.equal(out.ok, true);
  assert.equal(out.data.source.provider, "binderbyte");
  assert.equal(out.data.status, "delivered");
  assert.equal(out.data.courier.code, "jnt_cargo");
  assert.equal(out.data.courier.name, "J&T Cargo");
  assert.equal(out.data.detail.origin, "JAKARTA");
  assert.equal(out.data.history[0].location, "BANDUNG");
  assert.equal(bbUrl.origin + bbUrl.pathname, "https://api.binderbyte.com/v1/track");
  assert.equal(bbUrl.searchParams.get("api_key"), "bb-key");
  assert.equal(bbUrl.searchParams.get("courier"), "jnt_cargo");
  assert.equal(bbUrl.searchParams.get("awb"), "JP1234567890");
});

test("accepts all 11 courier codes and forwards each to api.co.id", async () => {
  process.env.APICO_API_KEY = "test-key";
  const codes = ["lion", "jnt_cargo", "anteraja", "idx", "jne", "jnt", "ninja", "paxel", "sap", "spx", "sicepat"];
  assert.deepEqual(Object.keys(COURIERS).sort(), [...codes].sort());

  for (const code of codes) {
    let called = false;
    const out = await trackResi({
      resi: "11LP00000001",
      courier: code,
      fetchImpl: async () => {
        called = true;
        return jsonResponse(200, APICO_OK);
      },
    });
    assert.equal(out.ok, true);
    assert.equal(out.data.courier.code, code);
    assert.equal(called, true);
  }
});

test("BinderByte without a courier: COURIER_REQUIRED (400); credit error maps to QUOTA_EXCEEDED (429)", async () => {
  process.env.BINDERBYTE_API_KEY = "bb-key";

  const noCourier = await trackResi({ resi: "JP1234567890", fetchImpl: async () => jsonResponse(200, BINDERBYTE_OK) });
  assert.equal(noCourier.ok, false);
  assert.equal(noCourier.status, 400);
  assert.equal(noCourier.error.code, "COURIER_REQUIRED");

  const noCredit = await trackResi({
    resi: "JP1234567890",
    courier: "jnt_cargo",
    fetchImpl: async () => jsonResponse(400, { status: 400, message: "Credit tidak cukup, silakan lakukan topup credit." }),
  });
  assert.equal(noCredit.ok, false);
  assert.equal(noCredit.status, 429);
  assert.equal(noCredit.error.code, "QUOTA_EXCEEDED");
});
