# DEVELOPMENT_PLAN.md — Cek Resi Website

Status: Phase 1 complete (research + backend PoC). Phase 2 waits for user approval and live API test.

## 1. Goals and constraints

- Independent Indonesian parcel tracking site. Primary keywords: "Cek Resi Lion Parcel", "Cek Resi JNT Cargo", "Cek Resi Indonesia", "Cek Resi Semua Ekspedisi".
- Free and open-source stack. No paid API, subscription, or recurring cost.
- Real data only. Never show fake results.
- No CAPTCHA, login, or anti-bot bypass.
- Keywords are guidelines, not content promises: do not claim "semua ekspedisi" until more couriers are actually supported.

## 2. Recommended architecture

```
Browser (Next.js static/SSR pages, SEO pages per courier)
   |
   v
Tracking API (Node.js, /api/track?resi=&courier=)
   |-- input validation
   |-- rate limit per IP + bot protection (own limit, not a CAPTCHA bypass)
   |-- cache (memory -> Redis/DB later), 5-30 min TTL, failures not cached
   |-- provider router (order: apico -> binderbyte -> future official partner)
   |       |-- api.co.id adapter
   |       |-- BinderByte adapter
   |       `-- future: Lion Parcel official, J&T Cargo Open Platform
   |-- normalization to one JSON shape
   `-- safe error codes (NOT_FOUND, QUOTA_EXCEEDED, ...)
```

Why this shape:

- Provider keys stay on the server.
- A new provider is one adapter file plus an entry in the order list. No frontend change.
- The normalized shape (resi, courier, status, summary, detail, history, source, fetched_at) is independent of the provider.
- Caching cuts quota use and latency, and protects the free tier.

Normalized status values for the UI: map provider strings to a fixed set later (`delivered`, `shipping`, `processing`, `pending`, `returned`, `failed`, `unknown`). Keep the original provider status in `summary.status`.

## 3. Phase plan

### Phase 1 — Research and PoC (done)
- RESEARCH.md, FEASIBILITY.md, DEVELOPMENT_PLAN.md.
- Node PoC backend: `src/server.mjs`, `src/track.mjs`, two provider adapters, probe CLI, unit tests.
- Live test with real keys and valid resi: pending user input.

### Phase 2 — Live verification (after user gives key + resi)
1. Run `npm run probe -- --quota` to read api.co.id courier list and BinderByte quota.
2. Track one Lion Parcel and one J&T Cargo resi with api.co.id. Record raw JSON in a test notes file.
3. Repeat with BinderByte if a key is provided. Compare fields.
4. Test unknown resi, malformed resi, wrong key, and rate behavior. Record exact error messages.
5. Update FEASIBILITY.md with real results and ask for a go/no-go decision.

Gate: api.co.id must return correct real data for arbitrary resi, and terms must allow our use. If not, choose between courier partner agreements, a paid licensed provider, or a reduced scope.

### Phase 3 — Backend production hardening
- Postgres (or SQLite for a single server) for cache and optional check history. Store resi, courier, result JSON, timestamp only. No phone numbers or addresses.
- Server-side rate limiting per IP and a global per-minute cap under the upstream limit.
- Request coalescing so the same resi is fetched once under load.
- Structured logs without API keys.
- Health endpoint with provider status. Alert when error rate rises.
- Provider order and enable/disable via environment config.
- Docker or systemd deploy files (open-source hosting: any VPS, or a free-tier host that fits the license terms).

### Phase 4 — Frontend (not started; needs approval)
- Pages: home, `/cek-resi-lion-parcel`, `/cek-resi-jnt-cargo`, `/cek-resi`, `/resi/<provider>/<resi>` result page (noindex for private results or add nofollow, decide by policy), FAQ, privacy policy, terms.
- One search form with courier select (auto, Lion Parcel, J&T Cargo) and resi input.
- Result view: status badge, timeline, origin/destination if available, source note ("data dari api.co.id" / "BinderByte"), last updated time.
- Error views for every error code with clear Indonesian text.
- Mobile-first, fast, minimal JavaScript. Tailwind CSS or plain CSS.
- Structured data (WebSite, FAQPage) and clean meta titles per keyword. One primary keyword per page. Avoid duplicate content across pages.
- `robots.txt` and `sitemap.xml`.

### Phase 5 — More couriers ("Semua Ekspedisi")
- Add couriers only when a provider covers them and terms allow it. api.co.id lists 10 couriers; BinderByte lists 28.
- Add each as a new page and update the "semua ekspedisi" claim only as coverage grows.

### Phase 6 — Launch checks
- Written confirmation from provider(s) for public use, or partner agreement in place.
- Privacy notice under PDP Law (UU 27/2022). Terms of use. Disclaimer that data comes from third-party providers and may be delayed.
- Uptime check and a fallback message when a provider is down.

## 4. Open decisions for the user

1. Give `APICO_API_KEY` and valid test resi so Phase 2 can run.
2. Optional: `BINDERBYTE_API_KEY` for comparison.
3. If free public tracking is not permitted, are you open to contacting Lion Parcel / J&T Cargo partner teams, or a paid licensed aggregator?
4. Hosting target for Phase 3 (free-tier host vs. cheap VPS).
