import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const docsDir = path.join(root, "src/content/docs");
const skipSelfPages = process.argv.includes("--skip-self-pages");
const liveOnly = process.argv.includes("--live-only");

const PLACEHOLDER_HOSTS = new Set(["example.org", "example.com", "example.net", "localhost", "127.0.0.1"]);
const AUTH_PROTECTED_PATHS = [
  "/api/data/v1/signals",
  "/api/data/v1/indices",
  "/api/data/v1/countries",
  "/api/data/v1/usage",
];
const LIVE_HOSTS = new Set(["career.artanovskaya.com", "labourlens.artanovskaya.com", "labourlens.pages.dev"]);
const PENDING_PUBLIC_URLS = new Set(["https://github.com/OLMSP/OLMSP"]);

function walkMarkdown(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMarkdown(full, out);
    else if (entry.name.endsWith(".md") || entry.name.endsWith(".mdx")) out.push(full);
  }
  return out.sort();
}

const scanFiles = [
  path.join(root, "README.md"),
  path.join(root, "astro.config.mjs"),
  path.join(root, "src/data/sidebar.ts"),
  path.join(root, "src/data/site-map.mjs"),
  path.join(root, "public/llms.txt"),
  path.join(root, "public/llms-full.txt"),
  path.join(root, "public/agent-manifest.json"),
  path.join(root, "public/robots.txt"),
  ...walkMarkdown(docsDir),
].filter((p) => fs.existsSync(p));

const urlToFiles = new Map();

for (const full of scanFiles) {
  const rel = path.relative(root, full);
  const txt = fs.readFileSync(full, "utf8");
  for (const m of txt.matchAll(/https?:\/\/[^\s)>"'`[\]]+/g)) {
    const cleaned = m[0].replace(/[.,;:]+$/, "");
    if (
      cleaned.includes("...") ||
      cleaned.includes("*") ||
      cleaned.includes("{") ||
      cleaned.includes("<") ||
      cleaned.includes("$")
    ) {
      continue;
    }
    let parsed;
    try {
      parsed = new URL(cleaned);
    } catch {
      continue;
    }
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") continue;
    if (PLACEHOLDER_HOSTS.has(parsed.hostname)) continue;
    if (parsed.hostname === "schema.org" && parsed.pathname === "/") continue;
    if (
      (parsed.hostname === "fonts.googleapis.com" || parsed.hostname === "fonts.gstatic.com") &&
      parsed.pathname === "/"
    ) {
      continue;
    }
    if (liveOnly && !LIVE_HOSTS.has(parsed.hostname)) continue;
    if (skipSelfPages && parsed.hostname === "labourlens.pages.dev") continue;

    const normalized = parsed.href;
    if (!urlToFiles.has(normalized)) urlToFiles.set(normalized, new Set());
    urlToFiles.get(normalized).add(rel);
  }
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 12000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      redirect: "follow",
      ...options,
      signal: controller.signal,
      headers: {
        "User-Agent": "LabourLens-Docs-LinkCheck/1.0 (+https://labourlens.artanovskaya.com)",
        ...(options.headers ?? {}),
      },
    });
  } finally {
    clearTimeout(timer);
  }
}

async function checkSingleUrl(urlStr) {
  const parsed = new URL(urlStr);
  const isMcp = parsed.hostname === "career.artanovskaya.com" && parsed.pathname === "/api/mcp";
  const isAuthDataApi =
    parsed.hostname === "career.artanovskaya.com" &&
    AUTH_PROTECTED_PATHS.some((p) => parsed.pathname === p);

  const maxAttempts = 3;
  let lastStatus = 0;
  let lastError = "";
  const start = Date.now();

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      let res;
      if (isMcp) {
        res = await fetchWithTimeout(urlStr, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json, text/event-stream",
          },
          body: JSON.stringify({
            jsonrpc: "2.0",
            id: 1,
            method: "initialize",
            params: {
              protocolVersion: "2025-03-26",
              capabilities: {},
              clientInfo: { name: "labourlens-docs-ci", version: "1.0.0" },
            },
          }),
        });
      } else if (isAuthDataApi) {
        res = await fetchWithTimeout(urlStr, { method: "GET" });
      } else {
        res = await fetchWithTimeout(urlStr, { method: "HEAD" });
        if (res.status === 405 || res.status === 403 || res.status === 501) {
          res = await fetchWithTimeout(urlStr, { method: "GET" });
        }
      }

      lastStatus = res.status;
      // Drain body cleanly to free socket
      await res.arrayBuffer().catch(() => {});

      const ok = isAuthDataApi
        ? res.status === 401 || (res.status >= 200 && res.status < 300)
        : res.status >= 200 && res.status < 300;

      if (ok) {
        return {
          url: urlStr,
          ok: true,
          status: res.status,
          ms: Date.now() - start,
          note: isAuthDataApi && res.status === 401 ? "auth-enforced" : isMcp ? "mcp-init" : "ok",
        };
      }

      // Retry only transient 429/5xx
      if ((res.status === 429 || res.status >= 500) && attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, attempt * 1000));
        continue;
      }

      return {
        url: urlStr,
        ok: false,
        status: res.status,
        ms: Date.now() - start,
        note: `HTTP ${res.status}`,
      };
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, attempt * 1000));
        continue;
      }
    }
  }

  return {
    url: urlStr,
    ok: false,
    status: lastStatus,
    ms: Date.now() - start,
    note: lastError || `HTTP ${lastStatus}`,
  };
}

async function runPool(urls, concurrency = 5) {
  const results = [];
  let idx = 0;
  async function worker() {
    while (idx < urls.length) {
      const current = urls[idx++];
      results.push(await checkSingleUrl(current));
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, urls.length) }, () => worker()));
  return results;
}

const strictMode = process.argv.includes("--strict");
const urls = [...urlToFiles.keys()].sort();
if (urls.length === 0) {
  console.log("docs:links PASSED (0 external URLs matched filter).");
  process.exit(0);
}

const results = await runPool(urls, 5);
const hardFailures = [];
const softWarnings = [];

for (const r of results.sort((a, b) => a.url.localeCompare(b.url))) {
  const isPendingPublic = !r.ok && r.status === 404 && PENDING_PUBLIC_URLS.has(r.url);
  const isHardBroken = !r.ok && !isPendingPublic && (r.status === 404 || r.status === 410);
  const tag = r.ok ? "PASS" : isHardBroken ? "FAIL" : "WARN";
  const note = isPendingPublic ? "private-or-pending (switch repo to Public before v0.1 launch)" : r.note;
  console.log(`[${tag}] ${String(r.status || "ERR").padEnd(3)} ${String(r.ms).padStart(4)}ms  ${r.url} (${note})`);
  if (!r.ok) {
    const refs = [...(urlToFiles.get(r.url) ?? [])].slice(0, 4).join(", ");
    const msg = `${r.url} -> ${note} (referenced in: ${refs})`;
    if (isHardBroken) hardFailures.push(msg);
    else softWarnings.push(msg);
  }
}

if (softWarnings.length > 0) {
  console.warn("\ndocs:links WARNINGS (transient/bot-challenge 403/429/5xx/timeout):\n" + softWarnings.map((w) => `  - ${w}`).join("\n"));
}

if (hardFailures.length > 0 || (strictMode && softWarnings.length > 0)) {
  const list = hardFailures.length > 0 ? hardFailures : softWarnings;
  console.error("\ndocs:links FAILED:\n" + list.map((f) => `  - ${f}`).join("\n"));
  process.exit(1);
}

console.log(
  `\ndocs:links PASSED (${results.length} URLs checked across ${scanFiles.length} files, 0 dead 404/410 links, ${softWarnings.length} transient warnings).`
);
