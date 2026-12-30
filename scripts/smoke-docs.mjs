import fs from "node:fs";
import http from "node:http";
import path from "node:path";

const defaultDistDir = path.join(process.cwd(), "dist");

export function resolveDistFile(reqPath, distDir = defaultDistDir) {
  let decoded;
  try {
    decoded = decodeURIComponent(String(reqPath || "/").split("?")[0]);
  } catch {
    return null;
  }
  const clean = decoded.replace(/^\/+/, "");
  const resolvedDist = path.resolve(distDir);
  const distPrefix = resolvedDist.endsWith(path.sep) ? resolvedDist : `${resolvedDist}${path.sep}`;

  const candidates = [];
  if (!clean) {
    candidates.push(path.join(resolvedDist, "index.html"));
  } else if (decoded.endsWith("/")) {
    candidates.push(path.join(resolvedDist, clean, "index.html"));
  } else {
    candidates.push(path.join(resolvedDist, clean));
    candidates.push(path.join(resolvedDist, `${clean}.html`));
    candidates.push(path.join(resolvedDist, clean, "index.html"));
  }

  for (const candidate of candidates) {
    const resolved = path.resolve(candidate);
    if (resolved !== resolvedDist && !resolved.startsWith(distPrefix)) continue;
    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      return resolved;
    }
  }
  return null;
}

async function runSmoke() {
  const distDir = defaultDistDir;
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

  const server = http.createServer((req, res) => {
    const filePath = resolveDistFile(req.url || "/", distDir);
    if (!filePath) {
      const notFoundHtml = path.join(distDir, "404.html");
      if (fs.existsSync(notFoundHtml)) {
        res.writeHead(404, { "content-type": "text/html; charset=utf-8" });
        fs.createReadStream(notFoundHtml).pipe(res);
        return;
      }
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

    // Verify Cloudflare Pages security headers & redirects are built into dist/
    const headersFile = path.join(distDir, "_headers");
    if (!fs.existsSync(headersFile)) {
      failures.push("dist/_headers: missing Cloudflare Pages security headers file");
    } else {
      const hTxt = fs.readFileSync(headersFile, "utf8");
      for (const required of [
        "Strict-Transport-Security:",
        "Content-Security-Policy:",
        "X-Frame-Options: DENY",
        "X-Content-Type-Options: nosniff",
        "Permissions-Policy:",
        "max-age=31536000, immutable",
      ]) {
        if (!hTxt.includes(required)) {
          failures.push(`dist/_headers: missing required directive '${required}'`);
        }
      }
    }

    const redirectsFile = path.join(distDir, "_redirects");
    if (!fs.existsSync(redirectsFile) || !fs.readFileSync(redirectsFile, "utf8").includes("/ru.html /ru/ 301")) {
      failures.push("dist/_redirects: missing '/ru.html /ru/ 301' redirect");
    }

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

    const observedBuildStamps = new Set();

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
        const expectedLang = p.startsWith("/ru") ? "ru" : "en";
        if (!new RegExp(`<html\\b[^>]*\\blang="${expectedLang}"`, "i").test(body)) {
          failures.push(`${p}: missing or mismatched <html lang="${expectedLang}">`);
        }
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
        if (body.includes("/favicon.svg")) {
          failures.push(`${p}: broken Starlight default /favicon.svg reference found`);
        }

        // Duplicate DOM IDs check
        const ids = [...body.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
        const seenIds = new Set();
        const dupIds = new Set();
        for (const id of ids) {
          if (seenIds.has(id)) dupIds.add(id);
          seenIds.add(id);
        }
        if (dupIds.size > 0) {
          failures.push(`${p}: duplicate DOM id(s): ${[...dupIds].join(", ")}`);
        }

        // Ensure zero internal .html links and safe rel="noopener" on target="_blank"
        for (const hm of body.matchAll(/href="(\/[^"]*\.html(?:[#?][^"]*)?)"/gi)) {
          failures.push(`${p}: internal .html href leaked into rendered HTML (${hm[1]})`);
        }
        for (const am of body.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
          if (!/rel="[^"]*noopener/i.test(am[0])) {
            failures.push(`${p}: target="_blank" anchor missing rel="noopener"`);
          }
        }

        const stampMatch = body.match(/Build: [^<]+/);
        if (stampMatch) observedBuildStamps.add(stampMatch[0]);
      }

      if (p.startsWith("/ru")) {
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

    if (observedBuildStamps.size !== 1) {
      failures.push(`Expected 1 consistent Build stamp across all HTML pages, got ${observedBuildStamps.size}: ${[...observedBuildStamps].join(" | ")}`);
    }

    // Verify 404 route behavior, noindex, clean schema, and safe LanguageSelect
    const res404 = await fetch(`${baseUrl}/non-existent-route-smoke-404`);
    const body404 = await res404.text();
    if (res404.status !== 404) {
      failures.push(`/non-existent-route-smoke-404: expected HTTP 404, got ${res404.status}`);
    }
    if (!body404.includes('name="robots" content="noindex, nofollow"')) {
      failures.push("404.html: missing <meta name=\"robots\" content=\"noindex, nofollow\">");
    }
    if (body404.includes('rel="canonical"')) {
      failures.push("404.html: must not emit rel=\"canonical\"");
    }
    if (body404.includes('hreflang=')) {
      failures.push("404.html: must not emit hreflang alternates");
    }
    if (body404.includes('"@type":"TechArticle"')) {
      failures.push("404.html: must not emit TechArticle JSON-LD");
    }
    if (body404.includes('value="/ru/404"')) {
      failures.push("404.html: LanguageSelect must not link to non-existent /ru/404");
    }
    if (!body404.includes('value="/ru/"')) {
      failures.push("404.html: LanguageSelect must fallback RU option to /ru/");
    }

    // Verify path traversal probe is blocked with HTTP 404
    const resTraversal = await fetch(`${baseUrl}/%2e%2e/package.json`);
    if (resTraversal.status !== 404) {
      failures.push(`Path traversal probe /%2e%2e/package.json: expected HTTP 404, got ${resTraversal.status}`);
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
        `docs:smoke PASSED (${allPaths.length} routes + ${binaryAssetPaths.length} brand assets HTTP 200, 404 noindex & safe LanguageSelect verified, _headers/_redirects present, path traversal blocked, 1 consistent build stamp, 0 duplicate IDs, 0 leaks).`
      );
    }
  } finally {
    server.close();
  }
}

const isCli =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);

if (isCli) {
  await runSmoke();
}
