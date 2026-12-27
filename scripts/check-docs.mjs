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

// 2. Forbid removed routes/assets across README and docs/
const forbidden = ["/admin/approvals", "og-card-default.png"];
const scanFiles = [path.join(root, "README.md"), ...walkMarkdown(docsDir), path.join(docsDir, "public/llms.txt"), path.join(docsDir, "public/llms-full.txt")];
for (const file of scanFiles) {
  const rel = path.relative(root, file);
  if (rel === "docs/developers/docs-governance.md") continue;
  const txt = fs.readFileSync(file, "utf8");
  for (const term of forbidden) {
    if (txt.includes(term)) {
      errors.push(`${rel}: contains removed reference '${term}'`);
    }
  }
}

// 3. Verify all sidebar links in config.mts and llms.txt resolve to real .md files
const linkSources = [
  { file: "docs/.vitepress/config.mts", regex: /link:\s*"(\/[^"]+)"/g },
  { file: "docs/public/llms.txt", regex: /\]\((\/[^)]+)\)/g },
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

if (errors.length > 0) {
  console.error("docs:check FAILED:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log(`docs:check PASSED (${scanFiles.length} files verified, zero broken links or stale references).`);
