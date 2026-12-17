// Lightweight SEO, accessibility, security, and performance audit for the built site.
// Usage:
//   npm run build
//   npm start (in another terminal)
//   npm run audit
// Set AUDIT_URL to test a different running instance. No external tracking calls are made.

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const AUDIT_URL = (process.env.AUDIT_URL || "http://127.0.0.1:8787").replace(/\/+$/, "");

const failures = [];
const warnings = [];
const pass = (label) => console.log(`  ok   ${label}`);
const fail = (label, detail) => {
  failures.push(detail ? `${label}: ${detail}` : label);
  console.log(`  FAIL ${label}${detail ? ` — ${detail}` : ""}`);
};
const warn = (label, detail) => {
  warnings.push(detail ? `${label}: ${detail}` : label);
  console.log(`  warn ${label}${detail ? ` — ${detail}` : ""}`);
};

function routeToFile(route) {
  if (route === "/") return "index.html";
  if (route.endsWith("/")) return `${route.slice(1)}index.html`;
  return route.slice(1);
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`${name}\\s*=\\s*"([^"]*)"`, "i"));
  return m ? m[1] : null;
}

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

async function auditStatic() {
  console.log("Static audit");
  let distExists = true;
  try {
    await fs.access(DIST);
  } catch {
    distExists = false;
  }
  if (!distExists) {
    fail("dist/ exists", "run npm run build first");
    return;
  }

  const sitemap = await fs.readFile(path.join(DIST, "sitemap.xml"), "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locs.length < 28) fail("sitemap URL count", `found ${locs.length}, expected at least 28`);
  else pass(`sitemap has ${locs.length} URLs`);

  const robots = await fs.readFile(path.join(DIST, "robots.txt"), "utf8");
  if (!/Disallow:\s*\/api\//.test(robots)) fail("robots.txt blocks /api/");
  else pass("robots.txt blocks /api/");
  if (!/Disallow:\s*\/health/.test(robots)) fail("robots.txt blocks /health");
  else pass("robots.txt blocks /health");
  if (!/Sitemap:\s*https?:\/\//.test(robots)) fail("robots.txt has sitemap");
  else pass("robots.txt has sitemap");

  const titles = new Map();
  const descriptions = new Map();
  let htmlCount = 0;

  for (const loc of locs) {
    const url = new URL(loc);
    const route = url.pathname;
    const file = path.join(DIST, routeToFile(route));
    let html;
    try {
      html = await fs.readFile(file, "utf8");
    } catch {
      fail(`page exists ${route}`);
      continue;
    }
    htmlCount += 1;

    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    const descMatch = html.match(/<meta name="description" content="([^"]*)"/);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
    const robotsMeta = html.match(/<meta name="robots" content="([^"]+)"/);
    const h1s = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)];
    const title = titleMatch ? titleMatch[1] : "";
    const desc = descMatch ? descMatch[1] : "";

    if (!title) fail(`title ${route}`);
    else if (title.length < 20 || title.length > 82) warn(`title length ${route}`, `${title.length} chars`);
    if (!desc) fail(`meta description ${route}`);
    else if (desc.length < 70 || desc.length > 185) warn(`description length ${route}`, `${desc.length} chars`);
    if (titles.has(title)) fail(`duplicate title ${route}`, titles.get(title));
    titles.set(title, route);
    if (descriptions.has(desc)) fail(`duplicate description ${route}`, descriptions.get(route));
    descriptions.set(desc, route);

    if (canonical && canonical[1] !== loc) fail(`canonical ${route}`, `${canonical[1]} != ${loc}`);
    if (!robotsMeta || !robotsMeta[1].includes("index")) fail(`indexable robots meta ${route}`);
    if (h1s.length !== 1) fail(`single h1 ${route}`, `found ${h1s.length}`);
    if (!/<html lang="id">/.test(html)) fail(`html lang id ${route}`);
    if (!/name="viewport" content="width=device-width, initial-scale=1"/.test(html)) fail(`viewport ${route}`);
    if (!/property="og:title"/.test(html) || !/property="og:image"/.test(html)) fail(`open graph ${route}`);
    if (!/rel="preload" href="\/assets\/fonts\/plus-jakarta-sans-latin.woff2"/.test(html)) fail(`font preload ${route}`);

    const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    if (!ldBlocks.length) fail(`json-ld ${route}`);
    for (const block of ldBlocks) {
      try {
        JSON.parse(block[1]);
      } catch {
        fail(`json-ld parse ${route}`);
      }
    }

    const imgTags = [...html.matchAll(/<img\b[^>]*>/g)];
    for (const img of imgTags) {
      if (!/\balt="[^"]*"/.test(img[0])) fail(`img alt ${route}`);
      if (!/\bwidth="\d+"/.test(img[0]) || !/\bheight="\d+"/.test(img[0])) warn(`img dimensions ${route}`);
      if (!/\bloading="/.test(img[0]) && !/\bfetchpriority="high"/.test(img[0])) warn(`img loading ${route}`);
    }

    if (/undefined|\[object Object\]|lorem ipsum|TODO:/i.test(html)) fail(`placeholder text ${route}`);

    const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    for (const href of hrefs) {
      if (!href.startsWith("/") || href.startsWith("//")) continue;
      const clean = href.split("#")[0].split("?")[0];
      if (!clean || clean === "/api/" || clean.startsWith("/api/")) continue;
      let target;
      if (clean.endsWith("/")) target = path.join(DIST, clean.slice(1), "index.html");
      else target = path.join(DIST, clean.slice(1));
      try {
        await fs.access(target);
      } catch {
        // Allow directory URLs without trailing slash in links by checking index inside.
        try {
          await fs.access(path.join(DIST, clean.slice(1), "index.html"));
        } catch {
          fail(`internal link ${route}`, href);
        }
      }
    }

    if (!/CekResiKu/.test(html) && route !== "/") warn(`brand in page ${route}`);
  }
  pass(`audited ${htmlCount} sitemap pages`);

  // 404 page
  const notFound = await fs.readFile(path.join(DIST, "404.html"), "utf8");
  if (!/noindex, nofollow/.test(notFound)) fail("404 is noindex");
  else pass("404 page is noindex");
  if (!/<h1[\s>]/.test(notFound)) fail("404 has h1");
  else pass("404 page has h1");

  // Courier coverage
  const courierSlugs = ["lion-parcel", "jt-cargo", "jne", "jnt-express", "sicepat", "anteraja", "ninja-xpress", "sap-express", "spx", "id-express", "paxel"];
  for (const slug of courierSlugs) {
    try {
      await fs.access(path.join(DIST, "kurir", slug, "index.html"));
    } catch {
      fail(`courier page ${slug}`);
    }
  }
  pass("11 courier landing pages present");

  // Secret / server internals must not be in dist
  const files = await walk(DIST);
  const forbidden = ["APICO_API_KEY", "BINDERBYTE_API_KEY", "x-api-co-id", "use.api.co.id/courier/v1/orders/track"];
  let leaked = false;
  for (const file of files) {
    if (/\.(woff2|png|jpg|jpeg|webp|ico)$/i.test(file)) continue;
    const text = await fs.readFile(file, "utf8");
    for (const needle of forbidden) {
      if (text.includes(needle)) {
        fail(`secret/internal string in dist`, `${needle} in ${path.relative(DIST, file)}`);
        leaked = true;
      }
    }
  }
  if (!leaked) pass("no API key names or upstream tracking URLs in dist");
}

async function auditLive() {
  console.log(`Live audit (${AUDIT_URL})`);
  let reachable = false;
  try {
    const res = await fetch(`${AUDIT_URL}/health`, { signal: AbortSignal.timeout(4000) });
    reachable = res.ok;
  } catch {
    reachable = false;
  }
  if (!reachable) {
    warn("server not reachable", "start the server to run live HTTP checks");
    return;
  }
  pass("server reachable");

  async function check(pathname, expected, opts = {}) {
    const res = await fetch(`${AUDIT_URL}${pathname}`, {
      redirect: "manual",
      headers: { "accept-encoding": "gzip", ...(opts.headers || {}) },
      signal: AbortSignal.timeout(15000),
    });
    if (res.status !== expected) fail(`HTTP ${expected} ${pathname}`, `got ${res.status}`);
    else pass(`HTTP ${res.status} ${pathname}`);
    return res;
  }

  const home = await check("/", 200);
  if ((await home.text()).includes("Cek Resi Lion Parcel")) pass("homepage HTML includes priority keyword");
  else fail("homepage keyword missing");
  if (home.headers.get("content-encoding") === "gzip") pass("gzip enabled for HTML");
  else warn("gzip not returned for HTML");
  const csp = home.headers.get("content-security-policy") || "";
  if (/script-src 'self'/.test(csp) && !/unsafe-inline/.test(csp)) pass("CSP present without unsafe-inline");
  else fail("CSP header", csp || "missing");
  if (home.headers.get("x-content-type-options") === "nosniff") pass("nosniff header present");
  else fail("nosniff header missing");
  if (home.headers.get("x-frame-options") === "DENY") pass("x-frame-options DENY present");
  else fail("x-frame-options DENY missing");

  await check("/kurir/", 200);
  const lion = await check("/kurir/lion-parcel/", 200);
  const lionHtml = await lion.text();
  if (/<h1>Cek Resi Lion Parcel Online<\/h1>/.test(lionHtml)) pass("Lion page h1");
  else fail("Lion page h1 missing");
  await check("/kurir/jt-cargo/", 200);
  await check("/blog/", 200);
  await check("/blog/cara-cek-resi-lion-parcel/", 200);
  await check("/faq/", 200);
  await check("/kurir", 301);
  await check("/sitemap.xml", 200);
  await check("/robots.txt", 200);
  await check("/health", 200);

  const notFound = await check("/halaman-yang-tidak-ada/", 404);
  const nfHtml = await notFound.text();
  if (/noindex, nofollow/.test(nfHtml) && /Halaman tidak ditemukan/.test(nfHtml)) pass("custom 404 body + noindex");
  else fail("custom 404 body/noindex");

  const badApi = await check("/api/track?resi=ab", 400);
  if ((badApi.headers.get("x-robots-tag") || "").includes("noindex")) pass("API has X-Robots-Tag noindex");
  else fail("API missing X-Robots-Tag noindex");
  if ((badApi.headers.get("cache-control") || "").includes("no-store")) pass("API has no-store cache");
  else fail("API missing no-store");
  await check("/api/unknown", 404);
  await check("/assets/styles.css", 200);
  await check("/assets/app.js", 200);
  await check("/assets/fonts/plus-jakarta-sans-latin.woff2", 200);
  await check("/assets/img/hero-logistics.jpg", 200);
  await check("/assets/img/favicon.svg", 200);
}

await auditStatic();
await auditLive();

console.log("");
console.log(`Warnings: ${warnings.length}`);
for (const w of warnings) console.log(`  - ${w}`);
console.log(`Failures: ${failures.length}`);
for (const f of failures) console.log(`  - ${f}`);
if (failures.length) process.exitCode = 1;
