import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { EN_SECTIONS, RU_SECTIONS } from "../src/data/site-map.mjs";
import { buildAgentManifest, buildLlmsFullTxt, buildLlmsTxt } from "./generate-llms.mjs";

const root = process.cwd();
const docsDir = path.join(root, "src/content/docs");
const publicDir = path.join(root, "public");
const SITE_ORIGIN = "https://labourlens.artanovskaya.com";
const errors = [];

function readText(relPath) {
  return fs.readFileSync(path.join(root, relPath), "utf8");
}

function walkContentFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkContentFiles(full, out);
    else if (entry.name.endsWith(".md") || entry.name.endsWith(".mdx")) out.push(full);
  }
  return out.sort();
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_~]/g, "")
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

const markdownFiles = walkContentFiles(docsDir);

if (markdownFiles.length < 54) {
  errors.push(`Expected at least 54 Starlight markdown files in src/content/docs/, found ${markdownFiles.length}`);
}

// 1. Verify Synced App Commit header in EN & RU roadmaps
for (const rel of ["src/content/docs/guide/roadmap.md", "src/content/docs/ru/guide/roadmap.md"]) {
  const txt = readText(rel);
  if (!/Synced App Commit:\s*`?[0-9a-f]{7,40}`?/i.test(txt)) {
    errors.push(`${rel}: missing 'Synced App Commit: <sha>' header`);
  }
}

// 2. Security & Community Hygiene Gate: forbid internal/admin/infra leaks
const forbiddenPatterns = [
  { label: "/admin", regex: /\/admin\b/i },
  { label: "/operators/", regex: /\/operators\b/i },
  { label: "/editorial/", regex: /\/editorial\//i },
  { label: "Portainer", regex: /\bPortainer\b/i },
  { label: "ASUSTOR", regex: /\bASUSTOR\b/i },
  { label: "ADMIN_PASSWORD", regex: /\bADMIN_PASSWORD\b/ },
  { label: "LAN IP 192.168.", regex: /192\.168\./ },
  { label: "Loopback 127.0.0.1", regex: /127\.0\.0\.1/ },
  { label: "_bmad-output", regex: /_bmad-output/ },
  { label: "lavatti/", regex: /\blavatti\//i },
  { label: "~/.config/", regex: /~\/\.config\// },
  { label: "27jsxb", regex: /27jsxb/ },
  { label: "og-card-default.png", regex: /og-card-default\.png/ },
  { label: "SidebarPromoSlots.tsx", regex: /SidebarPromoSlots\.tsx/ },
  { label: "isSafePromoUrl", regex: /isSafePromoUrl/ },
  { label: "PM-23", regex: /\bPM-23\b/ },
  { label: ".docx internal draft", regex: /\.docx\b/i },
  { label: "internal branch test-server", regex: /\btest-server\b/i },
  { label: "hardcoded community size", regex: /\b10[ ,]?000\+?\s*(?:members|users|people|professionals|человек|участник)/i },
  { label: "Logto auth vendor name (use neutral OIDC/account auth)", regex: /\bLogto\b/i },
];

const scanFiles = [
  path.join(root, "README.md"),
  path.join(root, "astro.config.mjs"),
  path.join(root, "src/data/sidebar.ts"),
  path.join(root, "src/data/site-map.mjs"),
  path.join(root, "src/lib/routing.mjs"),
  path.join(root, "src/routeData.ts"),
  path.join(root, "src/styles/labour-docs.css"),
  ...markdownFiles,
  path.join(publicDir, "llms.txt"),
  path.join(publicDir, "llms-full.txt"),
  path.join(publicDir, "agent-manifest.json"),
  path.join(publicDir, "robots.txt"),
].filter((p) => fs.existsSync(p));

for (const file of scanFiles) {
  const rel = path.relative(root, file);
  const txt = fs.readFileSync(file, "utf8");
  for (const { label, regex } of forbiddenPatterns) {
    if (regex.test(txt)) {
      errors.push(`${rel}: contains forbidden internal/removed reference '${label}'`);
    }
  }
}

// 2b. Anti-Narrowing Guard: ensure legacy single-platform LinkedIn IDs/slugs never reappear
const antiNarrowingPatterns = [
  { label: "linkedin-career-pivot (use olmsp-standard)", regex: /linkedin-career-pivot/i },
  { label: "LI-1..LI-4 (use STD-1..STD-4)", regex: /\bLI-[1-4]\b/ },
  { label: "echelon-c-linkedin (use echelon-c-standard)", regex: /echelon-c-linkedin/i },
  { label: "career_linkedin_mcp_agent (use career_hiring_standard_mcp_agent)", regex: /career_linkedin_mcp_agent/i },
  { label: "creators-api-mcp (use standard-api-mcp)", regex: /creators-api-mcp/i },
  { label: "LinkedInShareKit / LinkedIn Share Kit (use Universal Share Kit)", regex: /LinkedIn\s*Share\s*Kit/i },
];

for (const file of scanFiles) {
  const rel = path.relative(root, file);
  const txt = fs.readFileSync(file, "utf8");
  for (const { label, regex } of antiNarrowingPatterns) {
    if (regex.test(txt)) {
      errors.push(`${rel}: Anti-Narrowing Guard failed — found legacy '${label}'`);
    }
  }
}

// 2c. Zero legacy domain regression, zero stale VitePress, and zero false Docusaurus references
for (const file of [
  path.join(root, "README.md"),
  ...markdownFiles,
  path.join(root, "src/styles/labour-docs.css"),
  path.join(publicDir, "llms.txt"),
  path.join(publicDir, "llms-full.txt"),
  path.join(publicDir, "agent-manifest.json"),
  path.join(publicDir, "robots.txt"),
]) {
  const rel = path.relative(root, file);
  const txt = fs.readFileSync(file, "utf8");
  if (/labourlens\.pages\.dev/i.test(txt)) {
    errors.push(`${rel}: legacy domain 'labourlens.pages.dev' found (use '${SITE_ORIGIN}')`);
  }
  if (/vitepress|docs\/\.vitepress|docs\/public/i.test(txt)) {
    errors.push(`${rel}: stale VitePress reference found`);
  }
  if (/\bdocusaurus\b/i.test(txt)) {
    errors.push(`${rel}: false 'Docusaurus' reference found (OLMSP portal is not Docusaurus)`);
  }
}

// 2d. Keep public README focused on product/audience value (no internal build-tooling bloat)
const readmeTxt = readText("README.md");
for (const { label, regex } of [
  { label: "Starlight/Astro framework marketing", regex: /\b(?:Astro|Starlight)\b/i },
  { label: "Allure internal CI suite", regex: /\bAllure\b/i },
  { label: "Option B internal migration label", regex: /\bOption B\b/i },
]) {
  if (regex.test(readmeTxt)) {
    errors.push(`README.md: contains internal docs-tooling detail '${label}' (keep public README reader-first)`);
  }
}

// 3. Guard against contradictory/stale export endpoint paths
const exportDriftPatterns = [
  { label: "/og/reports/ (use /og/research/{slug}.png)", regex: /\/og\/reports\// },
  { label: "/agent/*.md (use /api/v1/agent/*)", regex: /(?<!\/api\/v1)\/agent\// },
  { label: "GET /rss (use /feed.xml or /feed/*.xml)", regex: /\bGET \/rss\b/ },
];

for (const file of [...markdownFiles, path.join(publicDir, "llms.txt"), path.join(publicDir, "llms-full.txt")]) {
  const rel = path.relative(root, file);
  const txt = fs.readFileSync(file, "utf8");
  for (const { label, regex } of exportDriftPatterns) {
    if (regex.test(txt)) {
      errors.push(`${rel}: inconsistent export endpoint '${label}'`);
    }
  }
}

// 4. Verify navigation sync: src/data/sidebar.ts <-> src/data/site-map.mjs <-> src/content/docs/
const sidebarTxt = readText("src/data/sidebar.ts");
const sidebarSlugs = [...sidebarTxt.matchAll(/slug:\s*['"]([^'"]+)['"]/g)].map((m) => `/${m[1]}`);
const enMapLinks = EN_SECTIONS.flatMap((s) => s.items.map((i) => i.link));
const ruMapLinks = RU_SECTIONS.flatMap((s) => s.items.map((i) => i.link));

if (JSON.stringify(sidebarSlugs) !== JSON.stringify(enMapLinks)) {
  errors.push("Navigation drift: src/data/sidebar.ts slugs do not match EN_SECTIONS in src/data/site-map.mjs");
}
const expectedRuFromEn = enMapLinks.map((l) => `/ru${l}`);
if (JSON.stringify(ruMapLinks) !== JSON.stringify(expectedRuFromEn)) {
  errors.push("Navigation drift: RU_SECTIONS in src/data/site-map.mjs does not match EN_SECTIONS");
}
const expectedRouteCount = (enMapLinks.length + 1) * 2;
if (markdownFiles.length !== expectedRouteCount) {
  errors.push(`Content inventory mismatch: found ${markdownFiles.length} markdown files in src/content/docs/, expected ${expectedRouteCount} from src/data/site-map.mjs`);
}

// 5. Build heading anchor map for all 54 routes and verify all links (sidebar, llms, markdown, LinkCard, anchors)
const routeToSlugs = new Map();
for (const full of markdownFiles) {
  const rel = path.relative(docsDir, full).replace(/\.(md|mdx)$/, "");
  const route = rel === "index" ? "/" : rel === "ru/index" ? "/ru/" : `/${rel}`;
  const raw = fs.readFileSync(full, "utf8");
  const body = raw.replace(/^---[\s\S]*?---\n?/, "");
  const slugs = new Set();
  const seen = new Map();
  let inFence = false;
  for (const line of body.split("\n")) {
    if (/^```/.test(line.trim())) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const hm = line.match(/^(#{1,6})\s+(.+)$/);
    if (hm) {
      if (hm[1] === "#") {
        errors.push(`${path.relative(root, full)}: body contains duplicate top-level '# ' H1 heading (use frontmatter title)`);
      }
      const base = slugifyHeading(hm[2]);
      const count = seen.get(base) || 0;
      seen.set(base, count + 1);
      slugs.add(count === 0 ? base : `${base}-${count}`);
    }
  }
  routeToSlugs.set(route, slugs);
}

function verifyDocLink(file, rawLink, selfRoute = null) {
  let link = rawLink;
  if (link.startsWith(SITE_ORIGIN)) {
    link = link.slice(SITE_ORIGIN.length) || "/";
  }
  if (link.startsWith("#")) {
    if (selfRoute && !routeToSlugs.get(selfRoute)?.has(link.slice(1))) {
      errors.push(`${file}: broken same-page anchor '${rawLink}'`);
    }
    return;
  }
  if (!link.startsWith("/")) return;

  const [pathPart, anchor] = link.split("#");
  if (pathPart.endsWith("/") && pathPart !== "/" && pathPart !== "/ru/") {
    errors.push(`${file}: internal link '${rawLink}' must not have a trailing slash`);
  }
  if (pathPart.endsWith(".html") || pathPart.endsWith(".md")) {
    errors.push(`${file}: internal link '${rawLink}' must not include .html or .md extension`);
  }

  const normalizedRoute = pathPart === "/" || pathPart === "/ru/" ? pathPart : pathPart.replace(/\/$/, "");
  const clean = normalizedRoute.replace(/^\/+/, "");
  const pubExists = clean.length > 0 && fs.existsSync(path.join(publicDir, clean));
  if (!routeToSlugs.has(normalizedRoute) && !pubExists) {
    errors.push(`${file}: broken doc link '${rawLink}'`);
    return;
  }
  if (anchor && routeToSlugs.has(normalizedRoute) && !routeToSlugs.get(normalizedRoute).has(anchor)) {
    errors.push(`${file}: broken anchor '#${anchor}' on target '${normalizedRoute}'`);
  }
}

const linkSources = [
  { file: "src/data/sidebar.ts", regex: /link:\s*['"](\/[^'"]+)['"]/g },
  { file: "src/data/sidebar.ts", regex: /slug:\s*['"]([^'"]+)['"]/g, prefix: "/" },
  { file: "public/llms.txt", regex: /\]\(((?:https:\/\/labourlens\.artanovskaya\.com)?\/[^)]+)\)/g },
  { file: "public/llms-full.txt", regex: /(?:^|[\s(])((?:https:\/\/labourlens\.artanovskaya\.com)?\/(?:guide|developers|ru)\/[a-z0-9-]+)/g },
];

for (const { file, regex, prefix = "" } of linkSources) {
  const txt = readText(file);
  for (const match of txt.matchAll(regex)) {
    verifyDocLink(file, `${prefix}${match[1]}`);
  }
}

// 6. Verify 100% bidirectional EN <-> RU parity (file presence, extensions, heading & code-fence structure)
const enRootExists = fs.existsSync(path.join(docsDir, "index.mdx")) || fs.existsSync(path.join(docsDir, "index.md"));
const ruRootExists = fs.existsSync(path.join(docsDir, "ru/index.mdx")) || fs.existsSync(path.join(docsDir, "ru/index.md"));
if (!enRootExists || !ruRootExists) {
  errors.push("EN<->RU parity: missing root index.mdx or ru/index.mdx in src/content/docs/");
}

for (const section of ["guide", "developers"]) {
  const enFiles = fs.readdirSync(path.join(docsDir, section)).filter((f) => f.endsWith(".md") || f.endsWith(".mdx")).sort();
  const ruFiles = fs.readdirSync(path.join(docsDir, "ru", section)).filter((f) => f.endsWith(".md") || f.endsWith(".mdx")).sort();
  const enStems = enFiles.map((f) => f.replace(/\.(md|mdx)$/, ""));
  const ruStems = ruFiles.map((f) => f.replace(/\.(md|mdx)$/, ""));

  for (const stem of enStems) {
    if (!ruStems.includes(stem)) {
      errors.push(`EN->RU parity: missing src/content/docs/ru/${section}/${stem}.{md,mdx}`);
    }
  }
  for (const stem of ruStems) {
    if (!enStems.includes(stem)) {
      errors.push(`RU->EN parity: orphan src/content/docs/ru/${section}/${stem}.{md,mdx} has no EN counterpart`);
    }
  }
}

for (const enLink of ["/", ...enMapLinks]) {
  const enRel = enLink === "/" ? "index" : enLink.slice(1);
  const ruRel = enLink === "/" ? "ru/index" : `ru/${enLink.slice(1)}`;
  const enFile = fs.existsSync(path.join(docsDir, `${enRel}.mdx`))
    ? path.join(docsDir, `${enRel}.mdx`)
    : path.join(docsDir, `${enRel}.md`);
  const ruFile = fs.existsSync(path.join(docsDir, `${ruRel}.mdx`))
    ? path.join(docsDir, `${ruRel}.mdx`)
    : path.join(docsDir, `${ruRel}.md`);

  if (fs.existsSync(enFile) && fs.existsSync(ruFile)) {
    if (path.extname(enFile) !== path.extname(ruFile)) {
      errors.push(`EN<->RU parity: extension mismatch for '${enLink}' (${path.extname(enFile)} vs ${path.extname(ruFile)})`);
    }
    const enTxt = fs.readFileSync(enFile, "utf8");
    const ruTxt = fs.readFileSync(ruFile, "utf8");
    const countH = (t) => t.replace(/```[\s\S]*?```/g, "").split("\n").filter((l) => /^#{2,4}\s/.test(l)).length;
    const countFence = (t) => (t.match(/^```/gm) || []).length / 2;
    if (countH(enTxt) !== countH(ruTxt)) {
      errors.push(`EN<->RU structural parity: heading count mismatch on '${enLink}' (EN=${countH(enTxt)}, RU=${countH(ruTxt)})`);
    }
    if (countFence(enTxt) !== countFence(ruTxt)) {
      errors.push(`EN<->RU structural parity: code-block count mismatch on '${enLink}' (EN=${countFence(enTxt)}, RU=${countFence(ruTxt)})`);
    }
  }
}

// 7. Verify frontmatter SEO description, all internal/anchor links, and zero cross-locale links across all 54 Starlight files
for (const full of markdownFiles) {
  const rel = path.relative(root, full);
  const docRel = path.relative(docsDir, full).replace(/\.(md|mdx)$/, "");
  const selfRoute = docRel === "index" ? "/" : docRel === "ru/index" ? "/ru/" : `/${docRel}`;
  const txt = fs.readFileSync(full, "utf8");
  const isRu = rel.startsWith("src/content/docs/ru/");

  const fmMatch = txt.match(/^---\n([\s\S]*?)\n---/);
  let parsedFm = null;
  if (!fmMatch) {
    errors.push(`${rel}: missing YAML frontmatter`);
  } else {
    try {
      parsedFm = YAML.parse(fmMatch[1]);
    } catch (err) {
      errors.push(`${rel}: invalid YAML frontmatter (${err.message})`);
    }
  }
  const descValue = typeof parsedFm?.description === "string" ? parsedFm.description.trim() : "";
  if (descValue.length < 120 || descValue.length > 160) {
    errors.push(`${rel}: frontmatter 'description' must be 120–160 chars for optimal SERP display (got ${descValue.length})`);
  }

  const bodyNoFences = txt.replace(/^---[\s\S]*?---\n?/, "").replace(/```[\s\S]*?```/g, "");
  for (const m of bodyNoFences.matchAll(/\[[^\]]+\]\(([^)\s]+)\)/g)) {
    const href = m[1];
    if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:")) continue;
    if (!href.startsWith("/") && !href.startsWith("#")) {
      errors.push(`${rel}: relative non-root link '${href}' is disallowed (use root-relative '/...')`);
      continue;
    }
    verifyDocLink(rel, href, selfRoute);
    if (href.startsWith("/") && !href.startsWith("/llms") && !href.startsWith("/agent-manifest")) {
      const pathPart = href.split("#")[0];
      if (isRu && pathPart !== "/ru/" && !pathPart.startsWith("/ru/")) {
        errors.push(`${rel}: cross-locale RU->EN doc link '${href}'`);
      }
      if (!isRu && (pathPart === "/ru/" || pathPart.startsWith("/ru/"))) {
        errors.push(`${rel}: cross-locale EN->RU doc link '${href}'`);
      }
    }
  }

  for (const m of bodyNoFences.matchAll(/<LinkCard\b[^>]*\bhref=["'](\/[^"']+)["']/g)) {
    const href = m[1];
    verifyDocLink(rel, href, selfRoute);
    if (isRu && !href.startsWith("/ru/")) {
      errors.push(`${rel}: cross-locale RU->EN LinkCard href '${href}'`);
    }
    if (!isRu && href.startsWith("/ru/")) {
      errors.push(`${rel}: cross-locale EN->RU LinkCard href '${href}'`);
    }
  }
}

// 8. Verify required public brand, discovery, security headers, and redirects assets exist
const requiredAssets = [
  "public/robots.txt",
  "public/_headers",
  "public/_redirects",
  "public/llms.txt",
  "public/llms-full.txt",
  "public/agent-manifest.json",
  "public/favicon.ico",
  "public/favicon-16x16.png",
  "public/favicon-32x32.png",
  "public/apple-touch-icon.png",
  "public/og-labourlens-docs.png",
];
for (const asset of requiredAssets) {
  if (!fs.existsSync(path.join(root, asset))) {
    errors.push(`Missing required public asset: ${asset}`);
  }
}

// 9. Verify public/llms.txt, llms-full.txt, and agent-manifest.json match auto-generated output
if (readText("public/llms.txt") !== buildLlmsTxt()) {
  errors.push("public/llms.txt: out of sync with src/data/site-map.mjs or Starlight page descriptions (run 'npm run docs:llms')");
}
if (readText("public/llms-full.txt") !== buildLlmsFullTxt()) {
  errors.push("public/llms-full.txt: out of sync with src/data/site-map.mjs or Starlight EN docs content (run 'npm run docs:llms')");
}
if (!fs.existsSync(path.join(root, "public/agent-manifest.json")) || readText("public/agent-manifest.json") !== buildAgentManifest()) {
  errors.push("public/agent-manifest.json: missing or out of sync with scripts/generate-llms.mjs (run 'npm run docs:llms')");
} else {
  try {
    const parsed = JSON.parse(readText("public/agent-manifest.json"));
    if (!Array.isArray(parsed?.discourse_blueprint?.categories) || parsed.discourse_blueprint.categories.length !== 6) {
      errors.push("public/agent-manifest.json: discourse_blueprint.categories must contain all 6 canonical categories");
    }
    if (parsed?.core_ingestion_architecture?.live_methods_count !== 12 || parsed?.core_ingestion_architecture?.universal_connector_families?.length !== 8) {
      errors.push("public/agent-manifest.json: core_ingestion_architecture must declare 12 live methods and 8 universal connector families");
    }
    if (!Array.isArray(parsed?.idea_lifecycle_pipeline?.stages) || parsed.idea_lifecycle_pipeline.stages.length !== 7) {
      errors.push("public/agent-manifest.json: idea_lifecycle_pipeline.stages must contain all 7 levels (L0..L6)");
    }
    const weightSum = (parsed?.idea_scoring_weights_v1?.criteria || []).reduce((acc, c) => acc + (c?.weight || 0), 0);
    if (weightSum !== 100) {
      errors.push(`public/agent-manifest.json: idea_scoring_weights_v1 criteria weights must sum to 100 (got ${weightSum})`);
    }
    if (parsed?.open_standard_spec?.acronym !== "OLMSP") {
      errors.push(`public/agent-manifest.json: open_standard_spec.acronym must be 'OLMSP' (got '${parsed?.open_standard_spec?.acronym}')`);
    }
    if (parsed?.open_standard_spec?.spec_docs_url !== "https://olmsp.artanovskaya.com") {
      errors.push(`public/agent-manifest.json: open_standard_spec.spec_docs_url must be 'https://olmsp.artanovskaya.com'`);
    }
    if (parsed?.open_standard_spec?.spec_repo !== "https://github.com/OLMSP/OLMSP") {
      errors.push(`public/agent-manifest.json: open_standard_spec.spec_repo must be 'https://github.com/OLMSP/OLMSP'`);
    }
    if (parsed?.official_urls?.olmsp_docs !== "https://olmsp.artanovskaya.com/") {
      errors.push(`public/agent-manifest.json: official_urls.olmsp_docs must be 'https://olmsp.artanovskaya.com/'`);
    }
  } catch (err) {
    errors.push(`public/agent-manifest.json: invalid JSON (${err.message})`);
  }
}

if (errors.length > 0) {
  console.error("docs:check FAILED:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log(
  `docs:check PASSED (${scanFiles.length} files verified, 3-way nav sync, 100% EN<->RU structural parity, ${markdownFiles.length} SEO descriptions, all internal/anchor links valid, _headers/_redirects present, llms/manifest synced, zero leaks).`
);
