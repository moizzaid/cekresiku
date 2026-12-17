// Live probe against the providers. Needs real API keys in .env.
// Usage:
//   node scripts/probe.mjs --resi <nomor> --courier lion [--provider apico|binderbyte]
//   node scripts/probe.mjs --resi <nomor> --courier jnt_cargo --provider binderbyte
//   node scripts/probe.mjs --quota
// The output always comes from the provider. Nothing is generated locally.

import { trackWithApiCoId } from "../src/providers/api_co_id.mjs";
import { trackWithBinderByte } from "../src/providers/binderbyte.mjs";

try {
  process.loadEnvFile();
} catch {
  // No .env file.
}

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--quota") args.quota = true;
    else if (a.startsWith("--")) {
      args[a.slice(2)] = argv[i + 1];
      i++;
    }
  }
  return args;
}

async function getJson(url, headers = {}) {
  try {
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
    const text = await res.text();
    let body;
    try {
      body = JSON.parse(text);
    } catch {
      body = text;
    }
    return { http_status: res.status, body };
  } catch (err) {
    return { http_status: 0, error: err?.message ?? "network error" };
  }
}

async function quotaReport() {
  const report = {};

  if (process.env.APICO_API_KEY) {
    const headers = {
      "x-api-co-id": process.env.APICO_API_KEY,
      accept: "application/json",
    };
    report.apico_couriers = await getJson("https://use.api.co.id/courier/v1/couriers", headers);
    report.apico_balance = await getJson("https://use.api.co.id/courier/v1/balance", headers);
  } else {
    report.apico_couriers = { skipped: "APICO_API_KEY is not set" };
    report.apico_balance = { skipped: "APICO_API_KEY is not set" };
  }

  if (process.env.BINDERBYTE_API_KEY) {
    const key = encodeURIComponent(process.env.BINDERBYTE_API_KEY);
    report.binderbyte_quota = await getJson(`https://api.binderbyte.com/v1/checkQuota?api_key=${key}`);
    report.binderbyte_couriers = await getJson(`https://api.binderbyte.com/v1/list_courier?api_key=${key}`);
  } else {
    report.binderbyte_quota = { skipped: "BINDERBYTE_API_KEY is not set" };
  }

  console.log(JSON.stringify(report, null, 2));
}

async function probeTrack(args) {
  const resi = String(args.resi ?? "").trim();
  const courier = args.courier ? String(args.courier).toLowerCase() : undefined;
  if (!resi) {
    console.error("Missing --resi <nomor>");
    process.exit(2);
  }

  const wanted = args.provider ? [String(args.provider).toLowerCase()] : ["apico", "binderbyte"];
  const results = [];
  let anyOk = false;

  for (const provider of wanted) {
    let out;
    if (provider === "apico") out = await trackWithApiCoId({ resi });
    else if (provider === "binderbyte") out = await trackWithBinderByte({ resi, courier });
    else {
      out = { ok: false, error: { code: "UNKNOWN_PROVIDER", provider, message: "Use --provider apico or --provider binderbyte" } };
    }
    if (out.ok) anyOk = true;
    results.push({ provider, ...out });
  }

  console.log(JSON.stringify({ resi, courier: courier ?? null, results }, null, 2));
  process.exitCode = anyOk ? 0 : 1;
}

const args = parseArgs(process.argv.slice(2));
if (args.quota) await quotaReport();
else await probeTrack(args);
