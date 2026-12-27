import fs from "node:fs";
import path from "node:path";
import { EN_SECTIONS, LIVE_APP_URL, SITE_URL } from "../docs/.vitepress/site-map.mjs";

const root = process.cwd();
const docsDir = path.join(root, "docs");
const llmsPath = path.join(docsDir, "public/llms.txt");
const llmsFullPath = path.join(docsDir, "public/llms-full.txt");

function readMarkdownPage(routeLink) {
  const clean = routeLink.replace(/^\/+/, "").replace(/\/$/, "");
  const mdPath = path.join(docsDir, `${clean}.md`);
  if (!fs.existsSync(mdPath)) {
    throw new Error(`Missing markdown file for route '${routeLink}': ${path.relative(root, mdPath)}`);
  }
  const raw = fs.readFileSync(mdPath, "utf8");
  const fmMatch = raw.match(/^---\n([\s\S]*?)\n---\n*/);
  let description = "";
  let body = raw;
  if (fmMatch) {
    body = raw.slice(fmMatch[0].length);
    const descMatch = fmMatch[1].match(/^description:\s*(.+)$/m);
    if (descMatch) {
      const val = descMatch[1].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        try {
          description = val.startsWith('"') ? JSON.parse(val) : val.slice(1, -1);
        } catch {
          description = val.slice(1, -1);
        }
      } else {
        description = val;
      }
    }
  }
  return { description, body: body.trim() };
}

export function buildLlmsTxt() {
  const lines = [
    "# LabourLens Community Documentation",
    "",
    "> Real-time global labour-market intelligence: curated sources, market indices, country/industry/company/profession dossiers, grounded weekly research reports, public MCP (13 read-only tools), and free B2B Data API.",
    "",
    `- Live app: ${LIVE_APP_URL}/`,
    `- Docs portal (EN): ${SITE_URL}/`,
    `- Docs portal (RU): ${SITE_URL}/ru/`,
    `- Extended LLM context: ${SITE_URL}/llms-full.txt`,
  ];

  for (const section of EN_SECTIONS) {
    lines.push("", `## ${section.text}`);
    for (const item of section.items) {
      const { description } = readMarkdownPage(item.link);
      const url = `${SITE_URL}${item.link}`;
      lines.push(description ? `- [${item.text}](${url}): ${description}` : `- [${item.text}](${url})`);
    }
  }

  lines.push("");
  return lines.join("\n");
}

export function buildLlmsFullTxt() {
  const blocks = [
    [
      "# LabourLens — Full Public Documentation Context",
      "",
      "> Complete self-contained English documentation corpus for LabourLens by Artanovskaya.",
      `> Live app: ${LIVE_APP_URL}/`,
      `> Docs portal: ${SITE_URL}/`,
      `> Compact index: ${SITE_URL}/llms.txt`,
      `> Public MCP endpoint: POST ${LIVE_APP_URL}/api/mcp (13 read-only tools)`,
      `> Public Data API plans: ${LIVE_APP_URL}/api/data/v1/plans`,
    ].join("\n"),
  ];

  for (const section of EN_SECTIONS) {
    for (const item of section.items) {
      const { body } = readMarkdownPage(item.link);
      const canonicalUrl = `${SITE_URL}${item.link}`;
      blocks.push(
        [
          "---",
          "",
          `<!-- Section: ${section.text} | Source: ${canonicalUrl} -->`,
          `Source URL: ${canonicalUrl}`,
          "",
          body,
        ].join("\n")
      );
    }
  }

  return blocks.join("\n\n") + "\n";
}

const isCli =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);

if (isCli) {
  const checkOnly = process.argv.includes("--check");
  const generatedLlms = buildLlmsTxt();
  const generatedFull = buildLlmsFullTxt();

  if (checkOnly) {
    const diffs = [];
    const currentLlms = fs.existsSync(llmsPath) ? fs.readFileSync(llmsPath, "utf8") : "";
    const currentFull = fs.existsSync(llmsFullPath) ? fs.readFileSync(llmsFullPath, "utf8") : "";
    if (currentLlms !== generatedLlms) diffs.push("docs/public/llms.txt");
    if (currentFull !== generatedFull) diffs.push("docs/public/llms-full.txt");

    if (diffs.length > 0) {
      console.error(
        `llms:check FAILED: ${diffs.join(", ")} out of sync with site-map.mjs or docs markdown. Run 'npm run docs:llms' to regenerate.`
      );
      process.exit(1);
    }
    console.log(
      "llms:check PASSED (docs/public/llms.txt and docs/public/llms-full.txt are in sync with site-map.mjs and docs)."
    );
  } else {
    fs.writeFileSync(llmsPath, generatedLlms, "utf8");
    fs.writeFileSync(llmsFullPath, generatedFull, "utf8");
    const linkCount = EN_SECTIONS.reduce((acc, s) => acc + s.items.length, 0);
    const fullKb = (Buffer.byteLength(generatedFull, "utf8") / 1024).toFixed(1);
    console.log(
      `Generated docs/public/llms.txt (${linkCount} links) and docs/public/llms-full.txt (${fullKb} KB full corpus).`
    );
  }
}
