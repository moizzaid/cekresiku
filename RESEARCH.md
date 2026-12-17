# RESEARCH.md — Indonesian Parcel Tracking Engine Research

Project: independent Indonesian parcel tracking website (Cek Resi).
Phase: 1 — research and proof of concept.
Research date: 16 December 2026.
All sources are public pages. No paid service was bought or activated. No key or credential was used for research.

## 0. Research questions

1. Official Lion Parcel tracking API.
2. Official J&T Cargo tracking API.
3. Free Indonesian parcel tracking APIs.
4. Api.co.id tracking service.
5. BinderByte free limits.
6. Cekresi.com free widget and API.
7. Open-source GitHub engines and libraries.
8. Authorized methods to get real tracking data.
9. Commercial permissions and free request limits.

## 1. Official courier APIs

### 1.1 Lion Parcel

| Item | Detail |
|---|---|
| Docs | https://docs.lionparcel.com/api/api-reference-en/api-tracking |
| Tracking endpoint | `GET {BASE_URL}/v3/stt/track?q={stt_no \| external_ref \| shipment_id}` |
| Base URL (production) | `https://api-middleware.lionparcel.com` |
| Base URL (staging) | `https://api-stg-middleware.thelionparcel.com` |
| Auth | `Authorization: Bearer <token>`. Token is issued per service category (rates / order / tracking) and per 3LC/area. |
| Access | Partner only. An active cooperation agreement (MOU/PKS) is required. Client ID / API key comes from the Lion Parcel integration team. |
| Rate limit | Tracking is listed at 500 RPM per IP (endpoint table in the docs). |
| Webhooks | Status webhooks are available for some partners. |
| Cost | Not published. Contractual, partner-based. |
| Apply | https://lionparcel.com/korporasi or sales@thelionparcel.com |

Sources:
- Tracking docs: https://docs.lionparcel.com/api/api-reference-en/api-tracking
- Authentication: https://docs.lionparcel.com/api/api-reference-en/api-reference/authentication
- Base URL: https://docs.lionparcel.com/api/api-reference-en/api-reference/base-url
- FAQ (agreement required): https://docs.lionparcel.com/api/api-reference-en/other/frequently-asked-questions-faq
- Integration checklist: https://docs.lionparcel.com/api/api-reference-en/getting-started/integration-guide-and-checklist
- Business flow (aggregator model mentioned): https://docs.lionparcel.com/api/api-reference-en/introduction/business-flow

Public web tracker: https://lionparcel.com/track accepts up to 50 STT at once. It is a web page, not a documented API. I found no primary evidence for a public `https://lionparcel.com/api/track` endpoint. Do not depend on one.

### 1.2 J&T Cargo

| Item | Detail |
|---|---|
| Official site | https://www.jtcargo.id/ (has a public "Cek Status" form) |
| API portal | https://open.jtcargo.co.id/ — J&T Cargo Open Platform |
| Services listed | Order service; "Logistics trajectory" (tracking) |
| Onboarding (from portal) | Registered user -> developer certification -> enterprise certification -> online joint debugging -> launch |
| Auth / endpoint / rate limit | Not public. Must log in and pass certification. |
| Cost | Not published. |
| Note | `jntcargo.co.id` is a J&T Cargo partner/agent site, not the corporate site. |
| Note | J&T Cargo is a separate network and API from J&T Express. |

Sources: https://open.jtcargo.co.id/ , https://www.jtcargo.id/ , https://jntcargo.co.id/

### 1.3 J&T Express (for comparison)

| Item | Detail |
|---|---|
| Docs | https://developer.jet.co.id/documentation |
| Tracking | `POST` to the URL shown in the client dashboard; Basic Authorization; body includes `awb` and `eccompanyid` |
| Access | Fill the information form, register, sign a cooperation agreement with a J&T agent. Sandbox keys in the dashboard. |
| Cost / rate limit | Not published. |
| Public tracker | https://jet.co.id/track (web page, not API) |

Source: https://developer.jet.co.id/documentation

## 2. Aggregator and third-party tracking APIs

### 2.1 api.co.id (best free candidate)

| Item | Detail |
|---|---|
| Docs | https://docs.api.co.id/en/kurir-api/getting-started |
| Tracking | `GET https://use.api.co.id/courier/v1/orders/track/{resi}` |
| Auth | Header `x-api-co-id: YOUR_API_KEY`. Missing or wrong key gives HTTP 401. |
| Response | `{ is_success, message, data: { resi, status, history: [{ status, message, occurred_at }] } }` |
| Cost | `/courier/v1/*` endpoints (couriers, locations, addresses, **tracking**, balance) are documented as **free**. |
| Rates endpoint | `GET /courier/v2/rates`: free plan 1,000 successful calls/month; Starter Rp50,000/10,000; Pro Rp79,000/25,000; Business Rp199,000/100,000. Only 2xx calls count. Quota resets on the 1st (WIB). HTTP 429 `quota_exceeded` when empty. |
| Tracking quota | No separate tracking quota is stated in the docs. |
| Supported couriers (product page) | JNE, J&T Express, **J&T Cargo**, SiCepat, SAP Express, Ninja Xpress, IDExpress, **Lion Parcel**, AnterAja, Paxel (10 couriers). `GET /courier/v1/couriers` returns the active list. |
| Key | Free account at https://dashboard.api.co.id |
| Open question | The docs describe tracking as "shipment status history by tracking number (AWB)" and the flow is order-centric. I could not verify from the docs whether arbitrary waybills (not booked through api.co.id) are accepted. This needs a live test. |
| Commercial terms | No explicit reseller or public-portal grant found in the docs. Confirm in writing before launch. |

Live check (16 Dec 2026, no key):
```
GET https://use.api.co.id/courier/v1/orders/track/JP0000000000
-> HTTP 401 {"is_success":false,"message":"API key required in x-api-co-id header or 'Authorization: Bearer' header"}
```
The endpoint is live and reachable. It needs a key.

Sources: https://docs.api.co.id/en/kurir-api/tracking-balance , https://docs.api.co.id/en/kurir-api/getting-started , https://docs.api.co.id/en/kurir-api/reference , https://api.co.id/integrasi-api-pengiriman

### 2.2 BinderByte

| Item | Detail |
|---|---|
| Docs | https://binderbyte.com/docs/resi |
| Tracking | `GET https://api.binderbyte.com/v1/track?api_key=...&courier=...&awb=...` |
| Auth | `api_key` query parameter (as documented). |
| Couriers | 28 couriers. Codes include `lion` (Lion Parcel), `jnt_cargo` (J&T Cargo), `jnt` (J&T Express), `jne`, `sicepat`, `pos`, `anteraja`, `spx`, `ide`, `sap`, `ninja`, `tiki`, and others. |
| Special params | `number` (last 5 phone digits) for `jne`, and for locked `sicepat`. `date` for `laris_cargo`. |
| Free tier | **No free tier is published.** Access is credit-based. |
| Quota endpoint | `GET /v1/checkQuota` returns `count`, `limit`, `price`, `balance`. Docs example: `limit: "100"`, `price: "15"`, `balance: "311331.00"`. Remainder = `limit - count`. When the package is used up, each request costs `price` from the balance. Example error: `Credit tidak cukup, silakan lakukan topup credit.` |
| Error codes | 400 bad parameter / no credit; 403 key has no access to the product; 503 product in maintenance. |
| Commercial terms | https://binderbyte.com/syarat-dan-ketentuan — paid packages; no explicit reseller or public tracking-portal license found. |
| Result | Normalized `summary`, `detail` (origin, destination, shipper, receiver), `history[]` (newest first). |

Sources: https://binderbyte.com/docs/resi , https://docs.binderbyte.com/api/cek-resi , https://binderbyte.com/syarat-dan-ketentuan

### 2.3 Cekresi.com

| Item | Detail |
|---|---|
| API docs | https://cekresi.com/api.php |
| Documented URL formats | Trial `https://api.cekresi.com/trial?key=...&awb=...&courier=...&output=json`; active `https://api.cekresi.com/v2?...` |
| Current status | The API page ends with: "Mohon maaf, saat ini Rest API belum tersedia untuk publik." The REST API is **not available to the public**. The FAQ page says the same. |
| Widget | https://cekresi.com/widget-cek-resi.php — copy-paste embed code, listed under "Free Tools". Free to embed. An explicit commercial-use license was not found on the page. |
| Site coverage | 60+ couriers, including Lion Parcel and J&T Cargo. |

Decision: the widget is an iframe-style embed of Cekresi's own page, not our own API. It cannot power our own result pages or SEO content. The API is closed. Not usable for the engine.

### 2.4 Other providers

| Provider | Free tier / trial | Entry price | Rate limit | Lion Parcel | J&T Cargo (ID) | Public portal / resale allowed? |
|---|---|---|---|---|---|---|
| RajaOngkir (Komerce) | Starter Rp0, 100 hits/day ("Cek Ongkir"; free tracking quota not itemized) | Pro Rp149,000/mo (25,000/day); Enterprise Rp249,000/mo (50,000/day) | Daily quota | Yes (`lion`) | No (not listed) | Not documented |
| Komship (Komerce) | Key by request; "can be used for free" claim, no quota published | — | Not published | No | No | Not documented |
| KiriminAja | No public free tier | Not public | Sandbox 10 RPM; Basic 60 RPM; Pro 600 RPM | Yes (`lion` code) | Yes (`jtcargo` code) | Account-based; terms not public |
| 17TRACK | New accounts after 7 Jan 2026: one-time 200 free order numbers. Older help page says 100/month. | $119 / 5,000 numbers (12 months); $569 / 25,000; $2,869 / 150,000; $9,299 / 500,000 | 3 req/s; 40 numbers/request | Yes | Yes (`jt-cargo-id`) | Internal business use only. No resale, service bureau, hosted third-party use, or competing product without written consent. |
| TrackingMore | Free plan has no API | Basic $11/mo ($9 annual), 150 credits; Pro $74/mo ($59 annual), 1,200 credits | 6 req/s Basic; 10 req/s Pro | Yes | Yes | No resale, sublicense, or bulk automated access. |
| Ship24 | 10 shipments/month | Pro $39/mo, 1,000 shipments; $99 / 5,000; $349 / 25,000 | 10 req/s | Yes | Not confirmed | No resale/sublicense. |
| AfterShip | No free tier (trial only) | Essentials $59/mo, 1,000 ($49 annual); Premium $118/mo, 1,000 ($99 annual). **API only on Premium.** | 10 req/s (Premium) | Yes | Yes (`jtcargo`) | Intermediary terms restrict aggregation and reuse. |
| Track24 | 1 req/s, 10/min, 100/day, 500/month, with visible link back | Per unique code per month in RUB (4 RUB -> 0.70 RUB by volume) | Free limits above | Yes | Not confirmed | **Forbids use to build parcel tracking services.** |
| Easyship | $0 plan, $0.05 per successful off-platform tracking shipment | Plus from $29/mo (100 included) | Monthly allowance | Not confirmed | Not confirmed | Shipping API; white-label via sales |
| ParcelPanel | Free 20 orders/month | Essential $11/mo, 200 orders | 3 req/s; 40 per request | Yes | Not confirmed (Brazil only) | Post-purchase app; portal rights not documented |

Sources:
- https://www.rajaongkir.com/docs/shipping-cost/tracking , https://www.rajaongkir.com/docs/shipping-cost/getting_started/courier_availability , https://www.rajaongkir.com/pricing
- https://developer.komship.id/ , https://developer.komship.id/reference/api-reference/order
- https://developer.kiriminaja.com/docs/introduction
- https://api.17track.net/en/doc , https://www.17track.net/en/api , https://www.17track.net/en/carriers/lion-parcel , https://www.17track.net/en/carriers/jt-cargo-id , https://www.17track.net/en/about/licensing
- https://www.trackingmore.com/pricing , https://www.trackingmore.com/lion-parcel-tracking-api , https://www.trackingmore.com/jt-cargo-tracking-api , https://www.trackingmore.com/terms_of_service.html
- https://www.ship24.com/pricing , https://www.ship24.com/couriers/lion-parcel-tracking , https://www.ship24.com/terms
- https://www.aftership.com/pricing/tracking , https://www.aftership.com/carriers/lion-parcel/api , https://www.aftership.com/carriers/jtcargo/api , https://www.aftership.com/legal/terms-of-service
- https://track24.ru/?page=api , https://track24.net/service/lionprcl/tracking/
- https://www.easyship.com/blog/easyships-upgraded-global-shipping-api-for-ecommerce
- https://docs.parcelpanel.com/shopify/plan-billing/pricing , https://www.parcelpanel.com/couriers/download

## 3. Open-source GitHub projects

These are self-hosted scrapers, wrappers, or demos. None calls the official Lion Parcel or J&T Cargo partner API.

| Repo | Language | License | Source of data | Notes |
|---|---|---|---|---|
| https://github.com/Leuthra/cek-resi | Node.js (Hono) | MIT | Scrapes courier sites (Axios + Cheerio) | Lists JNE, J&T, Lion Parcel. README says HTML structure dependent and for personal/dev use. |
| https://github.com/shafarizkyf/cek-resi | TypeScript (Next.js/Express) | MIT | BinderByte (primary), BiteShip (fallback) | J&T Express, J&T Cargo, Lion Parcel, 20+ others. Needs BinderByte key. |
| https://github.com/aviantotiyo/tracking-resi | PHP | Not shown | BinderByte API key | 22 couriers incl. J&T and Lion Parcel. |
| https://github.com/afzafri/JNT-Express-Tracking-API | PHP | Not verified | Unofficial J&T Express scraper | J&T Express only, not Cargo. |
| https://github.com/cakfan/ongkir-sdk | TypeScript | Not verified | Biteship, Komerce/RajaOngkir, Shipper | SDK; needs your own provider keys. |
| https://github.com/cekresi/cekresi | — | GPL-3.0 | README only (points to cekresipaket.com API) | Empty repo otherwise. |

Decision: scraping courier web pages is not an authorized method for a public commercial site. The open-source projects are useful as UI or normalization references only. The BinderByte-based ones are thin wrappers around a paid credit API.

## 4. Authorized methods and legal context

1. **Courier partner contract.** Lion Parcel (MOU/PKS + integration team) and J&T Cargo (Open Platform, enterprise certification) or J&T Express (agent cooperation agreement). Reliable, official, rate-limited, contractual. Cost and approval are not public. Suited to the final production stage.
2. **Licensed aggregator API.** Self-serve keys with free quota (api.co.id free `/courier/v1/*`; BinderByte credit). Commercial use is not explicitly granted for a public third-party tracking portal by either. Most global aggregators (17TRACK, AfterShip, Ship24, TrackingMore, Track24) forbid resale, service-bureau, or competing-portal use without written consent. A written confirmation or partner plan is needed before public launch.
3. **Scraping courier web pages** (with or without CAPTCHA handling) is not authorized. Do not do it. It breaks site terms and may raise UU ITE Article 30 issues.
4. **Cekresi widget** is a free embed of their site. Legal for a shop blog per their page, but it does not give us our own data or pages.

Indonesian law notes:
- **UU ITE** (UU 11/2008, amended by UU 1/2024), Article 30 and Article 46: prohibits intentional unauthorized access to electronic systems, including bypassing security systems. https://peraturan.go.id/id/uu-no-1-tahun-2024
- **PDP Law** (UU 27/2022 on Personal Data Protection): tracking data can contain names, phone numbers, addresses, and delivery history. Requires a lawful basis, purpose limitation, data minimization, security, and retention limits. https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022

Practical rule for our site: keep only the data we need (resi, status, event list). Do not store receiver phone numbers or full addresses longer than needed. Show a privacy notice.

## 5. Summary answer to the nine questions

1. **Lion Parcel official API:** exists (`/v3/stt/track`), Bearer token, partner MOU required, no public price, 500 RPM/IP on tracking.
2. **J&T Cargo official API:** exists as J&T Cargo Open Platform (`open.jtcargo.co.id`), gated by registration and enterprise certification, details not public.
3. **Free Indonesian tracking APIs:** api.co.id `/courier/v1/*` is the only clearly free, self-serve option. RajaOngkir free plan is 100 hits/day and does not list J&T Cargo. Others are paid or closed.
4. **api.co.id:** free tracking endpoint, needs a free key, supports Lion Parcel and J&T Cargo per its product page. Arbitrary-waybill support is not confirmed in docs and needs a live test.
5. **BinderByte free limits:** none published. Credit-based, with `checkQuota` to read remaining quota and balance. Example price 15 (IDR per request after quota).
6. **Cekresi.com:** public REST API is currently not available. Free widget exists (embed only), no own data.
7. **Open-source GitHub:** scrapers and BinderByte wrappers. No reusable official-API engine. Not suitable for a public commercial tracker.
8. **Authorized methods:** courier partner contract, licensed aggregator API with written confirmation, or official affiliate/WHITE-LABEL plans. No CAPTCHA or anti-bot bypass.
9. **Commercial permissions and limits:** see tables in sections 1–2. None of the free options clearly grants public third-party tracking-portal use today.

## 6. What could not be verified

- Lion Parcel API price and approval for an aggregator website without a sales contact.
- J&T Cargo Open Platform auth scheme, endpoint, limits, and price (behind login).
- Whether api.co.id tracking accepts arbitrary waybills not booked through api.co.id.
- api.co.id and BinderByte written permission for a public tracking portal.
- BinderByte official price list and any free allowance.
- Exact real tracking response for Lion Parcel and J&T Cargo (needs keys and valid resi; user input requested).
