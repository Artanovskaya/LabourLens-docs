import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const distDir = path.join(process.cwd(), "docs/.vitepress/dist");
const sitemapPath = path.join(distDir, "sitemap.xml");

if (!fs.existsSync(sitemapPath)) {
  console.error("docs:smoke FAILED: docs/.vitepress/dist/sitemap.xml not found. Run 'npm run docs:build' first.");
  process.exit(1);
}

const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
  const u = new URL(m[1]);
  return u.pathname;
});

const textStaticPaths = ["/llms.txt", "/llms-full.txt", "/agent-manifest.json", "/robots.txt", "/sitemap.xml"];
const binaryAssetPaths = [
  "/og-labourlens-docs.png",
  "/favicon.ico",
  "/favicon-32x32.png",
  "/apple-touch-icon.png",
];
const allPaths = [...new Set([...locMatches, ...textStaticPaths])];

const port = 4179;
const baseUrl = `http://127.0.0.1:${port}`;
const vitepressBin = path.join(process.cwd(), "node_modules/vitepress/bin/vitepress.js");
const server = spawn(process.execPath, [vitepressBin, "preview", "docs", "--port", String(port), "--host", "127.0.0.1"], {
  stdio: "ignore",
  detached: false,
});

async function waitForServer(timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${baseUrl}/`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error("Timed out waiting for vitepress preview");
}

try {
  await waitForServer();
  const failures = [];

  // Verify custom brand theme CSS is bundled into dist/assets
  const assetsDir = path.join(distDir, "assets");
  const cssFiles = fs.existsSync(assetsDir)
    ? fs.readdirSync(assetsDir).filter((f) => f.endsWith(".css"))
    : [];
  const hasBrandTheme = cssFiles.some((f) =>
    fs.readFileSync(path.join(assetsDir, f), "utf8").includes("1d4ed8")
  );
  if (!hasBrandTheme) {
    failures.push("docs/.vitepress/dist/assets/*.css: custom brand theme tokens (#1d4ed8) not found");
  }

  for (const p of allPaths) {
    const res = await fetch(`${baseUrl}${p}`);
    const body = await res.text();
    if (res.status !== 200) {
      failures.push(`${p}: HTTP ${res.status}`);
      continue;
    }
    if (body.trim().length < 20) {
      failures.push(`${p}: empty body`);
    }
    if (/\/admin\b|\/operators\b|\/editorial\/|Portainer|ASUSTOR|ADMIN_PASSWORD|192\.168\.|127\.0\.0\.1|_bmad-output|\blavatti\/|SidebarPromoSlots\.tsx|\btest-server\b|\.docx\b/i.test(body)) {
      failures.push(`${p}: leaked internal/admin token in served output`);
    }
    if (/linkedin-career-pivot|\bLI-[1-4]\b|echelon-c-linkedin|career_linkedin_mcp_agent|creators-api-mcp|LinkedIn\s*Share\s*Kit/i.test(body)) {
      failures.push(`${p}: Anti-Narrowing Guard failed — legacy LinkedIn-only ID/slug found in served output`);
    }
    if (p === "/agent-manifest.json") {
      try {
        const parsed = JSON.parse(body);
        if (!Array.isArray(parsed?.discourse_blueprint?.categories) || parsed.discourse_blueprint.categories.length !== 6) {
          failures.push(`${p}: invalid discourse_blueprint.categories count`);
        }
        if (!Array.isArray(parsed?.idea_lifecycle_pipeline?.stages) || parsed.idea_lifecycle_pipeline.stages.length !== 7) {
          failures.push(`${p}: invalid idea_lifecycle_pipeline.stages count`);
        }
        const weightSum = (parsed?.idea_scoring_weights_v1?.criteria || []).reduce((acc, c) => acc + (c?.weight || 0), 0);
        if (weightSum !== 100) {
          failures.push(`${p}: idea_scoring_weights_v1 criteria weights sum to ${weightSum}, expected 100`);
        }
        if (parsed?.design_system?.preset_id !== "labour-docs") {
          failures.push(`${p}: missing design_system block`);
        }
        if (parsed?.open_standard_spec?.acronym !== "OLMSP") {
          failures.push(`${p}: open_standard_spec.acronym must be 'OLMSP'`);
        }
      } catch (err) {
        failures.push(`${p}: invalid JSON (${err.message})`);
      }
    }
    const isHtmlRoute = !textStaticPaths.includes(p);
    if (isHtmlRoute) {
      if (!body.includes('rel="canonical"')) {
        failures.push(`${p}: missing canonical link tag`);
      }
      if (!body.includes('property="og:url"')) {
        failures.push(`${p}: missing dynamic og:url meta tag`);
      }
      if (!body.includes("application/ld+json")) {
        failures.push(`${p}: missing JSON-LD structured data`);
      }
      if (!body.includes("/agent-manifest.json")) {
        failures.push(`${p}: missing AI-agent manifest discovery link in <head>`);
      }
    }
    if (p.startsWith("/ru")) {
      if (/VPNavBarMenuLink[^>]*>[^<]*English/i.test(body)) {
        failures.push(`${p}: duplicate 'English' top-nav link rendered on RU page`);
      }
      if (/>(?:On this page|Previous page|Next page|Return to top|Appearance)</.test(body)) {
        failures.push(`${p}: untranslated English VitePress UI chrome detected on RU page`);
      }
      const footerHtml = body.match(/<footer[\s\S]*?<\/footer>/i)?.[0] ?? "";
      if (footerHtml.includes("Community-governed by")) {
        failures.push(`${p}: untranslated English footer detected on RU page`);
      }
    }
  }

  for (const asset of binaryAssetPaths) {
    const res = await fetch(`${baseUrl}${asset}`);
    const buf = await res.arrayBuffer();
    if (res.status !== 200 || buf.byteLength < 100) {
      failures.push(`${asset}: expected HTTP 200 non-empty asset, got HTTP ${res.status} (${buf.byteLength} bytes)`);
    }
  }

  if (failures.length > 0) {
    console.error("docs:smoke FAILED:\n" + failures.map((f) => `  - ${f}`).join("\n"));
    process.exitCode = 1;
  } else {
    console.log(
      `docs:smoke PASSED (${allPaths.length} routes + ${binaryAssetPaths.length} brand assets returned HTTP 200, custom theme verified, SEO/JSON-LD present, zero leaks, zero untranslated RU chrome).`
    );
  }
} finally {
  server.kill("SIGTERM");
}
