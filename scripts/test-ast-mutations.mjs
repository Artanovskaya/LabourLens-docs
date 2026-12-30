import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { compareDocumentPair } from './audit-markdown-ast.mjs';

const outArgIdx = process.argv.indexOf('--out');
const outPath = outArgIdx !== -1 ? process.argv[outArgIdx + 1] : null;

function runAuditCli() {
  const res = spawnSync('node', ['scripts/audit-markdown-ast.mjs'], { encoding: 'utf8' });
  let parsed = null;
  try {
    parsed = JSON.parse(res.stdout);
  } catch {
    parsed = { rawStdout: res.stdout, rawStderr: res.stderr };
  }
  return { exitCode: res.status, parsed };
}

function runFileMutation(name, relPath, expectedDim, mutator) {
  const absPath = path.resolve(relPath);
  const original = fs.readFileSync(absPath, 'utf8');
  try {
    const mutated = mutator(original);
    if (mutated === original) {
      return { name, expectedDim, passed: false, reason: 'Mutator produced identical content' };
    }
    fs.writeFileSync(absPath, mutated, 'utf8');
    const { exitCode, parsed } = runAuditCli();
    const dims = (parsed?.unexplainedDiffs || []).map((d) => d.dim);
    const passed = exitCode !== 0 && dims.includes(expectedDim);
    return {
      name,
      file: relPath,
      expectedDim,
      exitCode,
      detectedDims: Array.from(new Set(dims)),
      passed,
    };
  } finally {
    fs.writeFileSync(absPath, original, 'utf8');
  }
}

const results = [];

// 1. cardgrid_title
results.push(
  runFileMutation('cardgrid_title', 'src/content/docs/index.mdx', 'cardGrid', (s) =>
    s.replace('title="Neutral Open Standard (OLMSP)"', 'title="Mutated Card Title"')
  )
);

// 2. cardgrid_description
results.push(
  runFileMutation('cardgrid_description', 'src/content/docs/ru/index.mdx', 'cardGrid', (s) =>
    s.replace('description="LabourLens — эталонная реализация №1', 'description="Изменённое описание карточки')
  )
);

// 3. cardgrid_href
results.push(
  runFileMutation('cardgrid_href', 'src/content/docs/index.mdx', 'cardGrid', (s) =>
    s.replace('href="/guide/olmsp-standard"', 'href="/guide/mutated-link"')
  )
);

// 4. table_cell
results.push(
  runFileMutation('table_cell', 'src/content/docs/guide/indices.md', 'tables', (s) =>
    s.replace('| **Hiring Momentum** |', '| **Mutated Momentum** |')
  )
);

// 5. nested_list_item
results.push(
  runFileMutation('nested_list_item', 'src/content/docs/guide/agent-protocol.md', 'lists', (s) => {
    const lines = s.split('\n');
    const idx = lines.findIndex((l) => /^\s{2,}-\s+/.test(l));
    if (idx === -1) return s;
    lines[idx] = lines[idx] + ' (mutated)';
    return lines.join('\n');
  })
);

// 6. image_alt (6a direct compareDocumentPair + 6b CLI mutation)
const syntheticSrc = `---\ndescription: "Synthetic description for testing image alt detection with more than sixty characters total."\n---\n\n# Sample Title\n\n![Original Alt](/og-labourlens-docs.png)\n`;
const syntheticTgt = `---\ntitle: Sample Title\ndescription: "Synthetic description for testing image alt detection with more than sixty characters total."\n---\n\n![Mutated Alt](/og-labourlens-docs.png)\n`;
const direct6a = compareDocumentPair(syntheticSrc, syntheticTgt, {
  rel: 'synthetic/image-alt.md',
  isSplash: false,
  hasDiscoverability: false,
});
const pass6a = direct6a.diffs.some((d) => d.dim === 'images');
const cli6b = runFileMutation('image_alt_cli', 'src/content/docs/guide/overview.md', 'images', (s) =>
  s.trimEnd() + '\n\n![Mutated Alt](/og-labourlens-docs.png)\n'
);
results.push({
  name: 'image_alt',
  expectedDim: 'images',
  direct6aPassed: pass6a,
  direct6aDims: direct6a.diffs.map((d) => d.dim),
  cli6b,
  passed: pass6a && cli6b.passed,
});

// 7. link_destination
results.push(
  runFileMutation('link_destination', 'src/content/docs/guide/overview.md', 'links', (s) =>
    s.replace('](/guide/governance)', '](/guide/mutated-destination)')
  )
);

// 8. inline_formatting (**bold** -> *bold*)
results.push(
  runFileMutation('inline_formatting', 'src/content/docs/guide/overview.md', 'inlineFormatting', (s) =>
    s.replace('**LabourLens**', '*LabourLens*')
  )
);

// Verify zero leftover modifications in src/content/docs/
execFileSync('git', ['diff', '--quiet', 'src/content/docs/']);
const cleanStatusOut = execFileSync('git', ['status', '--porcelain', '--', 'src/content/docs/'], { encoding: 'utf8' });
if (cleanStatusOut.trim().length > 0) {
  throw new Error(`Expected clean git status for src/content/docs/, got: ${cleanStatusOut}`);
}

const all8Passed = results.length === 8 && results.every((r) => r.passed);
const output = {
  totalCases: results.length,
  all8Passed,
  cleanTreeVerified: true,
  governance: {
    command: 'node scripts/test-ast-mutations.mjs',
    executionScope: 'local-cycle5-validation',
    wiredInGitHubCI: false,
    futureCiOwnership: 'Cycle 6 / C6-T1 (CF-A)',
  },
  results,
};

if (outPath) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(output, null, 2));
}

console.log(JSON.stringify(output, null, 2));
if (!all8Passed) process.exit(1);
