// Static site generator. Run: npm run build
// Reads optional SITE_URL and CONTACT_EMAIL from the environment (or .env via loadEnvFile).
// Never prints environment values.
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { SITE, COURIERS, BLOG_POSTS, DEFAULT_SITE_URL } from "./data.mjs";
import {
  setAssetVersion,
  homePage,
  courierPage,
  couriersIndexPage,
  blogIndexPage,
  blogPostPage,
  faqPage,
  aboutPage,
  contactPage,
  privacyPage,
  termsPage,
  notFoundPage,
} from "./render.mjs";

try {
  process.loadEnvFile();
} catch {
  // No .env file. Optional build values may still come from the shell.
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const DIST = path.join(ROOT, "dist");
const PUBLIC = path.join(ROOT, "public");

const siteUrl = String(process.env.SITE_URL || DEFAULT_SITE_URL).trim().replace(/\/+$/, "");
const contactEmail = String(process.env.CONTACT_EMAIL || "").trim();
const today = new Date().toISOString().slice(0, 10);

function routeToFile(route) {
  if (route === "/") return "index.html";
  if (route.endsWith("/")) return `${route.slice(1)}index.html`;
  return route.slice(1);
}

async function writePage(route, html) {
  const outPath = path.join(DIST, routeToFile(route));
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, html, "utf8");
}

function escapeXml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function sitemapXml(entries) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${escapeXml(`${siteUrl}${e.path}`)}</loc>
    <lastmod>${e.lastmod}</lastmod>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
}

async function build() {
  await fs.rm(DIST, { recursive: true, force: true });
  await fs.mkdir(DIST, { recursive: true });
  await fs.cp(PUBLIC, DIST, { recursive: true });

  const hash = crypto.createHash("sha256");
  for (const name of ["styles.css", "app.js"]) {
    hash.update(await fs.readFile(path.join(PUBLIC, "assets", name)));
  }
  setAssetVersion(hash.digest("hex").slice(0, 10));

  const sitemapEntries = [];
  const pages = [];

  const addPage = async (route, html, lastmod = today) => {
    await writePage(route, html);
    pages.push(route);
    if (route !== "/404/") sitemapEntries.push({ path: route, lastmod });
  };

  await addPage("/", homePage(siteUrl));
  await addPage("/kurir/", couriersIndexPage(siteUrl));
  for (const courier of COURIERS) {
    await addPage(`/kurir/${courier.slug}/`, courierPage(courier, siteUrl));
  }
  await addPage("/blog/", blogIndexPage(siteUrl));
  for (const post of BLOG_POSTS) {
    await addPage(`/blog/${post.slug}/`, blogPostPage(post, siteUrl), post.date);
  }
  await addPage("/faq/", faqPage(siteUrl));
  await addPage("/tentang-kami/", aboutPage(siteUrl));
  await addPage("/kontak/", contactPage(siteUrl, contactEmail));
  await addPage("/kebijakan-privasi/", privacyPage(siteUrl));
  await addPage("/syarat-ketentuan/", termsPage(siteUrl));

  const notFound = notFoundPage(siteUrl);
  await fs.writeFile(path.join(DIST, "404.html"), notFound, "utf8");

  await fs.writeFile(path.join(DIST, "sitemap.xml"), sitemapXml(sitemapEntries), "utf8");
  await fs.writeFile(
    path.join(DIST, "robots.txt"),
    `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /health\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
    "utf8",
  );

  console.log(`Built ${pages.length} HTML pages + 404.html into dist/`);
  console.log(`Sitemap URLs: ${sitemapEntries.length}`);
  console.log(`Canonical base: ${siteUrl}`);
}

build().catch((err) => {
  console.error("Build failed:", err?.message || err);
  process.exitCode = 1;
});
