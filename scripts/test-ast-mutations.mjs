import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import {
  compareDocumentPair,
  validateFrontmatterInventory,
  FRONTMATTER_SEMANTIC_MAPPING,
} from './audit-markdown-ast.mjs';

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

function runFileMutation(name, relPath, expectedDim, mutator, expectedExtraDim = null) {
  const absPath = path.resolve(relPath);
  const original = fs.readFileSync(absPath, 'utf8');
  try {
    const mutated = mutator(original);
    if (mutated === original) {
      return { name, expectedDim, passed: false, reason: 'Mutator produced identical content' };
    }
    fs.writeFileSync(absPath, mutated, 'utf8');
    const { exitCode, parsed } = runAuditCli();
    const dims = Array.from(new Set((parsed?.unexplainedDiffs || []).map((d) => d.dim)));
    const hasExpected = dims.includes(expectedDim) && (!expectedExtraDim || dims.includes(expectedExtraDim));
    const passed = exitCode !== 0 && hasExpected;
    return {
      name,
      file: relPath,
      expectedDim,
      ...(expectedExtraDim ? { expectedExtraDim } : {}),
      exitCode,
      detectedDims: dims,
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

// ---------------------------------------------------------------------------
// Deterministic Frontmatter Negative Suite (11 cases)
// ---------------------------------------------------------------------------
const baseOverviewSrc = fs.readFileSync('docs/guide/overview.md', 'utf8');
const baseOverviewTgt = fs.readFileSync('src/content/docs/guide/overview.md', 'utf8');
const baseIndexSrc = fs.readFileSync('docs/index.md', 'utf8');
const baseIndexTgt = fs.readFileSync('src/content/docs/index.mdx', 'utf8');

const fmNegResults = [];

// FM-1. missing_source_description (in-memory)
{
  const mutSrc = baseOverviewSrc.replace(/^description:.*\n/m, '');
  const cmp = compareDocumentPair(mutSrc, baseOverviewTgt, {
    rel: 'guide/overview.md',
    isSplash: false,
    hasDiscoverability: true,
  });
  const dims = cmp.diffs.map((d) => d.dim);
  const failedChecks = cmp.diffs.flatMap((d) => d.failedChecks || []);
  fmNegResults.push({
    name: 'missing_source_description',
    mode: 'in-memory',
    frontmatterValid: cmp.counts.frontmatterValid,
    detectedDims: Array.from(new Set(dims)),
    failedChecks,
    passed:
      cmp.counts.frontmatterValid === false &&
      dims.includes('frontmatter') &&
      (failedChecks.includes('descriptionValid') || failedChecks.includes('exactSourceKeys')),
  });
}

// FM-2. missing_target_title (CLI file mutation)
fmNegResults.push(
  runFileMutation('missing_target_title', 'src/content/docs/guide/overview.md', 'frontmatter', (s) =>
    s.replace(/^title:.*\n/m, '')
  )
);

// FM-3. missing_splash_hero_tagline_both_undefined (in-memory undefined === undefined check)
{
  const mutSrc = baseIndexSrc.replace(/^  tagline:.*\n/m, '');
  const mutTgt = baseIndexTgt.replace(/^  tagline:.*\n/m, '');
  const cmp = compareDocumentPair(mutSrc, mutTgt, {
    rel: 'index.md',
    isSplash: true,
    hasDiscoverability: false,
  });
  const dims = cmp.diffs.map((d) => d.dim);
  const failedChecks = cmp.diffs.flatMap((d) => d.failedChecks || []);
  fmNegResults.push({
    name: 'missing_splash_hero_tagline_both_undefined',
    mode: 'in-memory',
    frontmatterValid: cmp.counts.frontmatterValid,
    detectedDims: Array.from(new Set(dims)),
    failedChecks,
    passed:
      cmp.counts.frontmatterValid === false &&
      dims.includes('frontmatter') &&
      failedChecks.includes('heroTaglineValid'),
  });
}

// FM-4. missing_splash_hero_tagline_target (CLI file mutation)
fmNegResults.push(
  runFileMutation('missing_splash_hero_tagline_target', 'src/content/docs/index.mdx', 'frontmatter', (s) =>
    s.replace(/^  tagline:.*\n/m, '')
  )
);

// FM-5. missing_splash_hero_action (CLI file mutation + in-memory empty actions)
{
  const cliAction = runFileMutation('missing_splash_hero_action', 'src/content/docs/index.mdx', 'frontmatter', (s) =>
    s.replace(/    - text: Open LabourLens App\n      link: https:\/\/career\.artanovskaya\.com\/\n      variant: secondary\n/, '')
  );
  const mutSrcEmpty = baseIndexSrc.replace(/  actions:[\s\S]*?(?=\nfeatures:)/, '  actions: []\n');
  const mutTgtEmpty = baseIndexTgt.replace(/  actions:[\s\S]*?(?=\n---)/, '  actions: []');
  const cmpEmpty = compareDocumentPair(mutSrcEmpty, mutTgtEmpty, {
    rel: 'index.md',
    isSplash: true,
    hasDiscoverability: false,
  });
  const emptyPassed =
    cmpEmpty.counts.frontmatterValid === false &&
    cmpEmpty.diffs.some((d) => d.dim === 'frontmatter' && (d.failedChecks || []).includes('heroActionsValid'));
  fmNegResults.push({
    ...cliAction,
    bothEmptyActionsPassed: emptyPassed,
    passed: cliAction.passed && emptyPassed,
  });
}

// FM-6. unexpected_nested_hero_property (CLI file mutation + in-memory source extra hero prop)
{
  const cliHero = runFileMutation('unexpected_nested_hero_property', 'src/content/docs/index.mdx', 'frontmatter', (s) =>
    s.replace('  tagline:', '  badge: "Beta"\n  tagline:')
  );
  const mutSrcHero = baseIndexSrc.replace('  tagline:', '  badge: "Beta"\n  tagline:');
  const cmpSrcHero = compareDocumentPair(mutSrcHero, baseIndexTgt, {
    rel: 'index.md',
    isSplash: true,
    hasDiscoverability: false,
  });
  const srcHeroPassed =
    cmpSrcHero.counts.frontmatterValid === false &&
    cmpSrcHero.diffs.some((d) => d.dim === 'frontmatter' && (d.failedChecks || []).includes('heroNestedKeysValid'));
  fmNegResults.push({
    ...cliHero,
    sourceExtraHeroPropPassed: srcHeroPassed,
    passed: cliHero.passed && srcHeroPassed,
  });
}

// FM-7. unexpected_source_frontmatter_key (in-memory)
{
  const mutSrc = baseOverviewSrc.replace(/^description:/m, 'sidebar: false\ndescription:');
  const cmp = compareDocumentPair(mutSrc, baseOverviewTgt, {
    rel: 'guide/overview.md',
    isSplash: false,
    hasDiscoverability: true,
  });
  const dims = cmp.diffs.map((d) => d.dim);
  const failedChecks = cmp.diffs.flatMap((d) => d.failedChecks || []);
  fmNegResults.push({
    name: 'unexpected_source_frontmatter_key',
    mode: 'in-memory',
    frontmatterValid: cmp.counts.frontmatterValid,
    detectedDims: Array.from(new Set(dims)),
    failedChecks,
    passed:
      cmp.counts.frontmatterValid === false &&
      dims.includes('frontmatter') &&
      failedChecks.includes('exactSourceKeys'),
  });
}

// FM-8. unexpected_target_frontmatter_key (CLI file mutation)
fmNegResults.push(
  runFileMutation('unexpected_target_frontmatter_key', 'src/content/docs/guide/overview.md', 'frontmatter', (s) =>
    s.replace(/^title:/m, 'sidebar: false\ntitle:')
  )
);

// FM-9. missing_cardgrid_feature (CLI file mutation)
fmNegResults.push(
  runFileMutation(
    'missing_cardgrid_feature',
    'src/content/docs/index.mdx',
    'cardGrid',
    (s) => s.replace(/  <LinkCard\n    title="Public API, 13-Tool MCP & Exports"[\s\S]*?\/>\n/, ''),
    'frontmatter'
  )
);

// FM-10. extra_cardgrid_feature (CLI file mutation)
fmNegResults.push(
  runFileMutation(
    'extra_cardgrid_feature',
    'src/content/docs/ru/index.mdx',
    'cardGrid',
    (s) =>
      s.replace(
        '</CardGrid>',
        '  <LinkCard\n    title="Extra Card"\n    description="Unexpected extra card."\n    href="/ru/guide/overview"\n  />\n</CardGrid>'
      ),
    'frontmatter'
  )
);

// FM-11. inventory_distribution_mismatch (direct validateFrontmatterInventory call)
{
  const badSource = {
    totalPages: 54,
    contentPages: 51,
    splashPages: 3,
    contentKeyCounts: { description: 51 },
    splashKeyCounts: { description: 3, features: 3, hero: 3, layout: 3 },
    splashHeroKeyCounts: { actions: 3, name: 3, tagline: 3, text: 3 },
    splashActionKeyCounts: { link: 9, text: 9, theme: 9 },
    splashFeatureKeyCounts: { details: 12, link: 12, title: 12 },
  };
  const badTarget = {
    totalPages: 54,
    contentPages: 52,
    splashPages: 2,
    contentKeyCounts: { description: 52, title: 52, extraKey: 1 },
    splashKeyCounts: { description: 2, hero: 2, template: 2, title: 2 },
    splashHeroKeyCounts: { actions: 2, image: 2, tagline: 2, title: 2 },
    splashActionKeyCounts: { link: 6, text: 6, variant: 6 },
  };
  const invRes = validateFrontmatterInventory(badSource, badTarget, FRONTMATTER_SEMANTIC_MAPPING);
  fmNegResults.push({
    name: 'inventory_distribution_mismatch',
    mode: 'direct-inventory-call',
    passed: invRes.passed === false && invRes.errors.length > 0,
    errorCount: invRes.errors.length,
    errors: invRes.errors,
  });
}

// ---------------------------------------------------------------------------
// Cardinality Negative Suite (5 cases)
// ---------------------------------------------------------------------------
function runMultiFileMutation(name, fileSpecs, expectedDims) {
  const backups = fileSpecs.map(({ rel }) => ({
    abs: path.resolve(rel),
    original: fs.readFileSync(path.resolve(rel), 'utf8'),
  }));
  try {
    for (let i = 0; i < fileSpecs.length; i++) {
      const { rel, mutator } = fileSpecs[i];
      const mutated = mutator(backups[i].original);
      if (mutated === backups[i].original) {
        return { name, expectedDims, passed: false, reason: `Mutator produced identical content for ${rel}` };
      }
      fs.writeFileSync(backups[i].abs, mutated, 'utf8');
    }
    const { exitCode, parsed } = runAuditCli();
    const dims = Array.from(new Set((parsed?.unexplainedDiffs || []).map((d) => d.dim)));
    const allExpectedPresent = expectedDims.every((d) => dims.includes(d));
    return {
      name,
      files: fileSpecs.map((f) => f.rel),
      expectedDims,
      exitCode,
      detectedDims: dims,
      passed: exitCode !== 0 && allExpectedPresent,
    };
  } finally {
    for (const b of backups) {
      fs.writeFileSync(b.abs, b.original, 'utf8');
    }
  }
}

const removeJoinCommunityTgt = (s) =>
  s.replace(/    - text: Open LabourLens App\n      link: https:\/\/career\.artanovskaya\.com\/\n      variant: secondary\n/, '');
const removeJoinCommunitySrc = (s) =>
  s.replace(/    - theme: alt\n      text: Open LabourLens App\n      link: https:\/\/career\.artanovskaya\.com\/\n/, '');
const removeRuCommunityTgt = (s) =>
  s.replace(/    - text: Открыть LabourLens\n      link: https:\/\/career\.artanovskaya\.com\/\n      variant: secondary\n/, '');
const removeRuCommunitySrc = (s) =>
  s.replace(/    - theme: alt\n      text: Открыть LabourLens\n      link: https:\/\/career\.artanovskaya\.com\/\n/, '');

const cardNegResults = [];

// CARD-1. remove_one_action_target_only
cardNegResults.push(
  runMultiFileMutation(
    'remove_one_action_target_only',
    [{ rel: 'src/content/docs/index.mdx', mutator: removeJoinCommunityTgt }],
    ['frontmatter', 'frontmatterInventory']
  )
);

// CARD-2. remove_same_action_source_and_target_simultaneously
{
  const cliCard2 = runMultiFileMutation(
    'remove_same_action_source_and_target_simultaneously',
    [
      { rel: 'docs/index.md', mutator: removeJoinCommunitySrc },
      { rel: 'src/content/docs/index.mdx', mutator: removeJoinCommunityTgt },
    ],
    ['frontmatter', 'frontmatterInventory']
  );
  const memCmp = compareDocumentPair(removeJoinCommunitySrc(baseIndexSrc), removeJoinCommunityTgt(baseIndexTgt), {
    rel: 'index.md',
    isSplash: true,
    hasDiscoverability: false,
  });
  const memFailed = memCmp.diffs.some((d) => d.dim === 'frontmatter' && (d.failedChecks || []).includes('heroActionsValid'));
  cardNegResults.push({
    ...cliCard2,
    inMemoryHeroActionsFailed: memCmp.counts.frontmatterValid === false && memFailed,
    passed: cliCard2.passed && memCmp.counts.frontmatterValid === false && memFailed,
  });
}

// CARD-3. remove_one_action_from_both_splash_pages
cardNegResults.push(
  runMultiFileMutation(
    'remove_one_action_from_both_splash_pages',
    [
      { rel: 'docs/index.md', mutator: removeJoinCommunitySrc },
      { rel: 'src/content/docs/index.mdx', mutator: removeJoinCommunityTgt },
      { rel: 'docs/ru/index.md', mutator: removeRuCommunitySrc },
      { rel: 'src/content/docs/ru/index.mdx', mutator: removeRuCommunityTgt },
    ],
    ['frontmatter', 'frontmatterInventory']
  )
);

// CARD-4. change_action_count_preserving_uniform_keys
{
  const uniformBadSource = {
    totalPages: 54,
    contentPages: 52,
    splashPages: 2,
    splashActionTotal: 4,
    splashActionsPerPage: { '/': 2, '/ru/': 2 },
    splashFeatureTotal: 8,
    splashFeaturesPerPage: { '/': 4, '/ru/': 4 },
    contentKeyCounts: { description: 52 },
    splashKeyCounts: { description: 2, features: 2, hero: 2, layout: 2 },
    splashHeroKeyCounts: { actions: 2, name: 2, tagline: 2, text: 2 },
    splashActionKeyCounts: { link: 4, text: 4, theme: 4 },
    splashFeatureKeyCounts: { details: 8, link: 8, title: 8 },
  };
  const uniformBadTarget = {
    totalPages: 54,
    contentPages: 52,
    splashPages: 2,
    splashActionTotal: 4,
    splashActionsPerPage: { '/': 2, '/ru/': 2 },
    splashCardGridTotal: 8,
    splashCardGridPerPage: { '/': 4, '/ru/': 4 },
    contentKeyCounts: { description: 52, title: 52 },
    splashKeyCounts: { description: 2, hero: 2, template: 2, title: 2 },
    splashHeroKeyCounts: { actions: 2, image: 2, tagline: 2, title: 2 },
    splashActionKeyCounts: { link: 4, text: 4, variant: 4 },
  };
  const invRes = validateFrontmatterInventory(uniformBadSource, uniformBadTarget, FRONTMATTER_SEMANTIC_MAPPING);
  const hasSrcErr = invRes.errors.some((e) => e.startsWith('observedSource.'));
  const hasTgtErr = invRes.errors.some((e) => e.startsWith('observedTarget.'));
  cardNegResults.push({
    name: 'change_action_count_preserving_uniform_keys',
    mode: 'direct-inventory-call',
    passed: invRes.passed === false && hasSrcErr && hasTgtErr,
    errorCount: invRes.errors.length,
    errors: invRes.errors,
  });
}

// CARD-5. change_total_pages_without_changing_distribution
{
  const badTotalSource = {
    totalPages: 53,
    contentPages: 52,
    splashPages: 2,
    splashActionTotal: 6,
    splashActionsPerPage: { '/': 3, '/ru/': 3 },
    splashFeatureTotal: 8,
    splashFeaturesPerPage: { '/': 4, '/ru/': 4 },
    contentKeyCounts: { description: 52 },
    splashKeyCounts: { description: 2, features: 2, hero: 2, layout: 2 },
    splashHeroKeyCounts: { actions: 2, name: 2, tagline: 2, text: 2 },
    splashActionKeyCounts: { link: 6, text: 6, theme: 6 },
    splashFeatureKeyCounts: { details: 8, link: 8, title: 8 },
  };
  const badTotalTarget = {
    totalPages: 55,
    contentPages: 52,
    splashPages: 2,
    splashActionTotal: 6,
    splashActionsPerPage: { '/': 3, '/ru/': 3 },
    splashCardGridTotal: 8,
    splashCardGridPerPage: { '/': 4, '/ru/': 4 },
    contentKeyCounts: { description: 52, title: 52 },
    splashKeyCounts: { description: 2, hero: 2, template: 2, title: 2 },
    splashHeroKeyCounts: { actions: 2, image: 2, tagline: 2, title: 2 },
    splashActionKeyCounts: { link: 6, text: 6, variant: 6 },
  };
  const invRes = validateFrontmatterInventory(badTotalSource, badTotalTarget, FRONTMATTER_SEMANTIC_MAPPING);
  const hasSrcTotalErr = invRes.errors.some((e) => e.includes('observedSource.totalPages'));
  const hasTgtTotalErr = invRes.errors.some((e) => e.includes('observedTarget.totalPages'));
  cardNegResults.push({
    name: 'change_total_pages_without_changing_distribution',
    mode: 'direct-inventory-call',
    passed: invRes.passed === false && hasSrcTotalErr && hasTgtTotalErr,
    errorCount: invRes.errors.length,
    errors: invRes.errors,
  });
}

// ---------------------------------------------------------------------------
// Independent Inventory Negative Suite (5 cases)
// ---------------------------------------------------------------------------
const indepNegResults = [];

// INDEP-1. add_unpaired_target_content_page
{
  const rel = 'src/content/docs/guide/__unpaired-content-test.md';
  const abs = path.resolve(rel);
  try {
    fs.writeFileSync(
      abs,
      `---\ntitle: Unpaired Content Test\ndescription: "Synthetic unpaired Starlight content page with description >= 60 chars for C5-T7-REM."\n---\n\nUnpaired test body.\n`,
      'utf8'
    );
    const { exitCode, parsed } = runAuditCli();
    const dims = Array.from(new Set((parsed?.unexplainedDiffs || []).map((d) => d.dim)));
    const unpaired = parsed?.sourceTargetPairing?.unpairedTargetFiles || [];
    indepNegResults.push({
      name: 'add_unpaired_target_content_page',
      file: rel,
      exitCode,
      observedTargetTotalPages: parsed?.frontmatterSummary?.observedTarget?.totalPages,
      detectedDims: dims,
      unpairedTargetFiles: unpaired,
      passed:
        exitCode === 1 &&
        dims.includes('targetInventory') &&
        dims.includes('frontmatterInventory') &&
        parsed?.frontmatterSummary?.observedTarget?.totalPages === 55 &&
        unpaired.some((u) => u.file === 'guide/__unpaired-content-test.md'),
    });
  } finally {
    if (fs.existsSync(abs)) fs.unlinkSync(abs);
  }
}

// INDEP-2. add_unpaired_target_splash_like_page
{
  const rel = 'src/content/docs/__unpaired-splash-test.mdx';
  const abs = path.resolve(rel);
  try {
    fs.writeFileSync(
      abs,
      `---\ntitle: Unpaired Splash Test\ndescription: "Synthetic unpaired Starlight splash page with description >= 60 chars for C5-T7-REM."\ntemplate: splash\nhero:\n  title: Unpaired Splash\n  tagline: Synthetic splash tagline\n  actions:\n    - text: Open\n      link: /guide/overview\n      variant: primary\n---\n\nUnpaired splash body.\n`,
      'utf8'
    );
    const { exitCode, parsed } = runAuditCli();
    const dims = Array.from(new Set((parsed?.unexplainedDiffs || []).map((d) => d.dim)));
    indepNegResults.push({
      name: 'add_unpaired_target_splash_like_page',
      file: rel,
      exitCode,
      observedTargetTotalPages: parsed?.frontmatterSummary?.observedTarget?.totalPages,
      observedTargetSplashPages: parsed?.frontmatterSummary?.observedTarget?.splashPages,
      detectedDims: dims,
      passed:
        exitCode === 1 &&
        parsed?.frontmatterSummary?.observedTarget?.totalPages === 55 &&
        parsed?.frontmatterSummary?.observedTarget?.splashPages === 3 &&
        dims.includes('targetInventory') &&
        dims.includes('frontmatterInventory'),
    });
  } finally {
    if (fs.existsSync(abs)) fs.unlinkSync(abs);
  }
}

// INDEP-3. remove_target_page
{
  const rel = 'src/content/docs/guide/glossary.md';
  const abs = path.resolve(rel);
  const backup = fs.readFileSync(abs, 'utf8');
  try {
    fs.unlinkSync(abs);
    const { exitCode, parsed } = runAuditCli();
    const dims = Array.from(new Set((parsed?.unexplainedDiffs || []).map((d) => d.dim)));
    const missing = parsed?.sourceTargetPairing?.missingTargetFiles || [];
    indepNegResults.push({
      name: 'remove_target_page',
      file: rel,
      exitCode,
      observedSourceTotalPages: parsed?.frontmatterSummary?.observedSource?.totalPages,
      observedTargetTotalPages: parsed?.frontmatterSummary?.observedTarget?.totalPages,
      detectedDims: dims,
      missingTargetFiles: missing,
      passed:
        exitCode === 1 &&
        parsed?.frontmatterSummary?.observedTarget?.totalPages === 53 &&
        parsed?.frontmatterSummary?.observedSource?.totalPages === 54 &&
        dims.includes('existence') &&
        dims.includes('frontmatterInventory') &&
        missing.some((m) => m.file === 'guide/glossary.md'),
    });
  } finally {
    fs.writeFileSync(abs, backup, 'utf8');
  }
}

// INDEP-4. add_unpaired_source_page
{
  const rel = 'docs/guide/__unpaired-source-test.md';
  const abs = path.resolve(rel);
  try {
    fs.writeFileSync(
      abs,
      `---\ndescription: "Synthetic unpaired VitePress source page with description >= 60 chars for C5-T7-REM."\n---\n\n# Unpaired Source Test\n\nBody.\n`,
      'utf8'
    );
    const { exitCode, parsed } = runAuditCli();
    const dims = Array.from(new Set((parsed?.unexplainedDiffs || []).map((d) => d.dim)));
    indepNegResults.push({
      name: 'add_unpaired_source_page',
      file: rel,
      exitCode,
      observedSourceTotalPages: parsed?.frontmatterSummary?.observedSource?.totalPages,
      observedTargetTotalPages: parsed?.frontmatterSummary?.observedTarget?.totalPages,
      detectedDims: dims,
      passed:
        exitCode === 1 &&
        parsed?.frontmatterSummary?.observedSource?.totalPages === 55 &&
        parsed?.frontmatterSummary?.observedTarget?.totalPages === 54 &&
        dims.includes('existence') &&
        dims.includes('frontmatterInventory'),
    });
  } finally {
    if (fs.existsSync(abs)) fs.unlinkSync(abs);
  }
}

// INDEP-5. independent_target_total_mismatch
{
  const validSource = {
    enumeratedFileCount: 54,
    totalPages: 54,
    contentPages: 52,
    splashPages: 2,
    splashActionTotal: 6,
    splashActionsPerPage: { '/': 3, '/ru/': 3 },
    splashFeatureTotal: 8,
    splashFeaturesPerPage: { '/': 4, '/ru/': 4 },
    contentKeyCounts: { description: 52 },
    splashKeyCounts: { description: 2, features: 2, hero: 2, layout: 2 },
    splashHeroKeyCounts: { actions: 2, name: 2, tagline: 2, text: 2 },
    splashActionKeyCounts: { link: 6, text: 6, theme: 6 },
    splashFeatureKeyCounts: { details: 8, link: 8, title: 8 },
  };
  const baseTarget = {
    enumeratedFileCount: 54,
    totalPages: 55,
    contentPages: 52,
    splashPages: 2,
    splashActionTotal: 6,
    splashActionsPerPage: { '/': 3, '/ru/': 3 },
    splashCardGridTotal: 8,
    splashCardGridPerPage: { '/': 4, '/ru/': 4 },
    contentKeyCounts: { description: 52, title: 52 },
    splashKeyCounts: { description: 2, hero: 2, template: 2, title: 2 },
    splashHeroKeyCounts: { actions: 2, image: 2, tagline: 2, title: 2 },
    splashActionKeyCounts: { link: 6, text: 6, variant: 6 },
  };
  const resA = validateFrontmatterInventory(validSource, baseTarget, FRONTMATTER_SEMANTIC_MAPPING);
  const resB = validateFrontmatterInventory(
    validSource,
    { ...baseTarget, totalPages: 54, enumeratedFileCount: 55 },
    FRONTMATTER_SEMANTIC_MAPPING
  );
  indepNegResults.push({
    name: 'independent_target_total_mismatch',
    mode: 'direct-inventory-call',
    subcaseA_errors: resA.errors,
    subcaseB_errors: resB.errors,
    passed:
      resA.passed === false &&
      resA.errors.some((e) => e.includes('observedTarget.')) &&
      resB.passed === false &&
      resB.errors.some((e) => e.includes('observedTarget.')),
  });
}

// Verify zero leftover modifications in docs/ and src/content/docs/
execFileSync('git', ['diff', '--quiet', 'docs/', 'src/content/docs/']);
const cleanStatusOut = execFileSync(
  'git',
  ['status', '--porcelain', '--', 'docs/', 'src/content/docs/'],
  { encoding: 'utf8' }
);
if (cleanStatusOut.trim().length > 0) {
  throw new Error(`Expected clean git status for docs/ and src/content/docs/, got: ${cleanStatusOut}`);
}

const all8Passed = results.length === 8 && results.every((r) => r.passed);
const all11FmPassed = fmNegResults.length === 11 && fmNegResults.every((r) => r.passed);
const all5CardPassed = cardNegResults.length === 5 && cardNegResults.every((r) => r.passed);
const all5IndepPassed = indepNegResults.length === 5 && indepNegResults.every((r) => r.passed);
const output = {
  totalCases: results.length,
  all8Passed,
  results,
  frontmatterNegativeSuite: {
    totalCases: fmNegResults.length,
    allPassed: all11FmPassed,
    results: fmNegResults,
  },
  cardinalityNegativeSuite: {
    totalCases: cardNegResults.length,
    allPassed: all5CardPassed,
    results: cardNegResults,
  },
  independentInventoryNegativeSuite: {
    totalCases: indepNegResults.length,
    allPassed: all5IndepPassed,
    results: indepNegResults,
  },
  cleanTreeVerified: true,
  governance: {
    command: 'node scripts/test-ast-mutations.mjs',
    executionScope: process.env.GITHUB_ACTIONS === 'true' ? 'github-actions-ci' : 'local-ci-parity',
    runningInGitHubCI: process.env.GITHUB_ACTIONS === 'true',
    wiredInGitHubCI: true,
    ciWorkflow: '.github/workflows/docs-ci.yml',
  },
};

if (outPath) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(output, null, 2));
}

console.log(JSON.stringify(output, null, 2));
if (!all8Passed || !all11FmPassed || !all5CardPassed || !all5IndepPassed) process.exit(1);
