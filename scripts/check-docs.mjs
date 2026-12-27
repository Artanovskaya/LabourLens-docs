import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const docsDir = path.join(root, "docs");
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
  return out;
}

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
];

const scanFiles = [
  path.join(root, "README.md"),
  path.join(docsDir, ".vitepress/config.mts"),
  ...walkMarkdown(docsDir),
  path.join(docsDir, "public/llms.txt"),
  path.join(docsDir, "public/llms-full.txt"),
];

for (const file of scanFiles) {
  const rel = path.relative(root, file);
  const txt = fs.readFileSync(file, "utf8");
  for (const { label, regex } of forbiddenPatterns) {
    if (regex.test(txt)) {
      errors.push(`${rel}: contains forbidden internal/removed reference '${label}'`);
    }
  }
}

// 3. Verify all links in config.mts, llms.txt, and llms-full.txt resolve to real .md files
const linkSources = [
  { file: "docs/.vitepress/config.mts", regex: /link:\s*"(\/[^"]+)"/g },
  { file: "docs/public/llms.txt", regex: /\]\((\/[^)]+)\)/g },
  { file: "docs/public/llms-full.txt", regex: /(?:^|[\s(])(\/(?:guide|developers|ru)\/[a-z0-9-]+)/g },
];

for (const { file, regex } of linkSources) {
  const txt = readText(file);
  for (const match of txt.matchAll(regex)) {
    const link = match[1];
    if (link === "/" || link === "/ru/") continue;
    const clean = link.replace(/^\/+/, "").replace(/\/$/, "");
    const candidate = path.join(docsDir, `${clean}.md`);
    const indexCandidate = path.join(docsDir, clean, "index.md");
    if (!fs.existsSync(candidate) && !fs.existsSync(indexCandidate)) {
      errors.push(`${file}: broken doc link '${link}' (expected ${path.relative(root, candidate)})`);
    }
  }
}

// 4. Verify EN / RU parity for all /guide/ pages and data-api.md
const enGuideFiles = fs
  .readdirSync(path.join(docsDir, "guide"))
  .filter((f) => f.endsWith(".md"))
  .sort();

for (const f of enGuideFiles) {
  const ruPath = path.join(docsDir, "ru/guide", f);
  if (!fs.existsSync(ruPath)) {
    errors.push(`EN/RU parity: missing docs/ru/guide/${f}`);
  }
}
for (const devFile of ["data-api.md", "mcp-guide.md", "exports.md"]) {
  if (!fs.existsSync(path.join(docsDir, "ru/developers", devFile))) {
    errors.push(`EN/RU parity: missing docs/ru/developers/${devFile}`);
  }
}

if (errors.length > 0) {
  console.error("docs:check FAILED:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log(`docs:check PASSED (${scanFiles.length} files verified, ${enGuideFiles.length} EN/RU guide pages in parity, zero leaks or broken links).`);
