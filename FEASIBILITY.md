# FEASIBILITY.md — Can we track Lion Parcel and J&T Cargo for free?

Date: 16 December 2026. Live test update: 17 December 2026.

## 1. The question

Can an independent website show **real** tracking results for **any valid** Lion Parcel and J&T Cargo tracking number, using **free, open-source** technology only, **without** CAPTCHA or anti-bot bypass, and **without** recurring cost?

## 2. Short answer

**Not verified yet. api.co.id is the best free candidate, but one key question is still open.**

On 17 December 2026, the free quota probe passed with a real api.co.id key:

- api.co.id lists **Lion Parcel (`lion`)** and **J&T Cargo (`jnt_cargo`)** (11 couriers in total).
- `/courier/v1/*` endpoints (couriers, balance, tracking) are documented as **free** and are outside the monthly rates quota.
- The account balance is **0 IDR**, and no paid service was activated.

But live tracking did **not** return shipment data yet. Four sample Lion Parcel numbers taken from Lion Parcel's official documentation all returned **HTTP 404 `Order not found`** from api.co.id. No official J&T Cargo sample number was found, so J&T Cargo live tracking is untested.

These results do **not** prove that api.co.id tracking is broken. They may mean:

1. the doc examples are old test shipments that were removed, or
2. api.co.id only returns orders created through api.co.id, not waybills from other channels.

A valid, recent resi from a shipment **not** created through api.co.id is needed to tell these apart. That is the main blocker now.

**BinderByte** supports both couriers with one call (`lion`, `jnt_cargo`) and is a clean technical fallback, but it is credit-based (no published free tier).

**Official courier APIs** are the reliable long-term answer, but both need a partner agreement. Price and approval are not public.

A zero-cost production site is possible only if api.co.id confirms free arbitrary-waybill tracking and permits public use. Otherwise the real choices are:

1. Courier partner agreements (Lion Parcel, J&T Cargo), or
2. A paid aggregator plan with a written public-portal/reseller license, or
3. Limit the free site to a small free quota on api.co.id, if permitted.

## 3. Options compared

| Option | Real data | Lion Parcel | J&T Cargo | Cost | Works without contract? | Production fit |
|---|---|---|---|---|---|---|
| api.co.id `/courier/v1/orders/track/{resi}` | Endpoint live and key works; real result not verified | Listed | Listed | Free per docs | Free key, self-serve | Best free candidate. Verify external waybills + public-use permission. |
| BinderByte `/v1/track` | Yes | Yes (`lion`) | Yes (`jnt_cargo`) | Prepaid credits (example 15/request after package) | Key + credit | Fallback / demo. Not free at scale. |
| Lion Parcel official | Yes | Yes | No | Contract | No (MOU/PKS required) | Long-term production |
| J&T Cargo Open Platform | Yes | No | Yes | Not public | No (enterprise certification) | Long-term production |
| J&T Express developer API | Yes | No | J&T Express only | Agreement | No | Not J&T Cargo |
| Cekresi.com API | — | — | — | — | Closed to public | No |
| Cekresi.com widget | Yes, in their frame | Yes | Yes | Free | Embed only | No own data or pages |
| 17TRACK / Ship24 / AfterShip / TrackingMore / Track24 | Yes | Yes | Varies | Paid; free quotas tiny | Key, but resale/portal use banned | No (license blocks a public tracker) |
| Scraping courier pages / GitHub scrapers | Technically possible | Yes | Maybe | Free | **Unauthorized** | No |

## 4. Proof of concept (built in this folder)

A zero-dependency Node.js backend (Node 22+; tested on Node 24.14) with two provider adapters.

```
package.json
.env.example
src/
  server.mjs                  HTTP API on 127.0.0.1:8787
  track.mjs                   validation, provider order, fallback, memory cache, error mapping
  providers/api_co_id.mjs     GET https://use.api.co.id/courier/v1/orders/track/{resi}
  providers/binderbyte.mjs    GET https://api.binderbyte.com/v1/track?api_key=&courier=&awb=
  track.test.mjs              unit tests with mocked HTTP (no network)
scripts/
  probe.mjs                   live probe CLI (--resi, --courier, --provider, --quota)
```

Endpoints:

- `GET /health` — shows which providers have a key.
- `GET /api/track?resi=<nomor>&courier=lion|jnt_cargo` — returns normalized JSON. `courier` is optional for api.co.id and required for BinderByte.
- `GET /api/track?...&debug=1` — adds the raw provider response.

`npm run probe -- --quota` now reads api.co.id couriers and balance. It makes no tracking calls. BinderByte quota is read only if `BINDERBYTE_API_KEY` is set.

Safety rules built in:

- Every result comes from a provider response. The engine has no code path that generates status, history, or events.
- No key, no request. The server returns `503 NO_PROVIDER_CONFIGURED` with the name of the missing env var.
- Upstream errors map to clear codes: `AUTH_FAILED`, `NOT_FOUND`, `QUOTA_EXCEEDED`, `BAD_REQUEST`, `UPSTREAM_ERROR`, `UPSTREAM_UNAVAILABLE`.
- Invalid resi or courier gives `400`.
- Successful results are cached in memory for 300 seconds (configurable). Failures are not cached.
- API keys stay on the server. The browser never sees them.

## 5. Test results

### 5.1 Proof of concept (16 Dec 2026)

| Test | Result |
|---|---|
| Unit tests (`npm test`), mocked HTTP: normalization of both providers, fallback order, error mapping, no-key behavior, input validation | Passed (6/6) |
| `GET /health` against local server | Passed |
| `GET /api/track?resi=11LP00000001&courier=lion` with no keys | HTTP 503 `NO_PROVIDER_CONFIGURED`, no data |
| `GET /api/track?resi=ab` | HTTP 400 `INVALID_RESI` |
| Live api.co.id call without key (curl) | HTTP 401 from api.co.id: key required. Endpoint is live. |

### 5.2 Live tests with a real api.co.id key (17 Dec 2026)

No key value is written in this file or printed in any output.

**Quota probe (`GET /courier/v1/couriers`, `GET /courier/v1/balance`):**

| Item | Result |
|---|---|
| Couriers listed | 11: Anteraja, ID Express, JNE Express, **J&T Cargo (`jnt_cargo`)**, J&T Express, **Lion Parcel (`lion`)**, Ninja Express, Paxel, SAP Express, SPX Express, SiCepat Express |
| Account balance | 0 IDR (`{"balance":0,"currency":"IDR"}`) |
| Quota fields in API response | None. No rate/quota headers were returned. |
| BinderByte | Skipped — `BINDERBYTE_API_KEY` is not set |

**Tracking calls (`GET /courier/v1/orders/track/{resi}` via api.co.id):**

| Resi tested | Source | Result |
|---|---|---|
| `88LP1774519850763` | Lion Parcel release note, 26 March 2026 (Sample Tracking) | HTTP 404 `NOT_FOUND`, "Order not found" |
| `88LP1764084629944` | Lion Parcel docs, Track Shipment guide example | HTTP 404 `NOT_FOUND`, "Order not found" |
| `88LP1739861960665` | Lion Parcel docs, STT Detail example | HTTP 404 `NOT_FOUND`, "Order not found" |
| `99LP1723518405831` | Lion Parcel docs, API Tracking example | HTTP 404 `NOT_FOUND`, "Order not found" |
| `JP0000000000` | Placeholder, not a real shipment | HTTP 404 `NOT_FOUND`, "Order not found" |

What these calls show:

- The API key is accepted. No call returned 401.
- api.co.id did not return status, history, timestamps, or delivery updates for any sample number.
- The four Lion Parcel numbers are examples published by Lion Parcel in its own documentation. They were not booked through api.co.id.
- No official sample J&T Cargo tracking number was found. J&T Cargo real tracking is therefore **not verified**.
- The placeholder J&T Cargo call only confirms error behavior. It is not a tracking result.

### 5.3 Answers to the six live-test questions

| # | Question | Status | Finding |
|---|---|---|---|
| 1 | Official sample tracking numbers | Partial | Lion Parcel publishes example STT numbers in its docs (listed above). No official J&T Cargo sample number was found in public sources. Third-party blogs list example numbers, but those are not official and were not used. |
| 2 | Test both couriers with api.co.id | Partial | Lion Parcel tested with 4 official doc examples: all 404. J&T Cargo is listed by api.co.id and accepts the endpoint, but no valid J&T Cargo resi is available to test. |
| 3 | Real status, history, timestamps, delivery updates | **Not verified** | No successful tracking response yet. The documented response shape includes `status`, `history[]`, and `occurred_at`, but this is from docs, not from a live shipment. |
| 4 | Free monthly request limit under the Standard plan | **Partly confirmed** | Public docs do not use the name "Standard". They list Free (Rp 0, **1,000 successful calls/month**), Starter (10,000), Pro (25,000), Business (100,000). That quota applies only to `GET /courier/v2/rates`. `GET /courier/v1/*` (couriers, locations, addresses, **tracking**, balance) is listed as **free** and outside that quota. Only successful rate checks count. The tracking API returns no quota data, so check the plan label and usage in the api.co.id dashboard. |
| 5 | Permission for an independent public tracking website | **Not confirmed** | No public terms-of-service page was found on api.co.id (only a privacy policy; common terms URLs return 404). The docs say to keep the API key on the server and never in front-end code. Nothing in public docs grants or forbids use on a public third-party tracking portal. Written confirmation from api.co.id support is needed before launch. |
| 6 | Shipments created outside api.co.id | **Not confirmed** | The docs present tracking as part of the api.co.id order flow: from rates -> order -> tracking, with the path `/courier/v1/orders/track/{resi}`. All four external Lion Parcel doc examples returned "Order not found". This may be old test data, or it may mean only api.co.id orders are searchable. A real external resi is needed to confirm. |

Further check (17 Dec 2026, second pass):

- J&T Cargo Open Platform (https://open.jtcargo.co.id/) puts its API docs and help center behind sign-in. No official public sample AWB was found.
- The api.co.id website links only a privacy policy (https://api.co.id/privacy-policy/). No public terms-of-service page was found. Common terms URLs return 404.
- The api.co.id dashboard is behind sign-in. The "Standard" plan label and its usage numbers can only be read in your account.
- No additional tracking calls were made in this pass. The results above did not change.

Sources:

- api.co.id getting started (pricing and free `/courier/v1/*`): https://docs.api.co.id/en/kurir-api/getting-started
- api.co.id tracking and balance: https://docs.api.co.id/en/kurir-api/tracking-balance
- api.co.id error codes: https://docs.api.co.id/en/kurir-api/reference
- api.co.id courier product page and FAQ: https://api.co.id/integrasi-api-pengiriman/
- api.co.id privacy policy (only legal page found): https://api.co.id/privacy-policy/
- Lion Parcel API Tracking docs: https://docs.lionparcel.com/api/api-reference-en/api-reference/api-tracking
- Lion Parcel STT Detail docs: https://docs.lionparcel.com/api/api-reference-en/api-reference/stt-detail
- Lion Parcel Track Shipment guide: https://docs.lionparcel.com/guides/guides-en/features/track-shipment
- Lion Parcel release note, 26 March 2026 (Sample Tracking): https://docs.lionparcel.com/release-note/release-note-en/news-and-update/26-march-2026
- J&T Cargo Open Platform (no public sample or docs without login): https://open.jtcargo.co.id/

## 6. Risks and limits

- **Free quota can be drained.** If `/courier/v1/*` is truly free and unmetered, a public endpoint is open to abuse and to upstream rate limits. We need per-IP limits, caching, and a check of the real limits in the dashboard.
- **Undocumented behavior.** api.co.id docs do not say what happens for an unknown resi or an external resi. Four external doc examples returned 404 "Order not found". The first valid external resi test will show whether the endpoint tracks arbitrary waybills.
- **No courier parameter on api.co.id.** One resi is sent without a courier code. If two couriers use the same number format, the lookup may be ambiguous. BinderByte needs the courier, so the UI should ask for the courier (or auto-detect by prefix later).
- **Response coverage.** api.co.id docs show resi, status, and history. BinderByte also returns origin, destination, shipper, and receiver. Our normalized shape keeps both.
- **Terms.** api.co.id publishes no clear license for a public third-party tracking site. Get written confirmation before launch. Do not scrape.
- **Privacy.** Store minimum data. Do not keep phone numbers or full addresses.

## 7. What I need from you to finish the live test

1. **One valid Lion Parcel resi** (recent or already delivered) from a shipment **not** created through api.co.id.
2. **One valid J&T Cargo resi** from a shipment **not** created through api.co.id.
3. Optional: check the api.co.id dashboard and tell me the plan name shown and the monthly usage/quota shown for the courier product. This confirms the "Standard" plan limit.
4. Optional: if you want, send this question to api.co.id support (dashboard ticket) and share the answer:

   > Hello. I use the Kurir API on a free account. Can I use `GET /courier/v1/orders/track/{resi}` on a free public website where anyone can check a tracking number? Can it track waybills from shipments that were not created through api.co.id? Is `/courier/v1/*` free and outside the monthly rates quota on the Standard plan? Thank you.

Then I will run:

```bash
npm run probe -- --resi <lion-resi> --courier lion --provider apico
npm run probe -- --resi <jnt-cargo-resi> --courier jnt_cargo --provider apico
```

## 8. Recommendation

Do **not** start frontend development yet.

First, run the two live tracking tests with your real resi. If api.co.id returns full history and timestamps for external waybills, the technical path is proven. Then get written permission from api.co.id for public use before launch.

If external waybills return "Order not found", the free api.co.id path does not fit an independent tracking site. In that case, choose one of:

1. Official partner access with Lion Parcel and J&T Cargo, or
2. BinderByte with paid credits (not free), or
3. Another licensed aggregator plan with a written public-portal license.

Keep the provider-adapter design. Primary candidate: api.co.id. Fallback: BinderByte. In parallel, contact Lion Parcel and J&T Cargo partner teams for long-term official access.
