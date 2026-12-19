import { chromium, firefox } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const MAIN = "https://cekresiku.up.railway.app";
const BACKUP = "https://moizzaid.github.io";
const OUT = "C:/Users/Moiz/.config/freebuff-desktop/local-projects/e6a3fa84-d493-4d05-a68d-c518e2c1b829/qa-report";
const SHOTS = path.join(OUT, "screenshots");
await fs.mkdir(SHOTS, { recursive: true });

const results = [];
const extra = { consoleLog: {}, links: {}, perf: {}, versions: {}, crawl: {} };

function record(id, name, method, expected, actual, ok, evidence, evidencePath) {
  results.push({
    id,
    name,
    method,
    expected,
    actual,
    status: ok === null ? "NOT TESTED" : ok ? "PASS" : "FAIL",
    evidence,
    evidencePath: evidencePath || "",
  });
  console.log(`${ok === null ? "SKIP" : ok ? "PASS" : "FAIL"} ${id} ${name} :: ${String(actual).slice(0, 140)}`);
  fs.writeFile(path.join(OUT, "results.json"), JSON.stringify({ results, extra }, null, 2)).catch(() => {});
}

const COURIERS = [
  { code: "lion", name: "Lion Parcel", slug: "lion-parcel", sample: "88LP12345678", url: "https://lionparcel.com/track", label: "Lacak resmi di Lion Parcel" },
  { code: "jnt_cargo", name: "J&T Cargo", slug: "jt-cargo", sample: "200123456789", url: "https://jtcargo.id/networkQuery", label: "Lacak resmi di J&T Cargo" },
  { code: "jne", name: "JNE", slug: "jne", sample: "JNE1234567890", url: "https://www.jne.co.id/tracking-package", label: "Lacak resmi di JNE" },
  { code: "jnt", name: "J&T Express", slug: "jnt-express", sample: "JT1234567890", url: "https://jet.co.id/track", label: "Lacak resmi di J&T Express" },
  { code: "sicepat", name: "SiCepat Express", slug: "sicepat", sample: "SC1234567890", url: "https://www.sicepat.com/checkAwb", label: "Lacak resmi di SiCepat" },
  { code: "anteraja", name: "AnterAja", slug: "anteraja", sample: "AA1234567890", url: "https://anteraja.id/tracking", label: "Lacak resmi di AnterAja" },
  { code: "ninja", name: "Ninja Xpress", slug: "ninja-xpress", sample: "NX1234567890", url: "https://www.ninjaxpress.co/id-id/tracking", label: "Lacak resmi di Ninja Xpress" },
  { code: "sap", name: "SAP Express", slug: "sap-express", sample: "SAP1234567890", url: "https://www.sapx.id/id/cek-awb", label: "Lacak resmi di SAP Express" },
  { code: "spx", name: "SPX (Shopee Express)", slug: "spx", sample: "SPX1234567890", url: "https://spx.co.id/track", label: "Lacak resmi di SPX" },
  { code: "idx", name: "ID Express", slug: "id-express", sample: "IDX1234567890", url: "https://idexpress.com/lacak-paket", label: "Lacak resmi di ID Express" },
  { code: "paxel", name: "Paxel", slug: "paxel", sample: "PX1234567890", url: "https://paxel.co/tracking", label: "Lacak resmi di Paxel" },
];
const TEST_TITLE = "Pelacakan langsung masih dalam tahap pengujian";
const FORBIDDEN_ERROR_TEXT = ["TRACKING_TEST_STAGE", "503", "Service Unavailable", "Internal Server Error", "Failed to fetch", "404", "Not Found", "stack", "Error:"];

function attach(page) {
  const log = { consoleErrors: [], pageErrors: [], failed: [], badResponses: [], apiRequests: [] };
  page.on("console", (m) => {
    if (m.type() === "error") log.consoleErrors.push(m.text());
  });
  page.on("pageerror", (e) => log.pageErrors.push(String(e)));
  page.on("requestfailed", (r) => log.failed.push(`${r.method()} ${r.url()} ${r.failure()?.errorText || ""}`));
  page.on("response", (r) => {
    if (r.status() >= 400) log.badResponses.push(`${r.status()} ${r.url()}`);
    if (r.url().includes("/api/")) log.apiRequests.push(`${r.status()} ${r.url()}`);
  });
  return log;
}

async function fetchWithRetry(url, opts = {}, tries = 3) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { redirect: "follow", ...opts });
      if (res.status < 500 && res.status !== 429) return res;
      last = res;
    } catch (e) {
      last = e;
    }
    await new Promise((r) => setTimeout(r, 700));
  }
  return last;
}

async function overflowInfo(page) {
  return page.evaluate(() => {
    const vw = window.innerWidth;
    const bad = [];
    for (const el of document.querySelectorAll("body *")) {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || cs.position === "fixed") continue;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      if (r.right > vw + 1 || r.left < -1) {
        bad.push(`${el.tagName.toLowerCase()}.${String(el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className).split(" ").join(".")}:[${Math.round(r.left)},${Math.round(r.right)}]`);
      }
    }
    const toggle = document.querySelector("[data-nav-toggle]");
    const nav = document.querySelector("#site-nav");
    return {
      vw,
      scrollWidth: document.documentElement.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      overflow: bad.slice(0, 6),
      overflowCount: bad.length,
      toggleVisible: !!(toggle && toggle.offsetParent !== null),
      navVisible: !!(nav && nav.offsetParent !== null),
    };
  });
}

async function submitTrack(page, { courier = "", resi, expectError = true }) {
  await page.locator("[data-track-form]").first().scrollIntoViewIfNeeded();
  if (courier !== null) await page.locator("[data-track-form] select[name='courier']").first().selectOption(courier);
  await page.locator("[data-track-form] input[name='resi']").first().fill(resi);
  await page.locator("[data-track-form] .btn-track").first().click();
  if (expectError) {
    await page.waitForSelector("[data-result-output] .error-card", { timeout: 20000 });
  }
}

async function run() {
  // Sitemap and crawler (protocol level, fresh no cookies)
  const smRes = await fetchWithRetry(`${MAIN}/sitemap.xml`);
  const smText = await smRes.text();
  const mainPages = [...smText.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  record("NET-01", "Railway sitemap lists all pages on branded domain", "Fetch /sitemap.xml over HTTPS without cookies", "28 URLs, all on https://cekresiku.up.railway.app", `${mainPages.length} URLs, domain sample ${mainPages[0]}`, mainPages.length === 28 && mainPages.every((u) => u.startsWith(MAIN)), "qa-report/results.json", "");

  async function crawl(base, pages, label) {
    const internal = new Set();
    const assets = new Set();
    const problems = [];
    let titles = 0;
    let h1ok = 0;
    let l4 = 0;
    let canonicalOk = 0;
    for (const url of pages) {
      const res = await fetchWithRetry(url, { headers: { "user-agent": "Mozilla/5.0 QA" } });
      if (!res || res.status !== 200) {
        problems.push(`${url} -> ${res ? res.status : "network"}`);
        continue;
      }
      const html = await res.text();
      const title = html.match(/<title>([^<]+)<\/title>/);
      if (title) titles++;
      const h1s = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)];
      if (h1s.length === 1) h1ok++; else problems.push(`${url} h1 count ${h1s.length}`);
      if (/<html lang="id">/.test(html)) l4++;
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
      if (canonical && canonical[1] === url) canonicalOk++; else problems.push(`${url} canonical ${canonical && canonical[1]}`);
      for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
        const v = m[1];
        if (v.startsWith("#") || v.startsWith("mailto:") || v.startsWith("tel:") || v.startsWith("data:")) continue;
        if (v.startsWith("http")) {
          if (v.startsWith(base)) internal.add(v.split("#")[0]);
          continue;
        }
        if (v.startsWith("/")) {
          if (/\.(css|js|svg|jpg|jpeg|png|webp|woff2|ico)(\?|$)/.test(v)) assets.add(v.split("?")[0]);
          else if (v.includes("#")) continue;
          else internal.add(base + v);
        }
      }
    }
    const internalStatus = {};
    for (const u of internal) {
      if (pages.includes(u)) continue;
      const res = await fetchWithRetry(u);
      internalStatus[u] = res ? res.status : 0;
      if (!res || res.status !== 200) problems.push(`internal link ${u} -> ${internalStatus[u]}`);
    }
    const assetStatus = {};
    for (const a of assets) {
      const res = await fetchWithRetry(base + a);
      assetStatus[a] = res ? res.status : 0;
      if (!res || res.status !== 200) problems.push(`asset ${a} -> ${assetStatus[a]}`);
    }
    extra.crawl[label] = { pages: pages.length, titles, h1ok, langId: l4, canonicalOk, internalChecked: Object.keys(internalStatus).length, assetsChecked: Object.keys(assetStatus).length, problems };
    record(`CRAWL-${label}`, `${label}: all pages, links, assets return 200`, "Fetch every sitemap page and every internal link/asset without browser cookies", "All 200, title + one h1 + lang=id + self canonical", `${pages.length} pages, ${Object.keys(internalStatus).length} extra internal links, ${Object.keys(assetStatus).length} assets; problems: ${problems.length ? problems.join("; ") : "none"}`, problems.length === 0 && titles === pages.length && h1ok === pages.length && canonicalOk === pages.length, `qa-report/results.json crawl.${label}`, "");
    return { internalStatus, assetStatus };
  }

  await crawl(MAIN, mainPages, "railway");

  // Backup sitemap is on the backup domain
  const bsmRes = await fetchWithRetry(`${BACKUP}/sitemap.xml`);
  const bsmText = await bsmRes.text();
  const backupPages = [...bsmText.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  record("BK-01", "GitHub Pages sitemap lists all pages on backup domain", "Fetch backup /sitemap.xml over HTTPS", "28 URLs on https://moizzaid.github.io", `${backupPages.length} URLs, sample ${backupPages[0]}`, backupPages.length === 28 && backupPages.every((u) => u.startsWith(BACKUP)), "qa-report/results.json");
  await crawl(BACKUP, backupPages, "github-pages");

  // External official courier links: verify in a real browser
  const extBrowser = await chromium.launch({ channel: "chrome", headless: true });
  const extCtx = await extBrowser.newContext({ locale: "id-ID" });
  const external = {};
  for (const c of COURIERS) {
    const p = await extCtx.newPage();
    try {
      const r = await p.goto(c.url, { waitUntil: "domcontentloaded", timeout: 30000 });
      await p.waitForTimeout(1200);
      external[c.code] = { url: c.url, status: r ? r.status() : 0, final: p.url(), title: (await p.title()).slice(0, 70) };
    } catch (e) {
      external[c.code] = { url: c.url, status: 0, error: String(e).slice(0, 90) };
    }
    await p.close();
  }
  await extCtx.close();
  await extBrowser.close();
  extra.links.external = external;
  await fs.writeFile(path.join(OUT, "external-links.json"), JSON.stringify(external, null, 2));
  const extOk = Object.values(external).filter((v) => v.status >= 200 && v.status < 400).length;
  const extBlocked = Object.entries(external).filter(([, v]) => v.status === 403 || v.status === 429);
  const extBroken = Object.entries(external).filter(([, v]) => !(v.status >= 200 && v.status < 400) && v.status !== 403 && v.status !== 429);
  record("LINK-EXT", "Official courier tracking links resolve", "Open each of the 11 official courier URLs in headless Chrome and record final URL, status, title", "All 11 official links open real courier pages; automated 403 bot challenges noted", `${extOk}/11 open in browser; broken: ${extBroken.map(([k, v]) => `${k}: ${v.status}`).join(" | ") || "none"}; bot-protected: ${extBlocked.map(([k, v]) => `${k}: ${v.status} ${v.title}`).join(" | ") || "none"}`, extBroken.length === 0 && extOk + extBlocked.length === 11, "qa-report/external-links.json");
  record("LINK-EXT-BOT", "Automated reachability of AnterAja and Paxel official links", "Open in headless Chrome from a clean context", "Page content loads without bot challenge", `Could not verify automatically: AnterAja returns 403 \"Access Denied\" and Paxel returns 403 \"Tunggu sebentar...\" challenge to automated clients. Not evidence of a broken link; verify manually in a normal browser.`, null, "qa-report/external-links.json");

  // ============ Chrome full suite ============
  const chrome = await chromium.launch({ channel: "chrome", headless: true });
  extra.versions.chrome = chrome.version();
  {
    const ctx = await chrome.newContext({ viewport: { width: 1440, height: 900 }, locale: "id-ID" });
    const page = await ctx.newPage();
    const log = attach(page);
    const res = await page.goto(MAIN + "/", { waitUntil: "load", timeout: 45000 });
    record("FRESH-01", "Fresh browser session opens Railway home without login", "New headless Chrome context, no cookies or storage, open home", "200 OK, Indonesian title, no login wall, HTTPS", `${res.status()}, title="${await page.title()}", lang=${await page.evaluate(() => document.documentElement.lang)}, url=${page.url()}`, res.status() === 200 && page.url().startsWith("https://") && (await page.title()).includes("CekResiKu") && (await page.evaluate(() => document.documentElement.lang)) === "id", "screenshot: main-desktop-1440.png");

    // Performance (main): first load = cold/just-deployed; then reload for warm measurement
    const cold = await page.evaluate(() => {
      const n = performance.getEntriesByType("navigation")[0];
      const rs = performance.getEntriesByType("resource");
      return { ttfbMs: Math.round(n.responseStart), domContentLoadedMs: Math.round(n.domContentLoadedEventEnd), loadMs: Math.round(n.loadEventEnd), transferBytes: n.transferSize + rs.reduce((a, r) => a + (r.transferSize || 0), 0), requests: rs.length + 1 };
    });
    extra.perf.railwayCold = cold;
    record("PERF-COLD", "Railway home first (cold) load performance", "Chrome Navigation + Resource Timing on first fresh load right after deploy", "First load completes under 4.5s with small page weight", `TTFB ${cold.ttfbMs}ms, DOMContentLoaded ${cold.domContentLoadedMs}ms, load ${cold.loadMs}ms, ${cold.requests} requests, ${Math.round(cold.transferBytes / 1024)} KB`, cold.loadMs < 4500 && cold.transferBytes < 500 * 1024, JSON.stringify(cold));
    await page.reload({ waitUntil: "load" });
    const perf = await page.evaluate(() => {
      const n = performance.getEntriesByType("navigation")[0];
      const rs = performance.getEntriesByType("resource");
      return {
        ttfbMs: Math.round(n.responseStart),
        domContentLoadedMs: Math.round(n.domContentLoadedEventEnd),
        loadMs: Math.round(n.loadEventEnd),
        transferBytes: n.transferSize + rs.reduce((a, r) => a + (r.transferSize || 0), 0),
        encodedBytes: n.encodedBodySize + rs.reduce((a, r) => a + (r.encodedBodySize || 0), 0),
        requests: rs.length + 1,
        resources: rs.map((r) => ({ name: r.name.split("/").slice(-2).join("/"), kb: Math.round((r.transferSize || 0) / 1024), ms: Math.round(r.duration) })),
      };
    });
    extra.perf.railway = perf;
    record("PERF-01", "Railway home warm page load performance", "Chrome Navigation + Resource Timing after one warm-up reload", "DOMContentLoaded under 2.5s, total transferred under 500 KB", `TTFB ${perf.ttfbMs}ms, DOMContentLoaded ${perf.domContentLoadedMs}ms, load ${perf.loadMs}ms, ${perf.requests} requests, ${Math.round(perf.transferBytes / 1024)} KB transferred`, perf.domContentLoadedMs < 2500 && perf.transferBytes < 500 * 1024, JSON.stringify(perf.resources));

    // Widths + screenshots
    const widths = [
      [360, "main-mobile-360", "mobile"],
      [390, "main-mobile-390", "mobile"],
      [768, "main-tablet-768", "tablet"],
      [1024, "main-laptop-1024", "laptop"],
      [1440, "main-desktop-1440", "desktop"],
      [1920, "main-desktop-1920", "desktop"],
    ];
    await page.goto(MAIN + "/", { waitUntil: "load" });
    for (const [w, name, kind] of widths) {
      await page.setViewportSize({ width: w, height: w <= 390 ? 844 : w <= 768 ? 1024 : 900 });
      await page.waitForTimeout(250);
      const info = await overflowInfo(page);
      await page.screenshot({ path: path.join(SHOTS, `${name}.png`) });
      record(`RESP-${w}`, `Layout at ${w}px (${kind})`, "Headless Chrome setViewportSize, measure scrollWidth and overflowing elements, screenshot", "No horizontal overflow, content fits viewport, nav toggle visible on mobile / full nav on desktop", `scrollWidth=${info.scrollWidth}/${info.vw}, overflowEls=${info.overflowCount}, toggle=${info.toggleVisible}, nav=${info.navVisible}`, info.scrollWidth <= info.vw && info.overflowCount === 0 && (w <= 768 ? info.toggleVisible : info.navVisible), `screenshot: ${name}.png`);
      if (w === 390 || w === 1440) {
        await page.screenshot({ path: path.join(SHOTS, `${name}-full.png`), fullPage: true });
      }
    }

    // Desktop nav
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(MAIN + "/", { waitUntil: "load" });
    const navLinks = await page.locator("#site-nav .nav-link").allTextContents();
    await page.locator("#site-nav .nav-link", { hasText: "Blog" }).click();
    await page.waitForURL(`${MAIN}/blog/`);
    record("NAV-01", "Desktop navigation links work", "Chrome 1440px, click header Blog link", "Navigates to /blog/ with 200 and correct heading", `links=[${navLinks.join(", ")}], url=${page.url()}, h1="${await page.locator("h1").first().textContent()}"`, page.url() === `${MAIN}/blog/` && navLinks.length === 6, "qa-report/results.json");

    // Mobile nav + touch
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(MAIN + "/", { waitUntil: "load" });
    const beforeOpen = await page.locator("#site-nav").evaluate((n) => n.classList.contains("is-open"));
    await page.locator("[data-nav-toggle]").click();
    await page.waitForTimeout(300);
    const openState = await page.evaluate(() => ({
      open: document.querySelector("#site-nav").classList.contains("is-open"),
      expanded: document.querySelector("[data-nav-toggle]").getAttribute("aria-expanded"),
      label: document.querySelector("[data-nav-toggle]").getAttribute("aria-label"),
      visible: !!document.querySelector("#site-nav .nav-link") && document.querySelector("#site-nav .nav-link").getBoundingClientRect().height > 0,
    }));
    await page.screenshot({ path: path.join(SHOTS, "main-mobile-menu-390.png") });
    await page.keyboard.press("Escape");
    await page.waitForTimeout(200);
    const closedByEsc = await page.evaluate(() => !document.querySelector("#site-nav").classList.contains("is-open"));
    await page.locator("[data-nav-toggle]").click();
    await page.waitForTimeout(250);
    await page.locator("#site-nav .nav-link", { hasText: "Kurir" }).click();
    await page.waitForURL(`${MAIN}/kurir/`);
    record("NAV-02", "Mobile hamburger menu opens, closes with Escape, and navigates", "Chrome 390px, click toggle, check aria-expanded, press Escape, reopen, tap Kurir", "Menu opens (class + aria-expanded=true + label Tutup menu), Escape closes, Kurir navigation works", `beforeOpen=${beforeOpen}, open=${JSON.stringify(openState)}, closedByEsc=${closedByEsc}, url=${page.url()}`, !beforeOpen && openState.open && openState.expanded === "true" && openState.label === "Tutup menu" && openState.visible && closedByEsc && page.url() === `${MAIN}/kurir/`, "screenshot: main-mobile-menu-390.png");

    // Touch context
    const touchCtx = await chrome.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, locale: "id-ID" });
    const tp = await touchCtx.newPage();
    const tlog = attach(tp);
    await tp.goto(MAIN + "/", { waitUntil: "load" });
    await tp.locator("[data-nav-toggle]").tap();
    await tp.waitForTimeout(250);
    const touchOpen = await tp.locator("#site-nav").evaluate((n) => n.classList.contains("is-open"));
    await tp.keyboard.press("Escape");
    await submitTrack(tp, { courier: "lion", resi: "88LP12345678" });
    const touchCard = await tp.locator("[data-result-output] .error-card h3").textContent();
    record("TOUCH-01", "Touch interaction on mobile emulation", "Chrome mobile context (390px, hasTouch), tap menu button and submit tracking form by tap", "Menu opens and form submits to test-stage card", `menuOpen=${touchOpen}, cardTitle="${touchCard}", consoleErrors=${tlog.consoleErrors.length}`, touchOpen && touchCard.trim() === TEST_TITLE && tlog.consoleErrors.length === 0 && tlog.pageErrors.length === 0, "qa-report/results.json");
    await touchCtx.close();

    // All courier options
    const optValues = await (async () => {
      await page.goto(MAIN + "/", { waitUntil: "load" });
      return page.locator("[data-track-form] select[name='courier'] option").evaluateAll((opts) => opts.map((o) => ({ v: o.value, t: o.textContent.trim() })));
    })();
    record("FORM-01", "Courier dropdown lists all supported couriers", "Inspect select options on home form", "Auto-detect + 11 couriers = 12 options", `${optValues.length} options: ${optValues.map((o) => o.t).join(", ")}`, optValues.length === 12 && COURIERS.every((c) => optValues.some((o) => o.v === c.code)), "qa-report/results.json");

    let courierPass = 0;
    const courierDetail = [];
    for (const c of COURIERS) {
      await page.goto(MAIN + "/", { waitUntil: "domcontentloaded" });
      await submitTrack(page, { courier: c.code, resi: c.sample });
      const card = await page.locator("[data-result-output] .error-card").evaluate((el) => {
        const link = el.querySelector("a[target='_blank']");
        return {
          title: el.querySelector("h3")?.textContent?.trim() || "",
          text: el.textContent.replace(/\s+/g, " ").trim(),
          linkHref: link ? link.getAttribute("href") : "",
          linkText: link ? link.textContent.trim() : "",
          resultCards: document.querySelectorAll("[data-result-output] .result-card").length,
        };
      });
      const ok = card.title === TEST_TITLE && card.linkHref === c.url && card.linkText.includes(c.label) && card.text.includes(c.sample) && card.text.includes(c.name) && card.resultCards === 0 && !FORBIDDEN_ERROR_TEXT.some((bad) => card.text.includes(bad));
      if (ok) courierPass++;
      courierDetail.push(`${c.code}: ${ok ? "ok" : "FAIL"} title="${card.title}" link=${card.linkHref}`);
      if (c.code === "lion") {
        await page.screenshot({ path: path.join(SHOTS, "main-test-stage-message.png") });
        record("TRACK-01", "Valid resi + Lion Parcel shows test-stage card with official link", "Chrome: select Lion Parcel, enter 88LP12345678, click Lacak Paket", `Card title "${TEST_TITLE}", Indonesian explanation, resi + courier shown, official Lion Parcel link, no fake tracking result, no raw errors`, `title="${card.title}"; link="${card.linkText}" -> ${card.linkHref}; resultCards=${card.resultCards}; text="${card.text.slice(0, 190)}..."`, ok, "screenshot: main-test-stage-message.png");
      }
    }
    record("FORM-02", "Every courier option submits and shows test-stage card with its official link", "Chrome: for each of 11 couriers, select it, enter valid-format resi, submit, inspect card", `All 11 show "${TEST_TITLE}", correct courier name, correct official link, no fake result, no raw errors`, `${courierPass}/11 passed; ${courierDetail.join(" | ")}`, courierPass === 11, "qa-report/results.json");

    // Courier pages selected defaults + official link
    let cpPass = 0;
    const cpDetail = [];
    for (const c of COURIERS) {
      const r = await fetchWithRetry(`${MAIN}/kurir/${c.slug}/`);
      const html = await r.text();
      const hasSel = new RegExp(`<option value="${c.code}" selected>`).test(html);
      const hasOfficial = html.includes(c.url);
      if (r.status === 200 && hasSel && hasOfficial) cpPass++;
      cpDetail.push(`${c.slug}:${r.status}/${hasSel ? "sel" : "no-sel"}/${hasOfficial ? "official" : "no-official"}`);
    }
    record("FORM-03", "Each courier page preselects its courier and shows official link", "Fetch all 11 /kurir/<slug>/ pages and check selected option + official URL", "11/11 pages 200, correct selected courier, official link present", `${cpPass}/11 passed; ${cpDetail.join(" | ")}`, cpPass === 11, "qa-report/results.json");

    // Validation
    const validationCases = [
      { id: "VAL-01", name: "Empty resi rejected", resi: "", msg: "Masukkan nomor resi terlebih dahulu." },
      { id: "VAL-02", name: "Too short resi rejected", resi: "ABC12", msg: "Nomor resi harus 6–40 karakter berupa huruf, angka, atau tanda hubung, tanpa spasi." },
      { id: "VAL-03", name: "Special characters rejected", resi: "ABC@#12", msg: "Nomor resi harus 6–40 karakter berupa huruf, angka, atau tanda hubung, tanpa spasi." },
      { id: "VAL-04", name: "Internal spaces rejected", resi: "ABC 1234", msg: "Nomor resi harus 6–40 karakter berupa huruf, angka, atau tanda hubung, tanpa spasi." },
      { id: "VAL-05", name: "Only symbols rejected", resi: "!!!!!!", msg: "Nomor resi harus 6–40 karakter berupa huruf, angka, atau tanda hubung, tanpa spasi." },
    ];
    for (const vc of validationCases) {
      await page.goto(MAIN + "/", { waitUntil: "domcontentloaded" });
      const apiBefore = log.apiRequests.length;
      await page.locator("[data-track-form] input[name='resi']").first().fill(vc.resi);
      await page.locator("[data-track-form] .btn-track").first().click();
      await page.waitForTimeout(250);
      const err = await page.locator("[data-track-form] .form-error").first().evaluate((el) => ({ hidden: el.hidden, text: el.textContent.trim() }));
      const resultHidden = await page.locator("[data-result-section]").evaluate((el) => el.hidden);
      const noApi = log.apiRequests.length === apiBefore;
      record(vc.id, vc.name, "Chrome: enter value, submit; read inline error and check no API call", `Inline Indonesian error: "${vc.msg}", result stays hidden, no request sent`, `hidden=${err.hidden}, text="${err.text}", resultHidden=${resultHidden}, apiCalled=${!noApi}`, !err.hidden && err.text === vc.msg && resultHidden && noApi, "qa-report/results.json");
    }
    // Max length typing
    await page.goto(MAIN + "/", { waitUntil: "domcontentloaded" });
    const maxAttr = await page.locator("[data-track-form] input[name='resi']").first().getAttribute("maxlength");
    await page.locator("[data-track-form] input[name='resi']").first().click();
    await page.keyboard.type("A".repeat(55));
    const typedLen = await page.locator("[data-track-form] input[name='resi']").first().inputValue();
    record("VAL-06", "Input field caps typing at 40 characters", "Chrome: maxlength attribute check; type 55 characters with keyboard", "maxlength=40, value length is 40", `maxlength=${maxAttr}, typedLength=${typedLen.length}`, maxAttr === "40" && typedLen.length === 40, "qa-report/results.json");
    // Bypass maxlength 41 chars
    await page.goto(MAIN + "/", { waitUntil: "domcontentloaded" });
    const apiBeforeLong = log.apiRequests.length;
    await page.locator("[data-track-form] input[name='resi']").first().evaluate((el) => { el.value = "A".repeat(41); });
    await page.locator("[data-track-form] .btn-track").first().click();
    await page.waitForTimeout(250);
    const longErr = await page.locator("[data-track-form] .form-error").first().evaluate((el) => ({ hidden: el.hidden, text: el.textContent.trim() }));
    record("VAL-07", "41-character resi rejected by validation logic", "Chrome: set value to 41 chars bypassing maxlength, submit", "Inline format error shown, no API call", `hidden=${longErr.hidden}, text="${longErr.text}", apiCalled=${log.apiRequests.length !== apiBeforeLong}`, !longErr.hidden && longErr.text.includes("6–40 karakter") && log.apiRequests.length === apiBeforeLong, "qa-report/results.json");

    // Auto-detect courier + valid sample
    await page.goto(MAIN + "/", { waitUntil: "domcontentloaded" });
    await submitTrack(page, { courier: "", resi: "1234567890" });
    const autoCard = await page.locator("[data-result-output] .error-card").evaluate((el) => ({ title: el.querySelector("h3")?.textContent.trim(), text: el.textContent.replace(/\s+/g, " ").trim() }));
    record("TRACK-02", "Auto-detect courier + valid-format number shows test-stage card", "Chrome: keep 'Deteksi otomatis', enter 1234567890, submit", `Test-stage card with "${TEST_TITLE}", courier shown as Deteksi otomatis, link to courier list`, `title="${autoCard.title}", text="${autoCard.text.slice(0, 170)}"`, autoCard.title === TEST_TITLE && autoCard.text.includes("Deteksi otomatis") && !FORBIDDEN_ERROR_TEXT.some((b) => autoCard.text.includes(b)), "qa-report/results.json");

    // Interaction: copy, close, retry, recent, lowercase input
    const toast = await (async () => {
      await page.goto(MAIN + "/", { waitUntil: "domcontentloaded" });
      await submitTrack(page, { courier: "jne", resi: "jne1234567890" });
      const upperVal = await page.locator("[data-track-form] input[name='resi']").first().inputValue();
      const recentVisible = await page.locator("[data-recent]").first().isVisible();
      const recentText = recentVisible ? await page.locator("[data-recent]").first().textContent() : "";
      await page.locator("[data-copy]").first().click();
      await page.waitForTimeout(300);
      const toastEl = await page.locator("[data-toast]").evaluate((el) => ({ hidden: el.hidden, text: el.textContent.trim() }));
      await page.locator("[data-retry-track]").click();
      await page.waitForSelector("[data-result-output] .error-card", { timeout: 20000 });
      const retryTitle = await page.locator("[data-result-output] .error-card h3").textContent();
      await page.locator("[data-reset-result]").click();
      const hiddenAfterClose = await page.locator("[data-result-section]").evaluate((el) => el.hidden);
      return { toastEl, upperVal, recentVisible, recentText: recentText.replace(/\s+/g, " ").trim().slice(0, 120), retryTitle: retryTitle.trim(), hiddenAfterClose };
    })();
    record("UI-01", "Lowercase input uppercased, recent saved, copy, retry, and close result buttons work", "Chrome: submit jne1234567890, click Salin, Coba lagi, Tutup hasil; check recent list", "Input becomes JNE1234567890, recent entry appears, toast 'Nomor resi disalin.', retry shows card, close hides section", JSON.stringify(toast), toast.upperVal === "JNE1234567890" && toast.recentVisible && toast.recentText.includes("JNE1234567890") && (toast.toastEl.text.includes("disalin") || toast.toastEl.text.includes("manual")) && toast.retryTitle === TEST_TITLE && toast.hiddenAfterClose, "qa-report/results.json");

    // FAQ accordion
    await page.goto(MAIN + "/faq/", { waitUntil: "load" });
    const faqCount = await page.locator("details").count();
    const firstSummary = page.locator("details summary").first();
    if (faqCount) {
      await firstSummary.click();
      await page.waitForTimeout(150);
    }
    const openDetails = await page.locator("details[open]").count();
    record("UI-02", "FAQ accordion opens on click", "Chrome: open /faq/, click first question summary", "Details element toggles open", `details=${faqCount}, openAfterClick=${openDetails}`, faqCount > 0 && openDetails >= 1, "qa-report/results.json");

    // Images rendered
    await page.goto(MAIN + "/", { waitUntil: "load" });
    const imgs = await page.evaluate(() => Array.from(document.querySelectorAll("img")).map((i) => ({ src: i.getAttribute("src"), ok: i.complete && i.naturalWidth > 0, w: i.naturalWidth })));
    record("IMG-01", "All images load in browser on home page", "Chrome: check every <img> complete and naturalWidth > 0", "Every image loaded", JSON.stringify(imgs), imgs.length > 0 && imgs.every((i) => i.ok), "qa-report/results.json");

    // Language consistency scan
    const langScan = await (async () => {
      const texts = {};
      for (const p of ["/", "/kurir/", "/kurir/lion-parcel/", "/faq/", "/tentang-kami/", "/kontak/", "/kebijakan-privasi/", "/syarat-ketentuan/", "/blog/"]) {
        await page.goto(MAIN + p, { waitUntil: "domcontentloaded" });
        texts[p] = await page.evaluate(() => document.body.innerText);
      }
      await page.goto(MAIN + "/", { waitUntil: "domcontentloaded" });
      await submitTrack(page, { courier: "lion", resi: "88LP12345678" });
      texts["card"] = await page.locator("[data-result-output]").innerText();
      const bad = [];
      for (const [p, t] of Object.entries(texts)) {
        const hits = FORBIDDEN_ERROR_TEXT.filter((w) => t.includes(w));
        if (hits.length) bad.push(`${p}: ${hits.join(",")}`);
      }
      return { bad, cardText: texts.card.replace(/\s+/g, " ").trim(), hasIndonesianPhrases: ["Lacak Paket", "Nomor resi", "Kurir", "Cek Resi"].every((w) => texts["/"].includes(w)) };
    })();
    record("LANG-01", "Indonesian language and no technical error text on key pages and test-stage card", "Chrome: read visible text on 9 pages + result card; scan for raw error/technical strings", "No English technical errors, raw codes, or stack traces; core Indonesian labels present", `bad=${langScan.bad.join("; ") || "none"}; coreLabels=${langScan.hasIndonesianPhrases}; card="${langScan.cardText.slice(0, 150)}"`, langScan.bad.length === 0 && langScan.hasIndonesianPhrases, "qa-report/results.json");

    // Console/network summary for chrome main session
    const unexpectedBad = log.badResponses.filter((s) => !s.includes("/api/track"));
    record("CONSOLE-01", "No browser console errors or failed network requests on Railway during Chrome tests", "Collect console 'error', pageerror, requestfailed, and HTTP >=400 responses across the Chrome session", "0 console errors, 0 page errors, 0 failed requests, 0 unexpected HTTP errors (API test-stage call returns HTTP 200)", `consoleErrors=${log.consoleErrors.length}${log.consoleErrors.length ? " [" + log.consoleErrors.slice(0, 3).join(" | ") + "]" : ""}, pageErrors=${log.pageErrors.length}, failed=${log.failed.length}, badResponses=${log.badResponses.length}${log.badResponses.length ? " [" + log.badResponses.slice(0, 3).join(" | ") + "]" : ""}`, log.consoleErrors.length === 0 && log.pageErrors.length === 0 && log.failed.length === 0 && unexpectedBad.length === 0, "qa-report/results.json extra.consoleLog");
    extra.consoleLog.chromeMain = { consoleErrors: log.consoleErrors, pageErrors: log.pageErrors, failed: log.failed, badResponses: log.badResponses, apiRequests: log.apiRequests.slice(0, 5) };
    extra.perf.apiRequestsSample = log.apiRequests.slice(0, 3);

    await ctx.close();
  }

  // ============ Edge suite ============
  const edge = await chromium.launch({ channel: "msedge", headless: true });
  extra.versions.edge = edge.version();
  {
    const ctx = await edge.newContext({ viewport: { width: 1440, height: 900 }, locale: "id-ID" });
    const page = await ctx.newPage();
    const log = attach(page);
    const r = await page.goto(MAIN + "/", { waitUntil: "load", timeout: 45000 });
    const title = await page.title();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);
    const info390 = await overflowInfo(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(200);
    const info1440 = await overflowInfo(page);
    await submitTrack(page, { courier: "lion", resi: "88LP12345678" });
    const card = (await page.locator("[data-result-output] .error-card h3").textContent()).trim();
    await page.screenshot({ path: path.join(SHOTS, "edge-main-test-stage.png") });
    record("BROWSER-EDGE", "Microsoft Edge renders, responds at 390/1440px, and shows test-stage card", "Headless Edge (channel msedge): load home, check overflow at 390 and 1440, submit Lion sample", "200 OK, no overflow, test-stage card, no console/page errors", `status=${r.status()}, title="${title}", 390 scrollWidth=${info390.scrollWidth}/${info390.vw} overflow=${info390.overflowCount}, 1440 overflow=${info1440.overflowCount}, card="${card}", consoleErrors=${log.consoleErrors.length}, pageErrors=${log.pageErrors.length}`, r.status() === 200 && title.includes("CekResiKu") && info390.scrollWidth <= 390 && info390.overflowCount === 0 && info1440.overflowCount === 0 && card === TEST_TITLE && log.consoleErrors.length === 0 && log.pageErrors.length === 0, "screenshot: edge-main-test-stage.png");
    await ctx.close();
  }
  await edge.close();

  // ============ Firefox suite ============
  const ff = await firefox.launch({ headless: true });
  extra.versions.firefox = ff.version();
  {
    const ctx = await ff.newContext({ viewport: { width: 1440, height: 900 }, locale: "id-ID" });
    const page = await ctx.newPage();
    const log = attach(page);
    const r = await page.goto(MAIN + "/", { waitUntil: "load", timeout: 60000 });
    const title = await page.title();
    await page.screenshot({ path: path.join(SHOTS, "firefox-main-1440.png") });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(250);
    const info390 = await overflowInfo(page);
    await page.locator("[data-nav-toggle]").click();
    await page.waitForTimeout(250);
    const menuOpen = await page.locator("#site-nav").evaluate((n) => n.classList.contains("is-open"));
    await page.keyboard.press("Escape");
    const info390After = await overflowInfo(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.waitForTimeout(250);
    const info1440 = await overflowInfo(page);
    await submitTrack(page, { courier: "jnt_cargo", resi: "200123456789" });
    const card = (await page.locator("[data-result-output] .error-card h3").textContent()).trim();
    const link = await page.locator("[data-result-output] .error-card a[target='_blank']").first().getAttribute("href");
    await page.screenshot({ path: path.join(SHOTS, "firefox-main-test-stage.png") });
    record("BROWSER-FIREFOX", "Firefox renders, mobile menu works, no overflow at 390/1440px, and shows test-stage card", "Playwright Firefox: load home, open mobile menu, check overflow at 390 and 1440, submit J&T Cargo sample", "200 OK, menu opens, no overflow, test-stage card with J&T Cargo link, no console/page errors", `status=${r.status()}, title="${title}", ff=${ff.version()}, menuOpen=${menuOpen}, 390 overflow=${info390.overflowCount}/${info390.scrollWidth}, 1440 overflow=${info1440.overflowCount}, card="${card}", link=${link}, consoleErrors=${log.consoleErrors.length}, pageErrors=${log.pageErrors.length}`, r.status() === 200 && title.includes("CekResiKu") && menuOpen && info390After.overflowCount === 0 && info1440.overflowCount === 0 && card === TEST_TITLE && link === "https://jtcargo.id/networkQuery" && log.consoleErrors.length === 0 && log.pageErrors.length === 0, "screenshots: firefox-main-1440.png, firefox-main-test-stage.png");
    extra.consoleLog.firefox = { consoleErrors: log.consoleErrors, pageErrors: log.pageErrors, failed: log.failed, badResponses: log.badResponses };
    await ctx.close();
  }
  await ff.close();
  await chrome.close();

  // ============ Backup suite ============
  const chrome2 = await chromium.launch({ channel: "chrome", headless: true });
  {
    const ctx = await chrome2.newContext({ viewport: { width: 1440, height: 900 }, locale: "id-ID" });
    const page = await ctx.newPage();
    const log = attach(page);
    const r = await page.goto(BACKUP + "/", { waitUntil: "load", timeout: 45000 });
    const perf = await page.evaluate(() => {
      const n = performance.getEntriesByType("navigation")[0];
      const rs = performance.getEntriesByType("resource");
      return { domContentLoadedMs: Math.round(n.domContentLoadedEventEnd), loadMs: Math.round(n.loadEventEnd), transferBytes: n.transferSize + rs.reduce((a, x) => a + (x.transferSize || 0), 0), requests: rs.length + 1 };
    });
    extra.perf.githubPages = perf;
    record("BK-02", "GitHub Pages backup opens without login in a fresh session", "New Chrome context, open https://moizzaid.github.io/", "200 OK over HTTPS, CekResiKu title, lang=id, no login", `status=${r.status()}, url=${page.url()}, title="${await page.title()}", lang=${await page.evaluate(() => document.documentElement.lang)}`, r.status() === 200 && page.url().startsWith("https://moizzaid.github.io") && (await page.title()).includes("CekResiKu"), "qa-report/results.json");
    record("PERF-BK", "GitHub Pages backup load performance", "Chrome Navigation + Resource Timing", "DOMContentLoaded under 2.5s, transferred under 500 KB", `DOMContentLoaded ${perf.domContentLoadedMs}ms, load ${perf.loadMs}ms, ${perf.requests} requests, ${Math.round(perf.transferBytes / 1024)} KB`, perf.domContentLoadedMs < 2500 && perf.transferBytes < 500 * 1024, JSON.stringify(perf));

    const widths = [
      [360, "backup-mobile-360"],
      [390, "backup-mobile-390"],
      [768, "backup-tablet-768"],
      [1024, "backup-laptop-1024"],
      [1440, "backup-desktop-1440"],
    ];
    await page.goto(BACKUP + "/", { waitUntil: "load" });
    for (const [w, name] of widths) {
      await page.setViewportSize({ width: w, height: w <= 390 ? 844 : w <= 768 ? 1024 : 900 });
      await page.waitForTimeout(250);
      const info = await overflowInfo(page);
      await page.screenshot({ path: path.join(SHOTS, `${name}.png`) });
      record(`BK-RESP-${w}`, `Backup layout at ${w}px`, "Chrome setViewportSize on GitHub Pages, check overflow, screenshot", "No horizontal overflow, layout fits viewport", `scrollWidth=${info.scrollWidth}/${info.vw}, overflowEls=${info.overflowCount}, toggle=${info.toggleVisible}, nav=${info.navVisible}`, info.scrollWidth <= info.vw && info.overflowCount === 0, `screenshot: ${name}.png`);
      if (w === 390 || w === 1440) await page.screenshot({ path: path.join(SHOTS, `${name}-full.png`), fullPage: true });
    }

    // backup mobile nav (wait for all resources so no in-flight request is aborted)
    log.failed.length = 0;
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(BACKUP + "/", { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    await page.locator("[data-nav-toggle]").click();
    await page.waitForTimeout(250);
    const menuOpen = await page.locator("#site-nav").evaluate((n) => n.classList.contains("is-open"));
    await page.keyboard.press("Escape");

    // backup tracking form
    await submitTrack(page, { courier: "lion", resi: "88LP12345678" });
    const card = await page.locator("[data-result-output] .error-card").evaluate((el) => ({
      title: el.querySelector("h3")?.textContent?.trim() || "",
      text: el.textContent.replace(/\s+/g, " ").trim(),
      linkHref: el.querySelector("a[target='_blank']")?.getAttribute("href") || "",
      resultCards: document.querySelectorAll("[data-result-output] .result-card").length,
    }));
    await page.screenshot({ path: path.join(SHOTS, "backup-test-stage-message.png") });
    const apiCalls = log.apiRequests.length;
    record("BK-03", "Backup tracking form shows Indonesian test-stage message, not 404", "Chrome on GitHub Pages: select Lion Parcel, enter 88LP12345678, submit; inspect card and network", `Card title "${TEST_TITLE}", official Lion Parcel link, no fake result, no /api/track call, no failed request or console error`, `menuOpen=${menuOpen}; title="${card.title}"; link=${card.linkHref}; resultCards=${card.resultCards}; apiRequests=${apiCalls}; consoleErrors=${log.consoleErrors.length}; badResponses=${log.badResponses.length}; text="${card.text.slice(0, 180)}..."`, menuOpen && card.title === TEST_TITLE && card.linkHref === "https://lionparcel.com/track" && card.resultCards === 0 && apiCalls === 0 && log.consoleErrors.length === 0 && log.failed.length === 0 && log.badResponses.length === 0 && !FORBIDDEN_ERROR_TEXT.some((b) => card.text.includes(b)), "screenshot: backup-test-stage-message.png");

    // every courier on backup
    let bp = 0;
    for (const c of COURIERS) {
      await page.goto(BACKUP + "/", { waitUntil: "domcontentloaded" });
      await submitTrack(page, { courier: c.code, resi: c.sample });
      const t = (await page.locator("[data-result-output] .error-card h3").textContent()).trim();
      const href = await page.locator("[data-result-output] .error-card a[target='_blank']").first().getAttribute("href");
      if (t === TEST_TITLE && href === c.url) bp++;
    }
    record("BK-04", "Backup form works for all 11 couriers without backend", "Chrome on GitHub Pages: loop all courier options, submit valid-format resi, check card + official link", "11/11 test-stage cards with correct official link, no API calls", `${bp}/11 passed; total /api/track calls=${log.apiRequests.length}`, bp === 11 && log.apiRequests.length === 0, "qa-report/results.json");
    extra.consoleLog.chromeBackup = { consoleErrors: log.consoleErrors, pageErrors: log.pageErrors, failed: log.failed, badResponses: log.badResponses };
    await ctx.close();
  }
  await chrome2.close();

  // Backup Firefox quick test
  const ff2 = await firefox.launch({ headless: true });
  {
    const ctx = await ff2.newContext({ viewport: { width: 390, height: 844 }, locale: "id-ID" });
    const page = await ctx.newPage();
    const log = attach(page);
    const r = await page.goto(BACKUP + "/", { waitUntil: "load", timeout: 60000 });
    const info = await overflowInfo(page);
    await submitTrack(page, { courier: "lion", resi: "88LP12345678" });
    const t = (await page.locator("[data-result-output] .error-card h3").textContent()).trim();
    record("BK-FF", "Backup works in Firefox at mobile width", "Playwright Firefox 390px on GitHub Pages: load, submit Lion sample", "200 OK, no overflow, test-stage card, no console errors", `status=${r.status()}, overflow=${info.overflowCount}, card="${t}", consoleErrors=${log.consoleErrors.length}`, r.status() === 200 && info.overflowCount === 0 && t === TEST_TITLE && log.consoleErrors.length === 0, "qa-report/results.json");
    await ctx.close();
  }
  await ff2.close();

  const summary = {
    total: results.length,
    pass: results.filter((r) => r.status === "PASS").length,
    fail: results.filter((r) => r.status === "FAIL").length,
    notTested: results.filter((r) => r.status === "NOT TESTED").length,
  };
  extra.summary = summary;
  await fs.writeFile(path.join(OUT, "results.json"), JSON.stringify({ results, extra }, null, 2));
  console.log("SUMMARY", JSON.stringify(summary));
  const failed = results.filter((r) => r.status === "FAIL");
  if (failed.length) console.log("FAILED:", failed.map((f) => `${f.id} ${f.name} :: ${f.actual}`).join("\n"));
}

run().catch(async (e) => {
  console.error("QA SCRIPT ERROR", e);
  await fs.writeFile(path.join(OUT, "results.json"), JSON.stringify({ results, extra, scriptError: String(e && e.stack || e) }, null, 2));
  process.exit(1);
});
