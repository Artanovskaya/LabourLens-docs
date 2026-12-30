import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  is404Route,
  isSafeInternalPath,
  localizedHref,
  normalizeHref,
  normalizePathname,
  toBasePath,
} from "../src/lib/routing.mjs";
import { EN_SECTIONS, RU_SECTIONS, SITE_URL } from "../src/data/site-map.mjs";
import {
  buildAgentManifest,
  buildLlmsFullTxt,
  buildLlmsTxt,
  toPlainMarkdown,
} from "./generate-llms.mjs";
import { resolveDistFile } from "./smoke-docs.mjs";

test("normalizePathname normalizes root, Option B /ru/, .html, and trailing slashes", () => {
  assert.equal(normalizePathname(""), "/");
  assert.equal(normalizePathname("/"), "/");
  assert.equal(normalizePathname("/index.html"), "/");
  assert.equal(normalizePathname("/ru"), "/ru/");
  assert.equal(normalizePathname("/ru/"), "/ru/");
  assert.equal(normalizePathname("/ru.html"), "/ru/");
  assert.equal(normalizePathname("/ru/index.html"), "/ru/");
  assert.equal(normalizePathname("/guide/overview"), "/guide/overview");
  assert.equal(normalizePathname("/guide/overview/"), "/guide/overview");
  assert.equal(normalizePathname("/guide/overview.html"), "/guide/overview");
  assert.equal(normalizePathname("/ru/guide/overview/"), "/ru/guide/overview");
  assert.equal(normalizePathname("/ru/guide/overview.html"), "/ru/guide/overview");
  assert.equal(normalizePathname("/guide/overview?utm=1#intro"), "/guide/overview");
  assert.equal(normalizePathname("/404.html"), "/404");
});

test("normalizeHref preserves external/hash links and localizes RU internal routes", () => {
  assert.equal(normalizeHref("https://career.artanovskaya.com/", true), "https://career.artanovskaya.com/");
  assert.equal(normalizeHref("mailto:info@example.org", true), "mailto:info@example.org");
  assert.equal(normalizeHref("#section-1", true), "#section-1");
  assert.equal(normalizeHref("/guide/overview/", false), "/guide/overview");
  assert.equal(normalizeHref("/guide/overview.html", true), "/ru/guide/overview");
  assert.equal(normalizeHref("/developers/mcp-guide#tools", true), "/ru/developers/mcp-guide#tools");
  assert.equal(normalizeHref("/ru/guide/overview/", true), "/ru/guide/overview");
});

test("is404Route detects 404 paths and Starlight entry IDs accurately", () => {
  assert.equal(is404Route("/404"), true);
  assert.equal(is404Route("/404.html"), true);
  assert.equal(is404Route("/ru/404"), true);
  assert.equal(is404Route("/anything", "404"), true);
  assert.equal(is404Route("/guide/overview", "guide/overview"), false);
  assert.equal(is404Route("/ru/", "ru/index"), false);
});

test("LanguageSelect toBasePath and localizedHref never generate dead /ru/404 routes", () => {
  assert.equal(toBasePath("/"), "/");
  assert.equal(toBasePath("/ru/"), "/");
  assert.equal(toBasePath("/ru"), "/");
  assert.equal(toBasePath("/guide/overview/"), "/guide/overview");
  assert.equal(toBasePath("/ru/guide/overview.html"), "/guide/overview");
  assert.equal(toBasePath("/404"), "/");
  assert.equal(toBasePath("/404.html"), "/");
  assert.equal(toBasePath("/ru/404"), "/");

  assert.equal(localizedHref("root", "/"), "/");
  assert.equal(localizedHref("ru", "/"), "/ru/");
  assert.equal(localizedHref("root", "/ru/guide/overview"), "/guide/overview");
  assert.equal(localizedHref("ru", "/guide/overview"), "/ru/guide/overview");
  assert.equal(localizedHref("root", "/404"), "/");
  assert.equal(localizedHref("ru", "/404"), "/ru/");
});

test("isSafeInternalPath blocks protocol-relative, external, and scheme-injection URLs", () => {
  assert.equal(isSafeInternalPath("/"), true);
  assert.equal(isSafeInternalPath("/ru/"), true);
  assert.equal(isSafeInternalPath("/guide/overview"), true);

  assert.equal(isSafeInternalPath("//evil.example/phish"), false);
  assert.equal(isSafeInternalPath("https://evil.example"), false);
  assert.equal(isSafeInternalPath("javascript:alert(1)"), false);
  assert.equal(isSafeInternalPath("/\\evil.example"), false);
  assert.equal(isSafeInternalPath("/guide/\nHeader: injected"), false);
  assert.equal(isSafeInternalPath(""), false);
});

test("toPlainMarkdown strips MDX imports, Tabs, and Starlight admonitions cleanly", () => {
  const mdx = [
    "import { Tabs, TabItem } from '@astrojs/starlight/components';",
    "",
    "<Tabs>",
    '<TabItem label="Claude">',
    "Run MCP init.",
    "</TabItem>",
    "</Tabs>",
    "",
    ":::note[Read Only]",
    "All tools are read-only.",
    ":::",
  ].join("\n");

  const plain = toPlainMarkdown(mdx);
  assert.equal(plain.includes("import {"), false);
  assert.equal(plain.includes("<Tabs>"), false);
  assert.equal(plain.includes("**Claude**"), true);
  assert.equal(plain.includes("> **NOTE — Read Only:**"), true);
  assert.equal(plain.includes("All tools are read-only."), true);
});

test("generate-llms outputs valid, leak-free manifest and complete EN route coverage", () => {
  const manifest = JSON.parse(buildAgentManifest());
  const llmsTxt = buildLlmsTxt();
  const llmsFull = buildLlmsFullTxt();

  assert.equal(manifest.open_standard_spec.acronym, "OLMSP");
  assert.equal(manifest.discourse_blueprint.categories.length, 6);
  assert.equal(manifest.idea_lifecycle_pipeline.stages.length, 7);
  assert.equal(
    manifest.idea_scoring_weights_v1.criteria.reduce((s, c) => s + c.weight, 0),
    100
  );

  const expectedEnLinks = EN_SECTIONS.flatMap((s) => s.items.map((i) => i.link));
  const expectedRuLinks = RU_SECTIONS.flatMap((s) => s.items.map((i) => i.link));
  assert.equal(expectedEnLinks.length, expectedRuLinks.length);

  for (const link of expectedEnLinks) {
    const fullUrl = `${SITE_URL}${link}`;
    assert.equal(llmsTxt.includes(fullUrl), true, `Missing ${fullUrl} in llms.txt`);
    assert.equal(llmsFull.includes(`Source URL: ${fullUrl}`), true, `Missing ${fullUrl} in llms-full.txt`);
  }
  assert.equal(/labourlens\.pages\.dev/i.test(llmsTxt), false);
  assert.equal(/labourlens\.pages\.dev/i.test(llmsFull), false);
  assert.equal(/labourlens\.pages\.dev/i.test(JSON.stringify(manifest)), false);
});

test("smoke-docs resolveDistFile enforces strict directory confinement against traversal and sibling prefixes", () => {
  const tmpParent = fs.mkdtempSync(path.join(os.tmpdir(), "ll-smoke-confinement-"));
  try {
    const fakeDist = path.join(tmpParent, "dist");
    const siblingSecret = path.join(tmpParent, "dist-secret");
    fs.mkdirSync(path.join(fakeDist, "ru"), { recursive: true });
    fs.mkdirSync(siblingSecret, { recursive: true });

    fs.writeFileSync(path.join(fakeDist, "index.html"), "<h1>EN</h1>");
    fs.writeFileSync(path.join(fakeDist, "ru", "index.html"), "<h1>RU</h1>");
    fs.writeFileSync(path.join(tmpParent, "secret.txt"), "TOP_SECRET");
    fs.writeFileSync(path.join(siblingSecret, "leak.txt"), "SIBLING_SECRET");

    assert.equal(resolveDistFile("/", fakeDist), path.join(fakeDist, "index.html"));
    assert.equal(resolveDistFile("/ru/", fakeDist), path.join(fakeDist, "ru", "index.html"));
    assert.equal(resolveDistFile("/../secret.txt", fakeDist), null);
    assert.equal(resolveDistFile("/%2e%2e/secret.txt", fakeDist), null);
    assert.equal(resolveDistFile("/../dist-secret/leak.txt", fakeDist), null);
    assert.equal(resolveDistFile("/%E0%A4%A", fakeDist), null);
  } finally {
    fs.rmSync(tmpParent, { recursive: true, force: true });
  }
});

test("public/_headers and public/_redirects satisfy security and caching contracts", () => {
  const headersTxt = fs.readFileSync(path.resolve("public/_headers"), "utf8");
  assert.match(headersTxt, /Strict-Transport-Security:\s*max-age=31536000/);
  assert.match(headersTxt, /X-Content-Type-Options:\s*nosniff/);
  assert.match(headersTxt, /X-Frame-Options:\s*DENY/);
  assert.match(headersTxt, /Referrer-Policy:\s*strict-origin-when-cross-origin/);
  assert.match(headersTxt, /Permissions-Policy:/);
  assert.match(headersTxt, /Content-Security-Policy:.*'wasm-unsafe-eval'/);
  assert.match(headersTxt, /Content-Security-Policy:.*frame-ancestors 'none'/);
  assert.match(headersTxt, /\/_astro\/\*[\s\S]*Cache-Control:\s*public, max-age=31536000, immutable/);

  const redirectsTxt = fs.readFileSync(path.resolve("public/_redirects"), "utf8");
  assert.match(redirectsTxt, /^\/ru\.html\s+\/ru\/\s+301\b/m);
});
