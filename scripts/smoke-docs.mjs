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

const staticPaths = ["/llms.txt", "/llms-full.txt", "/robots.txt", "/sitemap.xml"];
const allPaths = [...new Set([...locMatches, ...staticPaths])];

const port = 4179;
const baseUrl = `http://127.0.0.1:${port}`;
const server = spawn("npx", ["vitepress", "preview", "docs", "--port", String(port), "--host", "127.0.0.1"], {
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
    if (/\/admin\b|Portainer|ASUSTOR|ADMIN_PASSWORD|_bmad-output|SidebarPromoSlots\.tsx/i.test(body)) {
      failures.push(`${p}: leaked internal/admin token in served output`);
    }
    if (p.startsWith("/ru") && /VPNavBarMenuLink[^>]*>[^<]*English/i.test(body)) {
      failures.push(`${p}: duplicate 'English' top-nav link rendered on RU page`);
    }
  }
  if (failures.length > 0) {
    console.error("docs:smoke FAILED:\n" + failures.map((f) => `  - ${f}`).join("\n"));
    process.exitCode = 1;
  } else {
    console.log(`docs:smoke PASSED (${allPaths.length} endpoints returned HTTP 200, zero leaks, zero duplicate RU nav locales).`);
  }
} finally {
  server.kill("SIGTERM");
}
