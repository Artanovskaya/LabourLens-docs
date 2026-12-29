import fs from "node:fs";
import path from "node:path";
import { buildAgentManifest, buildLlmsFullTxt, buildLlmsTxt } from "./generate-llms.mjs";

const root = process.cwd();
const docsDir = path.join(root, "docs");
const SITE_ORIGIN = "https://labourlens.artanovskaya.com";
const errors = [];

function readText(relPath) {
  return fs.readFileSync(path.join(root, relPath), "utf8");
}

function walkMarkdown(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".vitepress") || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMarkdown(full, out);
    else if (entry.name.endsWith(".md")) out.push(full);
  }
  return out.sort();
}

const markdownFiles = walkMarkdown(docsDir);

// 1. Verify Synced App Commit header in EN & RU roadmaps
for (const rel of ["docs/guide/roadmap.md", "docs/ru/guide/roadmap.md"]) {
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

const optionalExtraFiles = [
  ".vitepress/config.mts",
  ".vitepress/theme/index.ts",
  "docs/.vitepress/site-map.mjs",
  "docs/.vitepress/theme/index.ts",
  "docs/.vitepress/theme/custom.css",
]
  .map((rel) => path.join(root, rel))
  .filter((full) => fs.existsSync(full));

const scanFiles = [
  path.join(root, "README.md"),
  path.join(docsDir, ".vitepress/config.mts"),
  ...optionalExtraFiles,
  ...markdownFiles,
  path.join(docsDir, "public/llms.txt"),
  path.join(docsDir, "public/llms-full.txt"),
  path.join(docsDir, "public/agent-manifest.json"),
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

// 3. Guard against contradictory/stale export endpoint paths
const exportDriftPatterns = [
  { label: "/og/reports/ (use /og/research/{slug}.png)", regex: /\/og\/reports\// },
  { label: "/agent/*.md (use /api/v1/agent/*)", regex: /(?<!\/api\/v1)\/agent\// },
  { label: "GET /rss (use /feed.xml or /feed/*.xml)", regex: /\bGET \/rss\b/ },
];

for (const file of [...markdownFiles, path.join(docsDir, "public/llms.txt"), path.join(docsDir, "public/llms-full.txt")]) {
  const rel = path.relative(root, file);
  const txt = fs.readFileSync(file, "utf8");
  for (const { label, regex } of exportDriftPatterns) {
    if (regex.test(txt)) {
      errors.push(`${rel}: inconsistent export endpoint '${label}'`);
    }
  }
}

// 4. Forbid duplicate language links inside VitePress nav arrays (VitePress already renders locale switcher)
const configText = readText("docs/.vitepress/config.mts");
if (/nav:\s*\[[\s\S]*?\{\s*text:\s*"(?:English|Русский)"/m.test(configText)) {
  errors.push("docs/.vitepress/config.mts: duplicate language link found inside nav (use VitePress built-in locale switcher only)");
}

// 5. Verify all links in config.mts, llms.txt, and llms-full.txt resolve to real .md or public files
function verifyDocLink(file, rawLink) {
  let link = rawLink;
  if (link.startsWith(SITE_ORIGIN)) {
    link = link.slice(SITE_ORIGIN.length) || "/";
  }
  if (!link.startsWith("/")) return;
  if (link === "/" || link === "/ru/") return;

  const clean = link.replace(/^\/+/, "").replace(/\/$/, "");
  const mdCandidate = path.join(docsDir, `${clean}.md`);
  const indexCandidate = path.join(docsDir, clean, "index.md");
  const publicCandidate = path.join(docsDir, "public", clean);
  if (!fs.existsSync(mdCandidate) && !fs.existsSync(indexCandidate) && !fs.existsSync(publicCandidate)) {
    errors.push(`${file}: broken doc link '${rawLink}' (expected ${path.relative(root, mdCandidate)})`);
  }
}

const linkSources = [
  { file: "docs/.vitepress/config.mts", regex: /link:\s*"(\/[^"]+)"/g },
  { file: "docs/.vitepress/site-map.mjs", regex: /link:\s*"(\/[^"]+)"/g },
  { file: "docs/public/llms.txt", regex: /\]\(((?:https:\/\/labourlens\.pages\.dev)?\/[^)]+)\)/g },
  { file: "docs/public/llms-full.txt", regex: /(?:^|[\s(])((?:https:\/\/labourlens\.pages\.dev)?\/(?:guide|developers|ru)\/[a-z0-9-]+)/g },
];

for (const { file, regex } of linkSources) {
  const txt = readText(file);
  for (const match of txt.matchAll(regex)) {
    verifyDocLink(file, match[1]);
  }
}

// 6. Verify 100% bidirectional EN <-> RU parity across all /guide/ and /developers/ pages
for (const section of ["guide", "developers"]) {
  const enFiles = fs
    .readdirSync(path.join(docsDir, section))
    .filter((f) => f.endsWith(".md"))
    .sort();
  const ruFiles = fs
    .readdirSync(path.join(docsDir, "ru", section))
    .filter((f) => f.endsWith(".md"))
    .sort();

  for (const f of enFiles) {
    if (!ruFiles.includes(f)) {
      errors.push(`EN->RU parity: missing docs/ru/${section}/${f}`);
    }
  }
  for (const f of ruFiles) {
    if (!enFiles.includes(f)) {
      errors.push(`RU->EN parity: orphan docs/ru/${section}/${f} has no EN counterpart`);
    }
  }
}

// 7. Verify frontmatter SEO description and zero cross-locale links across all markdown files
for (const full of markdownFiles) {
  const rel = path.relative(root, full);
  const txt = fs.readFileSync(full, "utf8");
  const isRu = rel.startsWith("docs/ru/");

  const fmMatch = txt.match(/^---\n([\s\S]*?)\n---/);
  const descMatch = fmMatch?.[1]?.match(/^description:\s*(.+)$/m);
  const rawDesc = descMatch?.[1]?.trim() ?? "";
  const isQuotedDesc =
    (rawDesc.startsWith('"') && rawDesc.endsWith('"')) ||
    (rawDesc.startsWith("'") && rawDesc.endsWith("'"));
  if (rawDesc && !isQuotedDesc && rawDesc.includes(": ")) {
    errors.push(`${rel}: frontmatter 'description' contains an unquoted ': ' (wrap value in quotes for valid YAML)`);
  }
  const descValue = rawDesc.replace(/^["']|["']$/g, "");
  if (descValue.length < 60) {
    errors.push(`${rel}: missing or too-short frontmatter 'description' (>= 60 chars required for SEO/OG)`);
  }

  for (const m of txt.matchAll(/\[[^\]]+\]\((\/(?:guide|developers|ru\/guide|ru\/developers)\/[^)#\s]+)/g)) {
    const href = m[1];
    verifyDocLink(rel, href);
    if (isRu && !href.startsWith("/ru/")) {
      errors.push(`${rel}: cross-locale RU->EN doc link '${href}'`);
    }
    if (!isRu && href.startsWith("/ru/")) {
      errors.push(`${rel}: cross-locale EN->RU doc link '${href}'`);
    }
  }
}

// 8. Verify required public brand and discovery assets exist
const requiredAssets = [
  "docs/public/robots.txt",
  "docs/public/llms.txt",
  "docs/public/llms-full.txt",
  "docs/public/agent-manifest.json",
  "docs/public/favicon.ico",
  "docs/public/favicon-16x16.png",
  "docs/public/favicon-32x32.png",
  "docs/public/apple-touch-icon.png",
  "docs/public/og-labourlens-docs.png",
];
for (const asset of requiredAssets) {
  if (!fs.existsSync(path.join(root, asset))) {
    errors.push(`Missing required public asset: ${asset}`);
  }
}

// 9. Verify docs/public/llms.txt, llms-full.txt, and agent-manifest.json match auto-generated output
if (readText("docs/public/llms.txt") !== buildLlmsTxt()) {
  errors.push("docs/public/llms.txt: out of sync with docs/.vitepress/site-map.mjs or page descriptions (run 'npm run docs:llms')");
}
if (readText("docs/public/llms-full.txt") !== buildLlmsFullTxt()) {
  errors.push("docs/public/llms-full.txt: out of sync with docs/.vitepress/site-map.mjs or EN docs content (run 'npm run docs:llms')");
}
if (!fs.existsSync(path.join(root, "docs/public/agent-manifest.json")) || readText("docs/public/agent-manifest.json") !== buildAgentManifest()) {
  errors.push("docs/public/agent-manifest.json: missing or out of sync with scripts/generate-llms.mjs (run 'npm run docs:llms')");
} else {
  try {
    const parsed = JSON.parse(readText("docs/public/agent-manifest.json"));
    if (!Array.isArray(parsed?.discourse_blueprint?.categories) || parsed.discourse_blueprint.categories.length !== 6) {
      errors.push("docs/public/agent-manifest.json: discourse_blueprint.categories must contain all 6 canonical categories");
    }
    if (parsed?.core_ingestion_architecture?.live_methods_count !== 12 || parsed?.core_ingestion_architecture?.universal_connector_families?.length !== 8) {
      errors.push("docs/public/agent-manifest.json: core_ingestion_architecture must declare 12 live methods and 8 universal connector families");
    }
    if (!Array.isArray(parsed?.idea_lifecycle_pipeline?.stages) || parsed.idea_lifecycle_pipeline.stages.length !== 7) {
      errors.push("docs/public/agent-manifest.json: idea_lifecycle_pipeline.stages must contain all 7 levels (L0..L6)");
    }
    const weightSum = (parsed?.idea_scoring_weights_v1?.criteria || []).reduce((acc, c) => acc + (c?.weight || 0), 0);
    if (weightSum !== 100) {
      errors.push(`docs/public/agent-manifest.json: idea_scoring_weights_v1 criteria weights must sum to 100 (got ${weightSum})`);
    }
    if (parsed?.open_standard_spec?.acronym !== "OLMSP") {
      errors.push(`docs/public/agent-manifest.json: open_standard_spec.acronym must be 'OLMSP' (got '${parsed?.open_standard_spec?.acronym}')`);
    }
    if (parsed?.open_standard_spec?.spec_docs_url !== "https://olmsp.pages.dev") {
      errors.push(`docs/public/agent-manifest.json: open_standard_spec.spec_docs_url must be 'https://olmsp.pages.dev'`);
    }
    if (parsed?.open_standard_spec?.spec_repo !== "https://github.com/OLMSP/OLMSP") {
      errors.push(`docs/public/agent-manifest.json: open_standard_spec.spec_repo must be 'https://github.com/OLMSP/OLMSP'`);
    }
    if (parsed?.official_urls?.olmsp_docs !== "https://olmsp.pages.dev/") {
      errors.push(`docs/public/agent-manifest.json: official_urls.olmsp_docs must be 'https://olmsp.pages.dev/'`);
    }
  } catch (err) {
    errors.push(`docs/public/agent-manifest.json: invalid JSON (${err.message})`);
  }
}

if (errors.length > 0) {
  console.error("docs:check FAILED:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log(
  `docs:check PASSED (${scanFiles.length} files verified, 100% bidirectional EN<->RU parity, ${markdownFiles.length} SEO descriptions, llms.txt + llms-full.txt + agent-manifest.json in sync, zero broken internal links, zero cross-locale links, zero export drift, zero leaks).`
);
