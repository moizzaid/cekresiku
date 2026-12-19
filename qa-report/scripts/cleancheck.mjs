import { chromium } from "playwright";
import fs from "node:fs/promises";
const OUT = "C:/Users/Moiz/.config/freebuff-desktop/local-projects/e6a3fa84-d493-4d05-a68d-c518e2c1b829/qa-report/console-clean.json";
function attach(page) {
  const log = { consoleErrors: [], pageErrors: [], failed: [], badResponses: [], api: [] };
  page.on("console", (m) => { if (m.type() === "error") log.consoleErrors.push(m.text()); });
  page.on("pageerror", (e) => log.pageErrors.push(String(e)));
  page.on("requestfailed", (r) => log.failed.push(`${r.method()} ${r.url()} ${r.failure()?.errorText || ""}`));
  page.on("response", (r) => { if (r.status() >= 400) log.badResponses.push(`${r.status()} ${r.url()}`); if (r.url().includes("/api/")) log.api.push(`${r.status()} ${r.url()}`); });
  return log;
}
async function submit(page, courier, resi) {
  await page.selectOption("[data-track-form] select[name='courier']", courier);
  await page.fill("[data-track-form] input[name='resi']", resi);
  await page.click("[data-track-form] .btn-track");
  await page.waitForSelector("[data-result-output] .error-card", { timeout: 15000 });
  await page.waitForTimeout(400);
}
const b = await chromium.launch({ channel: "chrome", headless: true });
const out = {};
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: "id-ID" });
  const p = await ctx.newPage(); const log = attach(p);
  await p.goto("https://cekresiku.up.railway.app/", { waitUntil: "networkidle" }); await p.waitForTimeout(1000);
  await submit(p, "lion", "88LP12345678");
  await submit(p, "jne", "JNE1234567890");
  await p.goto("https://cekresiku.up.railway.app/kurir/jt-cargo/", { waitUntil: "networkidle" }); await p.waitForTimeout(800);
  await p.fill("[data-track-form] input[name='resi']", "200123456789"); await p.click("[data-track-form] .btn-track");
  await p.waitForSelector("[data-result-output] .error-card", { timeout: 15000 }); await p.waitForTimeout(400);
  await p.goto("https://cekresiku.up.railway.app/kurir/jnt-express/", { waitUntil: "networkidle" }); await p.waitForTimeout(800);
  const link = await p.locator("a[href='https://jet.co.id/track']").first().getAttribute("href");
  out.railway = { ...log, jntLink: link };
  await ctx.close();
}
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, locale: "id-ID" });
  const p = await ctx.newPage(); const log = attach(p);
  await p.goto("https://moizzaid.github.io/", { waitUntil: "networkidle" }); await p.waitForTimeout(1000);
  await submit(p, "lion", "88LP12345678");
  await submit(p, "jnt", "JT1234567890");
  const title = (await p.locator("[data-result-output] .error-card h3").textContent()).trim();
  out.githubPages = { ...log, cardTitle: title };
  await ctx.close();
}
await b.close();
await fs.writeFile(OUT, JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
