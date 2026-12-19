// HTTP server for CekResiKu: serves the pre-rendered static site and the tracking API.
// Run: npm run build && npm start   (listens on http://127.0.0.1:8787 by default)
// API keys stay on the server. .env is never logged.

import http from "node:http";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath, pathToFileURL } from "node:url";
import { trackResi, configuredProviders, COURIERS, RESI_PATTERN } from "./track.mjs";

try {
  process.loadEnvFile();
} catch {
  // No .env file. Environment variables may still be set by the shell.
}

const HOST = process.env.HOST || "127.0.0.1";
const parsedPort = Number.parseInt(process.env.PORT ?? "", 10);
const PORT = Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort < 65536 ? parsedPort : 8787;

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
};

const SECURITY_HEADERS = {
  "strict-transport-security": "max-age=31536000",
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "DENY",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "cross-origin-opener-policy": "same-origin",
  "content-security-policy":
    "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; font-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'none'; object-src 'none'",
};

const COMPRESSIBLE = new Set([".html", ".css", ".js", ".mjs", ".json", ".xml", ".txt", ".svg", ".webmanifest"]);
const gzipCache = new Map();

function sendJson(res, status, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-robots-tag": "noindex, nofollow",
    ...SECURITY_HEADERS,
    ...extraHeaders,
  });
  res.end(body);
}

function cacheControlFor(ext, status) {
  if (status !== 200) return "no-store";
  if (ext === ".html") return "no-cache";
  if (ext === ".woff2" || ext === ".png" || ext === ".jpg" || ext === ".jpeg" || ext === ".webp" || ext === ".svg" || ext === ".ico") {
    return "public, max-age=604800";
  }
  if (ext === ".css" || ext === ".js" || ext === ".mjs") return "public, max-age=86400";
  return "public, max-age=3600";
}

async function sendFile(req, res, filePath, { status = 200, cacheKey } = {}) {
  const stat = await fsp.stat(filePath);
  if (!stat.isFile()) return false;

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;

  const headers = {
    "content-type": contentType,
    "cache-control": cacheControlFor(ext, status),
    etag,
    "last-modified": stat.mtime.toUTCString(),
    ...SECURITY_HEADERS,
  };

  if (status !== 200) headers["x-robots-tag"] = "noindex, nofollow";
  if (req.headers["if-none-match"] === etag && status === 200) {
    res.writeHead(304, headers);
    res.end();
    return true;
  }

  const wantsGzip =
    COMPRESSIBLE.has(ext) &&
    stat.size > 512 &&
    String(req.headers["accept-encoding"] || "").toLowerCase().includes("gzip");

  let body;
  if (wantsGzip) {
    const key = cacheKey || filePath;
    const cached = gzipCache.get(key);
    if (cached && cached.mtimeMs === stat.mtimeMs) {
      body = cached.body;
    } else {
      body = zlib.gzipSync(await fsp.readFile(filePath), { level: 6 });
      if (gzipCache.size > 300) gzipCache.clear();
      gzipCache.set(key, { mtimeMs: stat.mtimeMs, body });
    }
    headers["content-encoding"] = "gzip";
    headers.vary = "Accept-Encoding";
    headers["content-length"] = Buffer.byteLength(body);
  } else {
    body = await fsp.readFile(filePath);
    headers["content-length"] = body.length;
  }

  res.writeHead(status, headers);
  if (req.method === "HEAD") res.end();
  else res.end(body);
  return true;
}

function safeResolve(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (decoded.includes("\0") || decoded.includes("\\")) return null;
  const segments = decoded.split("/").filter(Boolean);
  if (segments.some((s) => s === "." || s === ".." || s.startsWith("."))) return null;
  const target = path.resolve(DIST, ...segments);
  if (target !== DIST && !target.startsWith(DIST + path.sep)) return null;
  return target;
}

async function handleStatic(req, res, url) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { allow: "GET, HEAD", "content-type": "text/plain; charset=utf-8", ...SECURITY_HEADERS });
    res.end("Method Not Allowed");
    return;
  }

  const pathname = url.pathname;
  const target = safeResolve(pathname);
  if (!target) {
    await sendFile(req, res, path.join(DIST, "404.html"), { status: 404 });
    return;
  }

  if (pathname === "/index.html") {
    res.writeHead(301, { location: "/" + url.search, ...SECURITY_HEADERS });
    res.end();
    return;
  }

  let stat = null;
  try {
    stat = await fsp.stat(target);
  } catch {
    stat = null;
  }

  if (stat?.isDirectory()) {
    if (!pathname.endsWith("/")) {
      res.writeHead(301, { location: `${pathname}/${url.search}`, ...SECURITY_HEADERS });
      res.end();
      return;
    }
    const indexFile = path.join(target, "index.html");
    if (await sendFile(req, res, indexFile, { cacheKey: indexFile }).catch(() => false)) return;
  } else if (stat?.isFile() && !pathname.endsWith("/")) {
    if (pathname.endsWith("/index.html")) {
      res.writeHead(301, { location: `${pathname.slice(0, -"index.html".length)}${url.search}`, ...SECURITY_HEADERS });
      res.end();
      return;
    }
    if (await sendFile(req, res, target, { cacheKey: target })) return;
  }

  // Keep missing assets and pages on the custom 404 page with status 404.
  await sendFile(req, res, path.join(DIST, "404.html"), { status: 404, cacheKey: "404" });
}

export function createServer() {
  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || "/", "http://localhost");

      if (url.pathname === "/health") {
        if (req.method !== "GET" && req.method !== "HEAD") {
          return sendJson(res, 405, { ok: false, error: { code: "METHOD_NOT_ALLOWED", message: "Use GET /health." } }, { allow: "GET, HEAD" });
        }
        return sendJson(res, 200, {
          ok: true,
          service: "cekresi",
          providers: configuredProviders(),
        });
      }

      if (url.pathname === "/api/track") {
        if (req.method !== "GET") {
          return sendJson(res, 405, { ok: false, error: { code: "METHOD_NOT_ALLOWED", message: "Use GET /api/track." } }, { allow: "GET" });
        }
        const resi = (url.searchParams.get("resi") ?? "").trim();
        const courier = (url.searchParams.get("courier") ?? "").trim().toLowerCase();
        if (!RESI_PATTERN.test(resi.toUpperCase())) {
          return sendJson(res, 400, {
            ok: false,
            error: { code: "INVALID_RESI", message: "Parameter resi must be 6-40 letters, digits, or hyphens." },
          });
        }
        if (courier && !(courier in COURIERS)) {
          return sendJson(res, 400, {
            ok: false,
            error: {
              code: "INVALID_COURIER",
              message: `Parameter courier must be one of: ${Object.keys(COURIERS).join(", ")}, or omit it.`,
            },
          });
        }
        // Public live tracking stays off until provider permission and real tests are confirmed.
        if (String(process.env.TRACKING_ENABLED ?? "true").trim().toLowerCase() === "false") {
          // Expected test-stage state, not a server failure. HTTP 200 keeps the browser console clean.
          return sendJson(res, 200, {
            ok: false,
            error: {
              code: "TRACKING_TEST_STAGE",
              message: "Live tracking is still in the test stage and is not enabled for public use yet.",
            },
          });
        }
        const out = await trackResi({
          resi,
          courier: courier || undefined,
        });

        if (!out.ok) return sendJson(res, out.status || 502, out);

        const data = { ...out.data };
        if (url.searchParams.get("debug") !== "1") delete data.raw;
        return sendJson(res, 200, {
          ok: true,
          data,
          ...(out.cached ? { cached: true } : {}),
        });
      }

      if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
        return sendJson(res, 404, {
          ok: false,
          error: { code: "NOT_FOUND", message: "Unknown API route." },
        });
      }

      return await handleStatic(req, res, url);
    } catch (err) {
      if (!res.headersSent) {
        const isApi = String(req.url || "").startsWith("/api") || String(req.url || "") === "/health";
        if (isApi) {
          return sendJson(res, 500, { ok: false, error: { code: "INTERNAL_ERROR", message: "Unexpected server error." } });
        }
        res.writeHead(500, { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", ...SECURITY_HEADERS });
      }
      res.end(typeof req.url === "string" && req.url.startsWith("/api") ? "Internal Server Error" : "Internal Server Error");
      console.error("Request error:", err?.message || err);
    }
  });
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  const server = createServer();
  server.listen(PORT, HOST, () => {
    const providers = configuredProviders();
    const base = `http://${HOST}:${PORT}`;
    console.log(`CekResiKu running at ${base}`);
    console.log(`Tracking API: ${base}/api/track?resi=<nomor>&courier=lion`);
    console.log(
      `Providers: api.co.id=${providers.apico.configured ? "configured" : "no key"}, binderbyte=${providers.binderbyte.configured ? "configured" : "no key"}`,
    );
    console.log(`If dist/ is missing, run: npm run build`);
  });
}
