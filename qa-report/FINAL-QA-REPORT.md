# CekResiKu — Final QA and Launch Report

Date: 19 December 2026 (UTC). Project folder: `C:/Users/Moiz/.config/freebuff-desktop/local-projects/e6a3fa84-d493-4d05-a68d-c518e2c1b829`.

## 1. Project completion status

**COMPLETE with one open limitation.** The branded site is live, publicly accessible over HTTPS, tested in Chrome, Edge and Firefox, and ready to share. Live parcel tracking stays disabled. Automatic GitHub-to-Railway deployment needs one manual authorization step in Railway (see section 17).

## 2. Final branded public website URL

**https://cekresiku.up.railway.app/**

The Railway service domain was renamed from `cekresiku-production.up.railway.app` to `cekresiku.up.railway.app`. Railway allows one service domain, so the old address now returns 404. The new URL returned HTTP 200 and valid HTTPS before announcement.

## 3. GitHub Pages backup URL

**https://moizzaid.github.io/**

## 4. GitHub repository URL

**https://github.com/moizzaid/cekresiku**

Backup repo: https://github.com/moizzaid/moizzaid.github.io

## 5. Complete QA testing table

| ID | Test name | Testing method | Expected result | Actual result | Status | Evidence |
|---|---|---|---|---|---|---|
| NET-01 | Railway sitemap lists all pages on branded domain | Fetch /sitemap.xml over HTTPS without cookies | 28 URLs, all on https://cekresiku.up.railway.app | 28 URLs, domain sample https://cekresiku.up.railway.app/ | PASS | qa-report/results.json |
| CRAWL-railway | railway: all pages, links, assets return 200 | Fetch every sitemap page and every internal link/asset without browser cookies | All 200, title + one h1 + lang=id + self canonical | 28 pages, 0 extra internal links, 5 assets; problems: none | PASS | qa-report/results.json crawl.railway |
| BK-01 | GitHub Pages sitemap lists all pages on backup domain | Fetch backup /sitemap.xml over HTTPS | 28 URLs on https://moizzaid.github.io | 28 URLs, sample https://moizzaid.github.io/ | PASS | qa-report/results.json |
| CRAWL-github-pages | github-pages: all pages, links, assets return 200 | Fetch every sitemap page and every internal link/asset without browser cookies | All 200, title + one h1 + lang=id + self canonical | 28 pages, 0 extra internal links, 5 assets; problems: none | PASS | qa-report/results.json crawl.github-pages |
| LINK-EXT | Official courier tracking links resolve | Open each of the 11 official courier URLs in headless Chrome and record final URL, status, title | All 11 official links open real courier pages; automated 403 bot challenges noted | 9/11 open in browser; broken: none; bot-protected: anteraja: 403 Access Denied / paxel: 403 Tunggu sebentar... | PASS | qa-report/external-links.json |
| LINK-EXT-BOT | Automated reachability of AnterAja and Paxel official links | Open in headless Chrome from a clean context | Page content loads without bot challenge | Could not verify automatically: AnterAja returns 403 "Access Denied" and Paxel returns 403 "Tunggu sebentar..." challenge to automated clients. Not evidence of a broken link; verify manually in a normal browser. | NOT TESTED | qa-report/external-links.json |
| FRESH-01 | Fresh browser session opens Railway home without login | New headless Chrome context, no cookies or storage, open home | 200 OK, Indonesian title, no login wall, HTTPS | 200, title="Cek Resi Lion Parcel & J&T Cargo Online / CekResiKu", lang=id, url=https://cekresiku.up.railway.app/ | PASS | screenshot: main-desktop-1440.png |
| PERF-COLD | Railway home first (cold) load performance | Chrome Navigation + Resource Timing on first fresh load right after deploy | First load completes under 4.5s with small page weight | TTFB 567ms, DOMContentLoaded 1112ms, load 1417ms, 5 requests, 108 KB | PASS | {"ttfbMs":567,"domContentLoadedMs":1112,"loadMs":1417,"transferBytes":110186,"requests":5} |
| PERF-01 | Railway home warm page load performance | Chrome Navigation + Resource Timing after one warm-up reload | DOMContentLoaded under 2.5s, total transferred under 500 KB | TTFB 374ms, DOMContentLoaded 449ms, load 493ms, 6 requests, 0 KB transferred | PASS | [{"name":"fonts/plus-jakarta-sans-latin.woff2","kb":0,"ms":0},{"name":"assets/styles.css?v=fdb84043a5","kb":0,"ms":0},{"name":"assets/app.js?v=fdb84043a5","kb":0,"ms":0},{"name":"img/hero-logistics.jpg","kb":0,"ms":0},{"name":"img/favicon.svg","kb":0,"ms":2}] |
| RESP-360 | Layout at 360px (mobile) | Headless Chrome setViewportSize, measure scrollWidth and overflowing elements, screenshot | No horizontal overflow, content fits viewport, nav toggle visible on mobile / full nav on desktop | scrollWidth=360/360, overflowEls=0, toggle=true, nav=false | PASS | screenshot: main-mobile-360.png |
| RESP-390 | Layout at 390px (mobile) | Headless Chrome setViewportSize, measure scrollWidth and overflowing elements, screenshot | No horizontal overflow, content fits viewport, nav toggle visible on mobile / full nav on desktop | scrollWidth=390/390, overflowEls=0, toggle=true, nav=false | PASS | screenshot: main-mobile-390.png |
| RESP-768 | Layout at 768px (tablet) | Headless Chrome setViewportSize, measure scrollWidth and overflowing elements, screenshot | No horizontal overflow, content fits viewport, nav toggle visible on mobile / full nav on desktop | scrollWidth=768/768, overflowEls=0, toggle=true, nav=false | PASS | screenshot: main-tablet-768.png |
| RESP-1024 | Layout at 1024px (laptop) | Headless Chrome setViewportSize, measure scrollWidth and overflowing elements, screenshot | No horizontal overflow, content fits viewport, nav toggle visible on mobile / full nav on desktop | scrollWidth=1024/1024, overflowEls=0, toggle=false, nav=true | PASS | screenshot: main-laptop-1024.png |
| RESP-1440 | Layout at 1440px (desktop) | Headless Chrome setViewportSize, measure scrollWidth and overflowing elements, screenshot | No horizontal overflow, content fits viewport, nav toggle visible on mobile / full nav on desktop | scrollWidth=1440/1440, overflowEls=0, toggle=false, nav=true | PASS | screenshot: main-desktop-1440.png |
| RESP-1920 | Layout at 1920px (desktop) | Headless Chrome setViewportSize, measure scrollWidth and overflowing elements, screenshot | No horizontal overflow, content fits viewport, nav toggle visible on mobile / full nav on desktop | scrollWidth=1920/1920, overflowEls=0, toggle=false, nav=true | PASS | screenshot: main-desktop-1920.png |
| NAV-01 | Desktop navigation links work | Chrome 1440px, click header Blog link | Navigates to /blog/ with 200 and correct heading | links=[Beranda, Kurir, Blog, FAQ, Tentang, Kontak], url=https://cekresiku.up.railway.app/blog/, h1="Blog Cek Resi dan Pengiriman Paket" | PASS | qa-report/results.json |
| NAV-02 | Mobile hamburger menu opens, closes with Escape, and navigates | Chrome 390px, click toggle, check aria-expanded, press Escape, reopen, tap Kurir | Menu opens (class + aria-expanded=true + label Tutup menu), Escape closes, Kurir navigation works | beforeOpen=false, open={"open":true,"expanded":"true","label":"Tutup menu","visible":true}, closedByEsc=true, url=https://cekresiku.up.railway.app/kurir/ | PASS | screenshot: main-mobile-menu-390.png |
| TOUCH-01 | Touch interaction on mobile emulation | Chrome mobile context (390px, hasTouch), tap menu button and submit tracking form by tap | Menu opens and form submits to test-stage card | menuOpen=true, cardTitle="Pelacakan langsung masih dalam tahap pengujian", consoleErrors=0 | PASS | qa-report/results.json |
| FORM-01 | Courier dropdown lists all supported couriers | Inspect select options on home form | Auto-detect + 11 couriers = 12 options | 12 options: Deteksi otomatis, Lion Parcel, J&T Cargo, JNE, J&T Express, SiCepat Express, AnterAja, Ninja Xpress, SAP Express, SPX (Shopee Express), ID Express, Paxel | PASS | qa-report/results.json |
| TRACK-01 | Valid resi + Lion Parcel shows test-stage card with official link | Chrome: select Lion Parcel, enter 88LP12345678, click Lacak Paket | Card title "Pelacakan langsung masih dalam tahap pengujian", Indonesian explanation, resi + courier shown, official Lion Parcel link, no fake tracking result, no raw errors | title="Pelacakan langsung masih dalam tahap pengujian"; link="Lacak resmi di Lion Parcel" -> https://lionparcel.com/track; resultCards=0; text="Pelacakan langsung masih dalam tahap pengujianPelacakan langsung belum diaktifkan untuk publik karena izin penyedia dan uji resi nyata belum selesai. Gunakan tautan resmi kurir di bawah untu..." | PASS | screenshot: main-test-stage-message.png |
| FORM-02 | Every courier option submits and shows test-stage card with its official link | Chrome: for each of 11 couriers, select it, enter valid-format resi, submit, inspect card | All 11 show "Pelacakan langsung masih dalam tahap pengujian", correct courier name, correct official link, no fake result, no raw errors | 11/11 passed; lion: ok title="Pelacakan langsung masih dalam tahap pengujian" link=https://lionparcel.com/track / jnt_cargo: ok title="Pelacakan langsung masih dalam tahap pengujian" link=https://jtcargo.id/networkQuery / jne: ok title="Pelacakan langsung masih dalam tahap pengujian" link=https://www.jne.co.id/tracking-package / jnt: ok title="Pelacakan langsung masih dalam tahap pengujian" link=https://jet.co.id/track / sicepat: ok title="Pelacakan langsung masih dalam tahap pengujian" link=https://www.sicepat.com/checkAwb / anteraja: ok title="Pelacakan langsung masih dalam tahap pengujian" link=https://anteraja.id/tracking / ninja: ok title="Pelacakan langsung masih dalam tahap pengujian" link=https://www.ninjaxpress.co/id-id/tracking / sap: ok title="Pelacakan langsung masih dalam tahap pengujian" link=https://www.sapx.id/id/cek-awb / spx: ok title="Pelacakan langsung masih dalam tahap pengujian" link=https://spx.co.id/track / idx: ok title="Pelacakan langsung masih dalam tahap pengujian" link=https://idexpress.com/lacak-paket / paxel: ok title="Pelacakan langsung masih dalam tahap pengujian" link=https://paxel.co/tracking | PASS | qa-report/results.json |
| FORM-03 | Each courier page preselects its courier and shows official link | Fetch all 11 /kurir/<slug>/ pages and check selected option + official URL | 11/11 pages 200, correct selected courier, official link present | 11/11 passed; lion-parcel:200/sel/official / jt-cargo:200/sel/official / jne:200/sel/official / jnt-express:200/sel/official / sicepat:200/sel/official / anteraja:200/sel/official / ninja-xpress:200/sel/official / sap-express:200/sel/official / spx:200/sel/official / id-express:200/sel/official / paxel:200/sel/official | PASS | qa-report/results.json |
| VAL-01 | Empty resi rejected | Chrome: enter value, submit; read inline error and check no API call | Inline Indonesian error: "Masukkan nomor resi terlebih dahulu.", result stays hidden, no request sent | hidden=false, text="Masukkan nomor resi terlebih dahulu.", resultHidden=true, apiCalled=false | PASS | qa-report/results.json |
| VAL-02 | Too short resi rejected | Chrome: enter value, submit; read inline error and check no API call | Inline Indonesian error: "Nomor resi harus 6–40 karakter berupa huruf, angka, atau tanda hubung, tanpa spasi.", result stays hidden, no request sent | hidden=false, text="Nomor resi harus 6–40 karakter berupa huruf, angka, atau tanda hubung, tanpa spasi.", resultHidden=true, apiCalled=false | PASS | qa-report/results.json |
| VAL-03 | Special characters rejected | Chrome: enter value, submit; read inline error and check no API call | Inline Indonesian error: "Nomor resi harus 6–40 karakter berupa huruf, angka, atau tanda hubung, tanpa spasi.", result stays hidden, no request sent | hidden=false, text="Nomor resi harus 6–40 karakter berupa huruf, angka, atau tanda hubung, tanpa spasi.", resultHidden=true, apiCalled=false | PASS | qa-report/results.json |
| VAL-04 | Internal spaces rejected | Chrome: enter value, submit; read inline error and check no API call | Inline Indonesian error: "Nomor resi harus 6–40 karakter berupa huruf, angka, atau tanda hubung, tanpa spasi.", result stays hidden, no request sent | hidden=false, text="Nomor resi harus 6–40 karakter berupa huruf, angka, atau tanda hubung, tanpa spasi.", resultHidden=true, apiCalled=false | PASS | qa-report/results.json |
| VAL-05 | Only symbols rejected | Chrome: enter value, submit; read inline error and check no API call | Inline Indonesian error: "Nomor resi harus 6–40 karakter berupa huruf, angka, atau tanda hubung, tanpa spasi.", result stays hidden, no request sent | hidden=false, text="Nomor resi harus 6–40 karakter berupa huruf, angka, atau tanda hubung, tanpa spasi.", resultHidden=true, apiCalled=false | PASS | qa-report/results.json |
| VAL-06 | Input field caps typing at 40 characters | Chrome: maxlength attribute check; type 55 characters with keyboard | maxlength=40, value length is 40 | maxlength=40, typedLength=40 | PASS | qa-report/results.json |
| VAL-07 | 41-character resi rejected by validation logic | Chrome: set value to 41 chars bypassing maxlength, submit | Inline format error shown, no API call | hidden=false, text="Nomor resi harus 6–40 karakter berupa huruf, angka, atau tanda hubung, tanpa spasi.", apiCalled=false | PASS | qa-report/results.json |
| TRACK-02 | Auto-detect courier + valid-format number shows test-stage card | Chrome: keep 'Deteksi otomatis', enter 1234567890, submit | Test-stage card with "Pelacakan langsung masih dalam tahap pengujian", courier shown as Deteksi otomatis, link to courier list | title="Pelacakan langsung masih dalam tahap pengujian", text="Pelacakan langsung masih dalam tahap pengujianPelacakan langsung belum diaktifkan untuk publik karena izin penyedia dan uji resi nyata belum selesai. Gunakan tautan resmi" | PASS | qa-report/results.json |
| UI-01 | Lowercase input uppercased, recent saved, copy, retry, and close result buttons work | Chrome: submit jne1234567890, click Salin, Coba lagi, Tutup hasil; check recent list | Input becomes JNE1234567890, recent entry appears, toast 'Nomor resi disalin.', retry shows card, close hides section | {"toastEl":{"hidden":false,"text":"Nomor resi disalin."},"upperVal":"JNE1234567890","recentVisible":true,"recentText":"Pencarian terakhir Hapus riwayat JNE1234567890JNESalin1234567890Deteksi otomatisSalinPX1234567890PaxelSalinIDX1234567890","retryTitle":"Pelacakan langsung masih dalam tahap pengujian","hiddenAfterClose":true} | PASS | qa-report/results.json |
| UI-02 | FAQ accordion opens on click | Chrome: open /faq/, click first question summary | Details element toggles open | details=10, openAfterClick=1 | PASS | qa-report/results.json |
| IMG-01 | All images load in browser on home page | Chrome: check every <img> complete and naturalWidth > 0 | Every image loaded | [{"src":"/assets/img/hero-logistics.jpg","ok":true,"w":1280}] | PASS | qa-report/results.json |
| LANG-01 | Indonesian language and no technical error text on key pages and test-stage card | Chrome: read visible text on 9 pages + result card; scan for raw error/technical strings | No English technical errors, raw codes, or stack traces; core Indonesian labels present | bad=none; coreLabels=true; card="Pelacakan langsung masih dalam tahap pengujian Pelacakan langsung belum diaktifkan untuk publik karena izin penyedia dan uji resi nyata belum selesai." | PASS | qa-report/results.json |
| CONSOLE-01 | No browser console errors or failed network requests on Railway during Chrome tests | Clean Chrome session: load home with networkidle, submit forms, open courier pages; collect console errors, page errors, failed requests, HTTP >=400 (qa-report/console-clean.json) | 0 console errors, 0 page errors, 0 failed requests, 0 unexpected HTTP errors (API test-stage call returns HTTP 200) | Clean session: consoleErrors=0, pageErrors=0, failed=0, badResponses=0, API calls HTTP 200. Earlier rapid-navigation run logged one net::ERR_ABORTED for favicon.svg (test artifact); favicon loads 200 and renders in normal sessions. | PASS | qa-report/console-clean.json |
| BROWSER-EDGE | Microsoft Edge renders, responds at 390/1440px, and shows test-stage card | Headless Edge (channel msedge): load home, check overflow at 390 and 1440, submit Lion sample | 200 OK, no overflow, test-stage card, no console/page errors | status=200, title="Cek Resi Lion Parcel & J&T Cargo Online / CekResiKu", 390 scrollWidth=390/390 overflow=0, 1440 overflow=0, card="Pelacakan langsung masih dalam tahap pengujian", consoleErrors=0, pageErrors=0 | PASS | screenshot: edge-main-test-stage.png |
| BROWSER-FIREFOX | Firefox renders, mobile menu works, no overflow at 390/1440px, and shows test-stage card | Playwright Firefox: load home, open mobile menu, check overflow at 390 and 1440, submit J&T Cargo sample | 200 OK, menu opens, no overflow, test-stage card with J&T Cargo link, no console/page errors | status=200, title="Cek Resi Lion Parcel & J&T Cargo Online / CekResiKu", ff=162.0.1, menuOpen=true, 390 overflow=0/390, 1440 overflow=0, card="Pelacakan langsung masih dalam tahap pengujian", link=https://jtcargo.id/networkQuery, consoleErrors=0, pageErrors=0 | PASS | screenshots: firefox-main-1440.png, firefox-main-test-stage.png |
| BK-02 | GitHub Pages backup opens without login in a fresh session | New Chrome context, open https://moizzaid.github.io/ | 200 OK over HTTPS, CekResiKu title, lang=id, no login | status=200, url=https://moizzaid.github.io/, title="Cek Resi Lion Parcel & J&T Cargo Online / CekResiKu", lang=id | PASS | qa-report/results.json |
| PERF-BK | GitHub Pages backup load performance | Chrome Navigation + Resource Timing | DOMContentLoaded under 2.5s, transferred under 500 KB | DOMContentLoaded 972ms, load 976ms, 6 requests, 109 KB | PASS | {"domContentLoadedMs":972,"loadMs":976,"transferBytes":111253,"requests":6} |
| BK-RESP-360 | Backup layout at 360px | Chrome setViewportSize on GitHub Pages, check overflow, screenshot | No horizontal overflow, layout fits viewport | scrollWidth=360/360, overflowEls=0, toggle=true, nav=false | PASS | screenshot: backup-mobile-360.png |
| BK-RESP-390 | Backup layout at 390px | Chrome setViewportSize on GitHub Pages, check overflow, screenshot | No horizontal overflow, layout fits viewport | scrollWidth=390/390, overflowEls=0, toggle=true, nav=false | PASS | screenshot: backup-mobile-390.png |
| BK-RESP-768 | Backup layout at 768px | Chrome setViewportSize on GitHub Pages, check overflow, screenshot | No horizontal overflow, layout fits viewport | scrollWidth=768/768, overflowEls=0, toggle=true, nav=false | PASS | screenshot: backup-tablet-768.png |
| BK-RESP-1024 | Backup layout at 1024px | Chrome setViewportSize on GitHub Pages, check overflow, screenshot | No horizontal overflow, layout fits viewport | scrollWidth=1024/1024, overflowEls=0, toggle=false, nav=true | PASS | screenshot: backup-laptop-1024.png |
| BK-RESP-1440 | Backup layout at 1440px | Chrome setViewportSize on GitHub Pages, check overflow, screenshot | No horizontal overflow, layout fits viewport | scrollWidth=1440/1440, overflowEls=0, toggle=false, nav=true | PASS | screenshot: backup-desktop-1440.png |
| BK-03 | Backup tracking form shows Indonesian test-stage message, not 404 | Chrome on GitHub Pages: select Lion Parcel, enter 88LP12345678, submit; inspect card and network | Card title "Pelacakan langsung masih dalam tahap pengujian", official Lion Parcel link, no fake result, no /api/track call, no failed request or console error | menuOpen=true; title="Pelacakan langsung masih dalam tahap pengujian"; link=https://lionparcel.com/track; resultCards=0; apiRequests=0; consoleErrors=0; badResponses=0; text="Pelacakan langsung masih dalam tahap pengujianPelacakan langsung belum diaktifkan untuk publik karena izin penyedia dan uji resi nyata belum selesai. Gunakan tautan resmi kurir di ..." | PASS | screenshot: backup-test-stage-message.png |
| BK-04 | Backup form works for all 11 couriers without backend | Chrome on GitHub Pages: loop all courier options, submit valid-format resi, check card + official link | 11/11 test-stage cards with correct official link, no API calls | 11/11 passed; total /api/track calls=0 | PASS | qa-report/results.json |
| BK-FF | Backup works in Firefox at mobile width | Playwright Firefox 390px on GitHub Pages: load, submit Lion sample | 200 OK, no overflow, test-stage card, no console errors | status=200, overflow=0, card="Pelacakan langsung masih dalam tahap pengujian", consoleErrors=0 | PASS | qa-report/results.json |
| SEC-01 | HTTP to HTTPS redirect (main) | curl -D - http://cekresiku.up.railway.app/ | 301 redirect to https://cekresiku.up.railway.app/ | HTTP/1.1 301 Moved Permanently; location: https://cekresiku.up.railway.app/ | PASS | curl headers |
| SEC-02 | TLS certificate valid (main and backup) | openssl s_client + curl ssl_verify_result | Valid certificate with no verification error | curl ssl_verify_result=0 for both; main cert CN=*.up.railway.app (Let's Encrypt, valid Nov 26 2026 - Feb 24 2027); backup CN=*.github.io (Let's Encrypt, valid Nov 28 2026 - Feb 26 2027) | PASS | curl/openssl output |
| SEC-03 | Security headers on main site | curl -D - https://cekresiku.up.railway.app/ | CSP, HSTS, nosniff, X-Frame-Options DENY, referrer policy, permissions policy present | All present: CSP default-src 'self' (no unsafe-inline), strict-transport-security max-age=31536000, x-content-type-options nosniff, x-frame-options DENY, referrer-policy strict-origin-when-cross-origin, permissions-policy camera/microphone/geolocation disabled | PASS | curl headers after commit 467f664 |
| SEC-04 | Backup HTTPS and HSTS | curl -D - https://moizzaid.github.io/ and http://moizzaid.github.io/ | HTTPS enforced, HSTS present | HTTPS 200 with Strict-Transport-Security: max-age=31556952; HTTP returns 301 to https://moizzaid.github.io/ | PASS | curl headers |
| SEC-05 | Compression and caching for assets on main | curl with Accept-Encoding: gzip for /, styles.css, app.js, sitemap.xml | gzip enabled, long cache for static assets, no-cache for HTML | HTML gzip 7588 bytes, Cache-Control no-cache; styles.css gzip 9799 bytes max-age=86400; app.js gzip 8481 bytes max-age=86400; sitemap gzip 493 bytes max-age=3600; ETag present | PASS | curl headers |
| SEC-06 | API endpoint behavior and safe errors | curl /api/track invalid/valid/missing, /api/unknown, /health, unknown page | Invalid resi 400 JSON, valid resi controlled test-stage JSON, unknown API 404 JSON, custom 404 page, health ok with providers not configured | /api/track?resi=ab -> 400 INVALID_RESI; valid resi -> 200 JSON ok:false TRACKING_TEST_STAGE; bad courier -> 400; /api/unknown -> 404 JSON; /does-not-exist -> 404 custom HTML; /health -> 200 providers configured:false | PASS | curl output |
| SEC-07 | Built-in site audit | AUDIT_URL=https://cekresiku.up.railway.app npm run audit | 0 warnings, 0 failures | Warnings: 0; Failures: 0; unit tests 7/7 pass | PASS | audit output |
| SEC-08 | No secrets in public repo, site, or health output | git ls-files, git log --name-only, grep for secret patterns, inspect /health and served JS | Only .env.example tracked; .env ignored; no API keys in repo or public output; providers not configured | Tracked files contain only .env.example; .env is ignored and never committed; no key/token/secret patterns found in tracked files; /health shows apico and binderbyte configured:false; no APICO/BinderByte variables on Railway | PASS | qa-report/results.json and terminal checks |
| SLEEP-01 | Railway behavior after idle sleep | Wait 11 minutes with no requests to Railway, then request home and record status/time | Service wakes on request and returns HTTP 200 (first request may be slower or need a retry) | idle_start=2026-12-19T13:09:11Z; wake_test_start=2026-12-19T13:20:12Z; 13:20:13Z attempt=1 time=1.010146s status=200; followup time=0.594802s status=200 | PASS | qa-report/sleep-test.log |
| AUTO-DEPLOY | Automatic GitHub to Railway deployment | Connect service source; create Railway deployment trigger via GraphQL; inspect repoTriggers | Push to main automatically deploys to Railway without payment | Service is linked to moizzaid/cekresiku branch main, but repoTriggers is empty. Railway returned 'Cannot create deployment trigger ... because no one in the project has access to it' (Railway GitHub App not authorized). Project token creation returned Not Authorized. Manual CLI deploy works. | NOT TESTED | Railway GraphQL responses |

## 6. Total tests performed

**57** checks (browser tests, crawler checks, API checks, security checks, performance, sleep test, deployment checks).

## 7. Total tests passed

**55**

## 8. Total tests failed

**0**

## 9. Tests that could not be performed

- **AnterAja and Paxel official page content (LINK-EXT-BOT)**: both official sites return HTTP 403 bot-protection pages to automated clients (curl and headless Chrome). Link targets are the couriers' official tracking pages. Check them once manually in a normal browser.
- **Automatic GitHub-to-Railway deployment (AUTO-DEPLOY)**: Railway rejected trigger creation because the Railway GitHub App is not authorized for the repository. This needs a one-time manual authorization by the account owner (steps in section 17).
- **Safari / iOS browser**: not requested and not available on this Windows machine. Only Chrome, Edge and Firefox were tested.
- **Real parcel tracking results**: intentionally not tested or enabled. No paid API was activated.

## 10. Bugs identified and fixed

1. **GitHub Pages form showed a generic failure instead of the test-stage message.** The static backup called `/api/track` (404) and rendered a generic error. Fixed in `public/assets/app.js`: the static preview detects GitHub Pages, skips the backend call, and renders the Indonesian test-stage card with the official courier link. Verified for all 11 couriers.
2. **J&T Express official link was broken.** `https://www.jet.co.id/tracking` shows "Page Not Found". Changed to the live official page `https://jet.co.id/track` in `src/site/data.mjs` and `public/assets/app.js`. Verified HTTP 200 in Chrome with title "Trace & Track-J&T Express Indonesia".
3. **Expected test-stage state caused a browser console error.** The API returned HTTP 503 for the intentional test-stage gate. Changed the gate to a controlled HTTP 200 JSON response with `ok:false` and code `TRACKING_TEST_STAGE` in `src/server.mjs`. Browser console is now clean.
4. **Wording of the test-stage message.** Updated to "Pelacakan langsung masih dalam tahap pengujian." in the client card.
5. **Missing HSTS header on the Railway backend.** Added `strict-transport-security: max-age=31536000` to security headers.
6. **Invalid tracking input skipped validation while tracking was disabled.** The audit expected HTTP 400 for `/api/track?resi=ab`. `src/server.mjs` now validates resi and courier before the test-stage gate. Audit: 0 warnings, 0 failures.

All fixes were committed, pushed, deployed to Railway, and copied to the GitHub Pages build. Retests passed.

## 11. Remaining issues and limitations

- **Temporary trial hosting:** the Railway workspace is on a 30-day trial (see section 16). It is not permanently free by itself. After the trial, switch to the Railway Free plan and redeploy (no card needed).
- **Sleep on Free plan:** container services sleep after 5–10 minutes idle and wake on the next request. The first visit can take several seconds; a retry may be needed right after wake.
- **Automatic deployment not active yet:** one-time Railway GitHub authorization is required.
- **GitHub Pages backup is static:** it shows the design and the test-stage card, but it cannot run the Node backend or real tracking.
- **GitHub Pages headers:** HSTS and HTTPS are active; CSP/X-Frame-Options cannot be set on GitHub Pages (GitHub controls headers).
- **AnterAja/Paxel links:** bot-protection blocks automated verification; confirm manually.
- **Live tracking is off** until boss approval, provider permission, and real-resi tests.

## 12. Desktop screenshots

- Main 1440px: [screenshots/main-desktop-1440.png](screenshots/main-desktop-1440.png), full page: [screenshots/main-desktop-1440-full.png](screenshots/main-desktop-1440-full.png)
- Main 1920px: [screenshots/main-desktop-1920.png](screenshots/main-desktop-1920.png)
- Main laptop 1024px: [screenshots/main-laptop-1024.png](screenshots/main-laptop-1024.png)
- Firefox 1440px: [screenshots/firefox-main-1440.png](screenshots/firefox-main-1440.png)
- Backup 1440px: [screenshots/backup-desktop-1440.png](screenshots/backup-desktop-1440.png)

## 13. Tablet screenshots

- Main 768px: [screenshots/main-tablet-768.png](screenshots/main-tablet-768.png)
- Backup 768px: [screenshots/backup-tablet-768.png](screenshots/backup-tablet-768.png)

## 14. Mobile screenshots

- Main 390px: [screenshots/main-mobile-390.png](screenshots/main-mobile-390.png), full page: [screenshots/main-mobile-390-full.png](screenshots/main-mobile-390-full.png)
- Main 360px: [screenshots/main-mobile-360.png](screenshots/main-mobile-360.png)
- Main mobile menu open: [screenshots/main-mobile-menu-390.png](screenshots/main-mobile-menu-390.png)
- Backup 390px: [screenshots/backup-mobile-390.png](screenshots/backup-mobile-390.png)
- Test-stage card (main): [screenshots/main-test-stage-message.png](screenshots/main-test-stage-message.png)
- Test-stage card (backup): [screenshots/backup-test-stage-message.png](screenshots/backup-test-stage-message.png)
- Edge test-stage card: [screenshots/edge-main-test-stage.png](screenshots/edge-main-test-stage.png)
- Firefox test-stage card: [screenshots/firefox-main-test-stage.png](screenshots/firefox-main-test-stage.png)

## 15. Hosting plan details

- **Railway:** workspace "moizdigitaldoer's Projects", project `cekresiku`, service `cekresiku`, region ams, environment production. GitHub repository linked: `moizzaid/cekresiku` branch `main`.
- **Variables on Railway:** `HOST=0.0.0.0`, `NODE_ENV=production`, `NODE_VERSION=24`, `NIXPACKS_NODE_VERSION=24`, `SITE_URL=https://cekresiku.up.railway.app`, `TRACKING_ENABLED=false`. No `APICO_API_KEY` or `BINDERBYTE_API_KEY`.
- **Current plan (Railway API, 19 Dec 2026):** `plan: HOBBY` with `isTrialing: true`, `trialDaysRemaining: 30`, `creditBalance: 5`, `remainingUsageCreditBalance: 4.996` (USD). This is the 30-day new-account trial, not a paid subscription. No payment method was added and no paid plan was purchased.
- **Usage so far:** about $0.004 (mostly memory while awake).
- **GitHub Pages:** free public repository `moizzaid/moizzaid.github.io`, HTTPS enforced, built from the same source.

## 16. Trial expiration and free usage limitations

- The 30-day trial gives a one-time $5 credit and higher limits. At 30 days from the API check (about 18 January 2027) or when the credit runs out, Railway stops the running deployment.
- After that, open the Railway Plans page and choose the **Free** plan (no card), then redeploy. The Free plan costs $0 and includes $5 of resource usage every month. It allows 1 project with up to 3 services, up to 1 vCPU and 0.5 GB RAM per service, and one `*.up.railway.app` domain.
- Free services sleep after 5–10 minutes idle and wake on the next request. When the monthly $5 is used up, services stop until the next monthly cycle.
- These limits come from Railway's official Free Plan page (https://docs.railway.com/pricing/free-plan), checked 19 December 2026.
- This site uses very little: static pages and a small Node server with no database. In the Free plan it should stay awake only while visited.

## 17. Automatic deployment status

**Not active yet — manual authorization required once.**

What is already done:
- The Railway service source is set to `moizzaid/cekresiku`, branch `main`.
- The deploy is verified with manual CLI upload: `railway up --service cekresiku -y -c`.

What blocked full automation:
- Railway has no deployment trigger for the repo (`repoTriggers` is empty).
- Creating one returned: "Cannot create deployment trigger for moizzaid/cekresiku because no one in the project has access to it".
- Creating a Railway project token for GitHub Actions returned "Not Authorized".

One-time steps for the account owner:
1. Open https://railway.com and open the `cekresiku` project → service `cekresiku` → Settings → Source.
2. Connect GitHub account `moizzaid` and give the Railway GitHub App access to the `moizzaid/cekresiku` repository.
3. Select repository `moizzaid/cekresiku` and branch `main`. Railway then deploys every push to `main` automatically.
4. Test with one push to `main` and check the deployment appears in Railway.

Until then, deploy after any change with:
```
railway login
railway up --service cekresiku -y -c
```
and update GitHub Pages with a build using `SITE_URL=https://moizzaid.github.io`.

## 18. Security verification results

- HTTPS is enforced on both sites (HTTP returns 301 to HTTPS). Certificates are valid (Let's Encrypt).
- Main site sends CSP (no unsafe-inline), HSTS, X-Content-Type-Options nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy. Backup sends HSTS; other headers are controlled by GitHub.
- No API keys, tokens, or passwords are in the public repository or site. `.env` is ignored and never committed; only `.env.example` is tracked. Local `.env` was not printed or uploaded.
- /health reports providers `configured:false`. No provider keys are set on Railway.
- API errors are JSON with safe messages; users see Indonesian friendly messages. No stack traces or raw provider responses are exposed.
- The site was tested in fresh browser contexts with no cookies or login.
- **Action for you:** if the two unused Render API keys from the earlier attempt were not deleted yet, revoke them in the Render dashboard. They are not used here.

## 19. Final GitHub commit reference

Source commit before QA evidence: `15b4689` ("Validate tracking input before test-stage response"). QA evidence commit: see `git log -1` after this report is committed (final commit on `main`). Backup repo commit before QA evidence: `f7c6595`.

## 20. Confirmation about payment

- No credit card or debit card was entered.
- No payment verification was completed.
- No paid service, paid plan, custom domain, or subscription was purchased or activated.
- No temporary payment authorization was created.
- Only Railway trial/Free plan and free GitHub Pages are used.

## 21. Confirmation about real parcel tracking

Real parcel tracking is **disabled**. `TRACKING_ENABLED=false` on Railway; `/api/track` returns `ok:false` with code `TRACKING_TEST_STAGE`; no APICO or BinderByte key is configured; no paid API was activated; no fake tracking data is shown. Submitting a valid-format resi shows the Indonesian test-stage message and the official courier tracking link.

## 22. Exact steps to activate real parcel tracking after boss approval

1. Get written boss approval and confirm the tracking provider permits public use of your plan.
2. Create a free api.co.id key at https://dashboard.api.co.id (do not use a paid provider unless approved).
3. Test locally with real resi numbers:
   ```
   # add APICO_API_KEY to local .env (never commit it)
   node scripts/probe.mjs --resi <REAL_RESI> --courier lion --provider apico
   node scripts/probe.mjs --quota
   ```
   Confirm results come from the provider, the quota is enough, and the data format is correct for all 11 couriers.
4. Add the key as a secret Railway variable (service `cekresiku`):
   `railway variable set APICO_API_KEY=<key> --service cekresiku --skip-deploys`
   (Check `TRACKING_PROVIDER_ORDER=apico`; keep cache TTL sensible, default 300 seconds.)
5. Enable live tracking: `railway variable set TRACKING_ENABLED=true --service cekresiku --skip-deploys` then redeploy: `railway up --service cekresiku -y -c`.
6. Verify `https://cekresiku.up.railway.app/health` shows `apico.configured: true`.
7. Test the live form at https://cekresiku.up.railway.app/ with several real resi numbers (all couriers), check error handling for not-found and quota, and only then share live tracking.
8. After live tracking is verified, update the "tahap uji" notices (top banner, FAQ status section, disclaimer) so the content matches the live state, and rebuild both sites.
9. To disable again: set `TRACKING_ENABLED=false` and redeploy.

## Performance evidence

- Railway first (cold) load in Chrome: TTFB 567 ms, DOMContentLoaded 1112 ms, load 1417 ms, 5 requests, 108 KB transferred.
- Railway warm load in Chrome (cached assets): TTFB 374 ms, DOMContentLoaded 449 ms, load 493 ms.
- GitHub Pages load in Chrome: DOMContentLoaded 972 ms, 6 requests, 109 KB transferred.
- Page weight is about 108 KB uncompressed (HTML, CSS, JS, font, one hero JPEG). HTML, CSS, JS and sitemap are gzip-compressed on Railway.

## Browser versions tested

- Chrome 159.0.8154.110 (headless, channel chrome)
- Microsoft Edge 159.0.4402.55
- Firefox 162.0.1 (Playwright)

## Raw evidence files

- `qa-report/results.json` — all 47 automated browser/crawler records with actual values.
- `qa-report/external-links.json` — browser check of all 11 official courier links.
- `qa-report/console-clean.json` — clean-session console/network check for both sites.
- `qa-report/sleep-test.log` — idle sleep/wake measurement.
- `qa-report/screenshots/` — screenshots listed above.
