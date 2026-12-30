import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const distDir = path.join(process.cwd(), "dist");
const sitemap0Path = path.join(distDir, "sitemap-0.xml");
const sitemapPath = fs.existsSync(sitemap0Path) ? sitemap0Path : path.join(distDir, "sitemap.xml");

if (!fs.existsSync(sitemapPath)) {
  console.error("docs:smoke FAILED: dist/sitemap-0.xml or dist/sitemap.xml not found. Run 'npm run build' first.");
  process.exit(1);
}

const sitemapXml = fs.readFileSync(sitemapPath, "utf8");
const locMatches = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
  const u = new URL(m[1]);
  return u.pathname;
});

const textStaticPaths = [
  "/llms.txt",
  "/llms-full.txt",
  "/agent-manifest.json",
  "/robots.txt",
  ...(fs.existsSync(path.join(distDir, "sitemap-index.xml")) ? ["/sitemap-index.xml"] : []),
  ...(fs.existsSync(path.join(distDir, "sitemap-0.xml")) ? ["/sitemap-0.xml"] : []),
  ...(fs.existsSync(path.join(distDir, "sitemap.xml")) ? ["/sitemap.xml"] : []),
  "/pagefind/pagefind-entry.json",
];
const binaryAssetPaths = [
  "/og-labourlens-docs.png",
  "/favicon.ico",
  "/favicon-16x16.png",
  "/favicon-32x32.png",
  "/apple-touch-icon.png",
];
const allPaths = [...new Set([...locMatches, ...textStaticPaths])];

function resolveDistFile(reqPath) {
  const clean = decodeURIComponent(reqPath.split("?")[0]).replace(/^\/+/, "");
  const candidates = [];
  if (!clean) {
    candidates.push(path.join(distDir, "index.html"));
  } else if (reqPath.endsWith("/")) {
    candidates.push(path.join(distDir, clean, "index.html"));
  } else {
    candidates.push(path.join(distDir, clean));
    candidates.push(path.join(distDir, `${clean}.html`));
    candidates.push(path.join(distDir, clean, "index.html"));
  }
  for (const candidate of candidates) {
    const resolved = path.resolve(candidate);
    if (!resolved.startsWith(distDir)) continue;
    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      return resolved;
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  const filePath = resolveDistFile(req.url || "/");
  if (!filePath) {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not Found");
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  const mime =
    ext === ".html" ? "text/html; charset=utf-8" :
    ext === ".json" ? "application/json; charset=utf-8" :
    ext === ".xml" ? "application/xml; charset=utf-8" :
    ext === ".txt" ? "text/plain; charset=utf-8" :
    ext === ".css" ? "text/css; charset=utf-8" :
    ext === ".js" ? "application/javascript; charset=utf-8" :
    ext === ".png" ? "image/png" :
    ext === ".ico" ? "image/x-icon" :
    "application/octet-stream";
  res.writeHead(200, { "content-type": mime });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const address = server.address();
const baseUrl = `http://127.0.0.1:${address.port}`;

try {
  const failures = [];

  // Verify custom brand theme CSS is bundled into dist/_astro
  const astroAssetsDir = path.join(distDir, "_astro");
  const cssFiles = fs.existsSync(astroAssetsDir)
    ? fs.readdirSync(astroAssetsDir).filter((f) => f.endsWith(".css"))
    : [];
  const hasBrandTheme = cssFiles.some((f) =>
    fs.readFileSync(path.join(astroAssetsDir, f), "utf8").includes("1d4ed8")
  );
  if (!hasBrandTheme) {
    failures.push("dist/_astro/*.css: custom brand theme tokens (#1d4ed8) not found");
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
    if (/labourlens\.pages\.dev/i.test(body)) {
      failures.push(`${p}: CF-C legacy domain 'labourlens.pages.dev' leaked in served output`);
    }
    if (p === "/pagefind/pagefind-entry.json") {
      try {
        const pf = JSON.parse(body);
        if (!pf?.languages?.en || !pf?.languages?.ru) {
          failures.push(`${p}: missing en/ru Pagefind language indexes`);
        }
      } catch (err) {
        failures.push(`${p}: invalid JSON (${err.message})`);
      }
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
      if (!body.includes('name="labourlens-locale"')) {
        failures.push(`${p}: missing labourlens-locale Pagefind filter meta tag`);
      }
      if (body.includes('/favicon.svg')) {
        failures.push(`${p}: broken Starlight default /favicon.svg reference found (set starlight({ favicon: '/favicon.ico' }))`);
      }
    }

    if (p.startsWith("/ru")) {
      if (/<a\b[^>]*class="[^"]*ll-nav-link[^"]*"[^>]*>\s*English\s*<\/a>/i.test(body)) {
        failures.push(`${p}: duplicate 'English' top-nav link rendered on RU page`);
      }
      if (/>(?:On this page|Previous|Next)<\/|<h2[^>]*>On this page<\/h2>/i.test(body)) {
        failures.push(`${p}: untranslated English Starlight UI chrome detected on RU page`);
      }
      if (!body.includes('name="labourlens-locale" content="ru"')) {
        failures.push(`${p}: expected labourlens-locale content="ru" on RU page`);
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
      `docs:smoke PASSED (${allPaths.length} routes + ${binaryAssetPaths.length} brand assets returned HTTP 200, custom theme verified, SEO/JSON-LD & Pagefind present, zero leaks, zero untranslated RU chrome).`
    );
  }
} finally {
  server.close();
}
