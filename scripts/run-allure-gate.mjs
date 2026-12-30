import { spawnSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const RESULTS_DIR = path.join(ROOT, "allure-results");

const SUITES = [
  {
    name: "llms.txt, llms-full.txt & agent-manifest.json sync check (docs:llms:check)",
    fullName: "docs.gate.llms",
    epic: "Community Docs Quality",
    feature: "AI Discovery",
    story: "docs:llms:check",
    cmd: "npm",
    args: ["run", "docs:llms:check"],
  },
  {
    name: "Static security, link, nav, llms.txt & EN/RU parity gate (docs:check)",
    fullName: "docs.gate.check",
    epic: "Community Docs Quality",
    feature: "Security & Parity",
    story: "docs:check",
    cmd: "npm",
    args: ["run", "docs:check"],
  },
  {
    name: "54-page semantic AST & frontmatter inventory audit (audit-markdown-ast)",
    fullName: "docs.gate.ast-audit",
    epic: "Community Docs Quality",
    feature: "AST & Frontmatter Integrity",
    story: "audit-markdown-ast",
    cmd: "node",
    args: ["scripts/audit-markdown-ast.mjs"],
  },
  {
    name: "29-case AST & inventory mutation suite (test-ast-mutations)",
    fullName: "docs.gate.ast-mutations",
    epic: "Community Docs Quality",
    feature: "AST & Frontmatter Mutation Testing",
    story: "test-ast-mutations",
    cmd: "node",
    args: ["scripts/test-ast-mutations.mjs"],
  },
  {
    name: "Astro Starlight SSG build & Option B postbuild (build)",
    fullName: "docs.gate.build",
    epic: "Community Docs Quality",
    feature: "Build",
    story: "build",
    cmd: "npm",
    args: ["run", "build"],
  },
  {
    name: "Live preview HTTP 200, Pagefind, SEO & zero-leak smoke test (docs:smoke)",
    fullName: "docs.gate.smoke",
    epic: "Community Docs Quality",
    feature: "Runtime Smoke",
    story: "docs:smoke",
    cmd: "npm",
    args: ["run", "docs:smoke"],
  },
];

rmSync(RESULTS_DIR, { recursive: true, force: true });
mkdirSync(RESULTS_DIR, { recursive: true });

let failed = 0;

for (const suite of SUITES) {
  const start = Date.now();
  const res = spawnSync(suite.cmd, suite.args, {
    cwd: ROOT,
    encoding: "utf8",
    stdio: "pipe",
  });
  const stop = Date.now();
  const passed = res.status === 0;
  if (!passed) failed++;

  const uuid = randomUUID();
  const historyId = createHash("md5").update(suite.fullName).digest("hex");
  const combined = `${res.stdout ?? ""}\n${res.stderr ?? ""}`.trim();
  const attachFile = `${uuid}-output.txt`;
  writeFileSync(path.join(RESULTS_DIR, attachFile), combined, "utf8");

  const result = {
    uuid,
    historyId,
    name: suite.name,
    fullName: suite.fullName,
    status: passed ? "passed" : "failed",
    stage: "finished",
    start,
    stop,
    statusDetails: passed ? {} : { message: `Exit code ${res.status}`, trace: combined.slice(-2000) },
    labels: [
      { name: "epic", value: suite.epic },
      { name: "feature", value: suite.feature },
      { name: "story", value: suite.story },
    ],
    attachments: [{ name: "console-output", source: attachFile, type: "text/plain" }],
  };
  writeFileSync(path.join(RESULTS_DIR, `${uuid}-result.json`), JSON.stringify(result, null, 2), "utf8");
  console.log(`[${passed ? "PASS" : "FAIL"}] ${suite.name} (${stop - start}ms)`);
  if (!passed) console.error(combined);
}

const gen = spawnSync("npx", ["allure", "generate", "allure-results", "--config", "allurerc.mjs", "--output", "allure-report", "--clean"], {
  cwd: ROOT,
  stdio: "inherit",
});
if (gen.status !== 0) process.exit(gen.status ?? 1);

const gate = spawnSync("npx", ["allure", "quality-gate", "allure-results", "--config", "allurerc.mjs", "--max-failures", "0"], {
  cwd: ROOT,
  stdio: "inherit",
});
process.exit(failed > 0 ? 1 : (gate.status ?? 0));
