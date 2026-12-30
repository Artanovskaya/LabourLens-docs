import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import MarkdownIt from 'markdown-it';
import YAML from 'yaml';

const md = new MarkdownIt({ html: true, linkify: false });

export const DISCOVERABILITY_ROUTES = new Set([
  'guide/overview.md',
  'ru/guide/overview.md',
  'guide/community.md',
  'ru/guide/community.md',
  'guide/design-system.md',
  'ru/guide/design-system.md',
]);

const BINARY_PUBLIC_ASSETS = [
  'favicon.ico',
  'favicon-16x16.png',
  'favicon-32x32.png',
  'apple-touch-icon.png',
  'og-labourlens-docs.png',
];

function isPlainObject(v) {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v);
}

export const FRONTMATTER_SEMANTIC_MAPPING = {
  sourceInventory: {
    totalPages: 54,
    contentPages: { count: 52, exactKeys: ['description'] },
    splashPages: { count: 2, exactKeys: ['description', 'features', 'hero', 'layout'] },
    splashHeroExactKeys: ['actions', 'name', 'tagline', 'text'],
    splashActionExactKeys: ['link', 'text', 'theme'],
    splashActionsPerPage: 3,
    splashActionsTotal: 6,
    splashFeatureExactKeys: ['details', 'link', 'title'],
    splashFeaturesPerPage: 4,
    splashFeaturesTotal: 8,
  },
  targetInventory: {
    totalPages: 54,
    contentPages: { count: 52, exactKeys: ['description', 'title'] },
    splashPages: { count: 2, exactKeys: ['description', 'hero', 'template', 'title'] },
    splashHeroExactKeys: ['actions', 'image', 'tagline', 'title'],
    splashActionExactKeys: ['link', 'text', 'variant'],
    splashActionsPerPage: 3,
    splashActionsTotal: 6,
    splashCardGridPerPage: 4,
    splashCardGridTotal: 8,
  },
  fieldRules: {
    description: 'Exact match across 54/54 pages, non-empty string >= 60 chars',
    contentTitle: 'Markdown # H1 (52/52) -> Starlight frontmatter.title (normalized exact match; H1 removed from body to prevent duplicate <h1>)',
    splashTitle: 'hero.name (2/2) -> Starlight frontmatter.title ("LabourLens Docs")',
    splashTemplate: 'layout: "home" (2/2) -> template: "splash" (layout intentionally omitted)',
    heroTitle: 'hero.name + " — " + hero.text (2/2) -> hero.title',
    heroTagline: 'hero.tagline (2/2) -> hero.tagline (exact match)',
    heroActions: 'hero.actions[] (3 per splash, 6 total; theme: brand|alt) -> hero.actions[] (3 per splash, 6 total; variant: primary|secondary)',
    features: 'features[] (4 per splash, 8 total) intentionally omitted from Starlight frontmatter and converted 8/8 to <CardGrid><LinkCard ... /></CardGrid>',
    localeMetadata: 'No lang key in any of 54 source/target files; locale is route-driven (/ -> en, /ru/ -> ru) in astro.config.mjs',
  },
};

export function validateFrontmatterInventory(observedSource, observedTarget, mapping = FRONTMATTER_SEMANTIC_MAPPING) {
  const errors = [];
  if (observedSource.totalPages !== mapping.sourceInventory.totalPages) {
    errors.push(`observedSource.totalPages expected ${mapping.sourceInventory.totalPages}, got ${observedSource.totalPages}`);
  }
  if (observedSource.enumeratedFileCount !== undefined) {
    if (observedSource.enumeratedFileCount !== mapping.sourceInventory.totalPages) {
      errors.push(`observedSource.enumeratedFileCount expected ${mapping.sourceInventory.totalPages}, got ${observedSource.enumeratedFileCount}`);
    }
    if (observedSource.totalPages !== observedSource.enumeratedFileCount) {
      errors.push(`observedSource.totalPages (${observedSource.totalPages}) !== enumeratedFileCount (${observedSource.enumeratedFileCount})`);
    }
  }
  if (observedSource.totalPages !== observedSource.contentPages + observedSource.splashPages) {
    errors.push(`observedSource.totalPages (${observedSource.totalPages}) !== contentPages + splashPages (${observedSource.contentPages + observedSource.splashPages})`);
  }
  if (observedTarget.totalPages !== mapping.targetInventory.totalPages) {
    errors.push(`observedTarget.totalPages expected ${mapping.targetInventory.totalPages}, got ${observedTarget.totalPages}`);
  }
  if (observedTarget.enumeratedFileCount !== undefined) {
    if (observedTarget.enumeratedFileCount !== mapping.targetInventory.totalPages) {
      errors.push(`observedTarget.enumeratedFileCount expected ${mapping.targetInventory.totalPages}, got ${observedTarget.enumeratedFileCount}`);
    }
    if (observedTarget.totalPages !== observedTarget.enumeratedFileCount) {
      errors.push(`observedTarget.totalPages (${observedTarget.totalPages}) !== enumeratedFileCount (${observedTarget.enumeratedFileCount})`);
    }
  }
  if (observedTarget.totalPages !== observedTarget.contentPages + observedTarget.splashPages) {
    errors.push(`observedTarget.totalPages (${observedTarget.totalPages}) !== contentPages + splashPages (${observedTarget.contentPages + observedTarget.splashPages})`);
  }
  if (observedSource.contentPages !== mapping.sourceInventory.contentPages.count) {
    errors.push(`observedSource.contentPages expected ${mapping.sourceInventory.contentPages.count}, got ${observedSource.contentPages}`);
  }
  if (observedSource.splashPages !== mapping.sourceInventory.splashPages.count) {
    errors.push(`observedSource.splashPages expected ${mapping.sourceInventory.splashPages.count}, got ${observedSource.splashPages}`);
  }
  if (observedTarget.contentPages !== mapping.targetInventory.contentPages.count) {
    errors.push(`observedTarget.contentPages expected ${mapping.targetInventory.contentPages.count}, got ${observedTarget.contentPages}`);
  }
  if (observedTarget.splashPages !== mapping.targetInventory.splashPages.count) {
    errors.push(`observedTarget.splashPages expected ${mapping.targetInventory.splashPages.count}, got ${observedTarget.splashPages}`);
  }

  if (observedSource.splashActionTotal !== mapping.sourceInventory.splashActionsTotal) {
    errors.push(`observedSource.splashActionTotal expected ${mapping.sourceInventory.splashActionsTotal}, got ${observedSource.splashActionTotal}`);
  }
  if (observedTarget.splashActionTotal !== mapping.targetInventory.splashActionsTotal) {
    errors.push(`observedTarget.splashActionTotal expected ${mapping.targetInventory.splashActionsTotal}, got ${observedTarget.splashActionTotal}`);
  }
  if (observedSource.splashFeatureTotal !== mapping.sourceInventory.splashFeaturesTotal) {
    errors.push(`observedSource.splashFeatureTotal expected ${mapping.sourceInventory.splashFeaturesTotal}, got ${observedSource.splashFeatureTotal}`);
  }
  if (observedTarget.splashCardGridTotal !== mapping.targetInventory.splashCardGridTotal) {
    errors.push(`observedTarget.splashCardGridTotal expected ${mapping.targetInventory.splashCardGridTotal}, got ${observedTarget.splashCardGridTotal}`);
  }

  const checkPerPageMap = (label, perPageMap, expectedSplashCount, expectedPerPage) => {
    const entries = Object.entries(perPageMap || {});
    if (entries.length !== expectedSplashCount) {
      errors.push(`${label}: expected ${expectedSplashCount} splash routes, got ${entries.length}`);
    }
    for (const [route, cnt] of entries) {
      if (cnt !== expectedPerPage) {
        errors.push(`${label}[${route}]: expected ${expectedPerPage}, got ${cnt}`);
      }
    }
  };

  checkPerPageMap('observedSource.splashActionsPerPage', observedSource.splashActionsPerPage, mapping.sourceInventory.splashPages.count, mapping.sourceInventory.splashActionsPerPage);
  checkPerPageMap('observedTarget.splashActionsPerPage', observedTarget.splashActionsPerPage, mapping.targetInventory.splashPages.count, mapping.targetInventory.splashActionsPerPage);
  checkPerPageMap('observedSource.splashFeaturesPerPage', observedSource.splashFeaturesPerPage, mapping.sourceInventory.splashPages.count, mapping.sourceInventory.splashFeaturesPerPage);
  checkPerPageMap('observedTarget.splashCardGridPerPage', observedTarget.splashCardGridPerPage, mapping.targetInventory.splashPages.count, mapping.targetInventory.splashCardGridPerPage);

  const checkKeyMap = (label, actualMap, expectedKeys, expectedCount) => {
    const actualKeys = Object.keys(actualMap || {}).sort();
    const expSorted = [...expectedKeys].sort();
    if (JSON.stringify(actualKeys) !== JSON.stringify(expSorted)) {
      errors.push(`${label}: key set mismatch (actual=${JSON.stringify(actualKeys)}, expected=${JSON.stringify(expSorted)})`);
    }
    for (const k of expSorted) {
      if (actualMap?.[k] !== expectedCount) {
        errors.push(`${label}.${k}: expected count ${expectedCount}, got ${actualMap?.[k]}`);
      }
    }
  };

  checkKeyMap('observedSource.contentKeyCounts', observedSource.contentKeyCounts, mapping.sourceInventory.contentPages.exactKeys, mapping.sourceInventory.contentPages.count);
  checkKeyMap('observedSource.splashKeyCounts', observedSource.splashKeyCounts, mapping.sourceInventory.splashPages.exactKeys, mapping.sourceInventory.splashPages.count);
  checkKeyMap('observedSource.splashHeroKeyCounts', observedSource.splashHeroKeyCounts, mapping.sourceInventory.splashHeroExactKeys, mapping.sourceInventory.splashPages.count);
  checkKeyMap('observedSource.splashActionKeyCounts', observedSource.splashActionKeyCounts, mapping.sourceInventory.splashActionExactKeys, mapping.sourceInventory.splashActionsTotal);
  checkKeyMap('observedSource.splashFeatureKeyCounts', observedSource.splashFeatureKeyCounts, mapping.sourceInventory.splashFeatureExactKeys, mapping.sourceInventory.splashFeaturesTotal);

  checkKeyMap('observedTarget.contentKeyCounts', observedTarget.contentKeyCounts, mapping.targetInventory.contentPages.exactKeys, mapping.targetInventory.contentPages.count);
  checkKeyMap('observedTarget.splashKeyCounts', observedTarget.splashKeyCounts, mapping.targetInventory.splashPages.exactKeys, mapping.targetInventory.splashPages.count);
  checkKeyMap('observedTarget.splashHeroKeyCounts', observedTarget.splashHeroKeyCounts, mapping.targetInventory.splashHeroExactKeys, mapping.targetInventory.splashPages.count);
  checkKeyMap('observedTarget.splashActionKeyCounts', observedTarget.splashActionKeyCounts, mapping.targetInventory.splashActionExactKeys, mapping.targetInventory.splashActionsTotal);

  return { passed: errors.length === 0, errors };
}

export function assertEnRuParitySchema(enRuParity) {
  const errors = [];
  const expectedTopKeys = ['enRoute', 'ruRoute', 'matched', 'enSummary', 'ruSummary'];
  const expectedSummaryKeys = [
    'headingsCount',
    'containersCount',
    'codeGroupsCount',
    'tablesCount',
    'listsCount',
    'codeBlocksCount',
    'cardsCount',
  ];

  const validateArray = (arr, label) => {
    if (!Array.isArray(arr) || arr.length !== 27) {
      errors.push(`${label}: expected 27 pairs, got ${Array.isArray(arr) ? arr.length : typeof arr}`);
      return;
    }
    const enSet = new Set();
    const ruSet = new Set();
    for (let i = 0; i < arr.length; i++) {
      const item = arr[i];
      if (!item || typeof item !== 'object') {
        errors.push(`${label}[${i}]: not an object`);
        continue;
      }
      const keys = Object.keys(item).sort();
      if (JSON.stringify(keys) !== JSON.stringify([...expectedTopKeys].sort())) {
        errors.push(`${label}[${i}]: unexpected keys ${JSON.stringify(keys)}`);
      }
      if ('en' in item || 'ru' in item) {
        errors.push(`${label}[${i}]: forbidden legacy key 'en' or 'ru' present`);
      }
      if (typeof item.enRoute !== 'string' || typeof item.ruRoute !== 'string') {
        errors.push(`${label}[${i}]: enRoute/ruRoute must be strings`);
      } else {
        const expectedRu = item.enRoute === '/' ? '/ru/' : `/ru${item.enRoute}`;
        if (item.ruRoute !== expectedRu) {
          errors.push(`${label}[${i}]: ruRoute mismatch (${item.ruRoute} !== ${expectedRu})`);
        }
        enSet.add(item.enRoute);
        ruSet.add(item.ruRoute);
      }
      if (typeof item.matched !== 'boolean') {
        errors.push(`${label}[${i}]: matched must be boolean`);
      }
      for (const sumKey of ['enSummary', 'ruSummary']) {
        const sum = item[sumKey];
        if (!sum || typeof sum !== 'object') {
          errors.push(`${label}[${i}].${sumKey}: missing`);
          continue;
        }
        for (const k of expectedSummaryKeys) {
          if (typeof sum[k] !== 'number') {
            errors.push(`${label}[${i}].${sumKey}.${k}: must be number`);
          }
        }
      }
    }
    if (enSet.size !== 27) errors.push(`${label}: unique enRoute count is ${enSet.size}, expected 27`);
    if (ruSet.size !== 27) errors.push(`${label}: unique ruRoute count is ${ruSet.size}, expected 27`);
  };

  validateArray(enRuParity, 'memory');
  const roundTripped = JSON.parse(JSON.stringify(enRuParity));
  validateArray(roundTripped, 'jsonRoundTrip');

  return {
    passed: errors.length === 0,
    errors,
    checkedPairs: Array.isArray(roundTripped) ? roundTripped.length : 0,
    verifiedKeys: expectedTopKeys,
    roundTripJsonVerified: true,
  };
}

function walkSource(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.vitepress') || entry.name === 'public' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkSource(full, out);
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(full);
  }
  return out.sort();
}

export function walkTarget(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkTarget(full, out);
    else if (entry.isFile() && (entry.name.endsWith('.md') || entry.name.endsWith('.mdx'))) out.push(full);
  }
  return out.sort();
}

export function targetRelToRoute(rel) {
  if (rel === 'index.md' || rel === 'index.mdx') return '/';
  if (rel === 'ru/index.md' || rel === 'ru/index.mdx') return '/ru/';
  return '/' + rel.replace(/\.(md|mdx)$/, '');
}

export function enumerateSourceInventory(docsDir) {
  const sourceFiles = walkSource(docsDir);
  const incCounts = (map, keys) => {
    for (const k of keys) map[k] = (map[k] || 0) + 1;
  };
  const inv = {
    enumeratedFileCount: sourceFiles.length,
    totalPages: sourceFiles.length,
    contentPages: 0,
    splashPages: 0,
    splashActionTotal: 0,
    splashActionsPerPage: {},
    splashFeatureTotal: 0,
    splashFeaturesPerPage: {},
    contentKeyCounts: {},
    splashKeyCounts: {},
    splashHeroKeyCounts: {},
    splashActionKeyCounts: {},
    splashFeatureKeyCounts: {},
    files: [],
    byRoute: new Map(),
  };

  for (const absPath of sourceFiles) {
    const rel = path.relative(docsDir, absPath).replace(/\\/g, '/');
    const route = relToRoute(rel);
    const raw = fs.readFileSync(absPath, 'utf8');
    const { fm } = splitFm(raw);
    const observedPageType = fm.layout === 'home' ? 'splash' : 'content';
    const keys = Object.keys(fm).sort();

    inv.files.push(rel);
    inv.byRoute.set(route, { rel, absPath, observedPageType });

    if (observedPageType === 'splash') {
      inv.splashPages++;
      const actions = Array.isArray(fm.hero?.actions) ? fm.hero.actions : [];
      const features = Array.isArray(fm.features) ? fm.features : [];
      inv.splashActionTotal += actions.length;
      inv.splashActionsPerPage[route] = actions.length;
      inv.splashFeatureTotal += features.length;
      inv.splashFeaturesPerPage[route] = features.length;
      incCounts(inv.splashKeyCounts, keys);
      if (isPlainObject(fm.hero)) incCounts(inv.splashHeroKeyCounts, Object.keys(fm.hero).sort());
      for (const a of actions) {
        if (isPlainObject(a)) incCounts(inv.splashActionKeyCounts, Object.keys(a).sort());
      }
      for (const f of features) {
        if (isPlainObject(f)) incCounts(inv.splashFeatureKeyCounts, Object.keys(f).sort());
      }
    } else {
      inv.contentPages++;
      incCounts(inv.contentKeyCounts, keys);
    }
  }

  return inv;
}

export function enumerateTargetInventory(starlightDir) {
  const targetFiles = walkTarget(starlightDir);
  const incCounts = (map, keys) => {
    for (const k of keys) map[k] = (map[k] || 0) + 1;
  };
  const inv = {
    enumeratedFileCount: targetFiles.length,
    totalPages: targetFiles.length,
    mdCount: 0,
    mdxCount: 0,
    contentPages: 0,
    splashPages: 0,
    splashActionTotal: 0,
    splashActionsPerPage: {},
    splashCardGridTotal: 0,
    splashCardGridPerPage: {},
    contentKeyCounts: {},
    splashKeyCounts: {},
    splashHeroKeyCounts: {},
    splashActionKeyCounts: {},
    files: [],
    duplicateTargetRoutes: [],
    byRoute: new Map(),
  };

  for (const absPath of targetFiles) {
    const rel = path.relative(starlightDir, absPath).replace(/\\/g, '/');
    const route = targetRelToRoute(rel);
    if (rel.endsWith('.mdx')) inv.mdxCount++;
    else inv.mdCount++;

    const raw = fs.readFileSync(absPath, 'utf8');
    const { fm, body } = splitFm(raw);
    const observedPageType = fm.template === 'splash' ? 'splash' : 'content';
    const keys = Object.keys(fm).sort();

    inv.files.push(rel);
    if (inv.byRoute.has(route)) {
      inv.duplicateTargetRoutes.push({
        route,
        existingFile: inv.byRoute.get(route).rel,
        duplicateFile: rel,
      });
    } else {
      inv.byRoute.set(route, { rel, absPath, observedPageType });
    }

    if (observedPageType === 'splash') {
      inv.splashPages++;
      const actions = Array.isArray(fm.hero?.actions) ? fm.hero.actions : [];
      const cards = extractTargetCardGrid(body);
      inv.splashActionTotal += actions.length;
      inv.splashActionsPerPage[route] = actions.length;
      inv.splashCardGridTotal += cards.length;
      inv.splashCardGridPerPage[route] = cards.length;
      incCounts(inv.splashKeyCounts, keys);
      if (isPlainObject(fm.hero)) incCounts(inv.splashHeroKeyCounts, Object.keys(fm.hero).sort());
      for (const a of actions) {
        if (isPlainObject(a)) incCounts(inv.splashActionKeyCounts, Object.keys(a).sort());
      }
    } else {
      inv.contentPages++;
      incCounts(inv.contentKeyCounts, keys);
    }
  }

  return inv;
}

function splitFm(raw) {
  const empty = raw.match(/^---\r?\n---\r?\n?/);
  if (empty) return { fm: {}, body: raw.slice(empty[0].length) };
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { fm: {}, body: raw };
  return { fm: YAML.parse(m[1]) || {}, body: raw.slice(m[0].length) };
}

function normalizeCfcText(s) {
  return String(s).replaceAll('labourlens.pages.dev', 'labourlens.artanovskaya.com');
}

function normalizeSpaces(s) {
  return String(s).replace(/\s+/g, ' ').trim();
}

function slugifyHeading(s) {
  return s
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function decodeHtmlEntities(s) {
  return s
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&#123;/g, '{')
    .replace(/&#125;/g, '}');
}

function parseJsxAttr(attrBlock, attrName) {
  const re = new RegExp(`${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|\\{\\s*("[^"]*"|'[^']*')\\s*\\})`, 's');
  const m = attrBlock.match(re);
  if (!m) return '';
  let val = m[1] ?? m[2] ?? (m[3] ? m[3].slice(1, -1) : '');
  return decodeHtmlEntities(val);
}

function extractTargetCardGrid(body) {
  const cgMatch = body.match(/<CardGrid>([\s\S]*?)<\/CardGrid>/);
  if (!cgMatch) return [];
  const cards = [];
  const cardRe = /<LinkCard\b([\s\S]*?)\/>/g;
  let idx = 0;
  for (const m of cgMatch[1].matchAll(cardRe)) {
    const attrs = m[1];
    cards.push({
      index: idx++,
      title: parseJsxAttr(attrs, 'title'),
      description: parseJsxAttr(attrs, 'description'),
      href: parseJsxAttr(attrs, 'href'),
    });
  }
  return cards;
}

function extractContainersSource(body) {
  const containers = [];
  const codeGroups = [];
  const lines = body.split('\n');
  const cleanLines = [];
  let inFence = false;
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      cleanLines.push(line);
      i++;
      continue;
    }
    if (!inFence) {
      if (/^:::\s*code-group\s*$/.test(line)) {
        const cg = { tabLabels: [], blocks: [] };
        i++;
        let cgFence = false;
        while (i < lines.length) {
          if (/^\s*```/.test(lines[i])) {
            if (!cgFence) {
              const fm = lines[i].match(/^```([^\s\[]*)\s*(?:\[([^\]]+)\])?\s*$/);
              const lang = fm?.[1] || '';
              const label = fm?.[2] || lang || 'Example';
              cgFence = true;
              const codeLines = [];
              i++;
              while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) {
                codeLines.push(lines[i]);
                i++;
              }
              cgFence = false;
              cg.tabLabels.push(label);
              cg.blocks.push({ lang, content: codeLines.join('\n') + '\n' });
              cleanLines.push('```' + lang);
              cleanLines.push(...codeLines);
              cleanLines.push('```');
              i++;
              continue;
            }
          }
          if (!cgFence && /^:::\s*$/.test(lines[i])) break;
          cleanLines.push(lines[i]);
          i++;
        }
        codeGroups.push(cg);
        i++;
        continue;
      }
      const cm = line.match(/^:::\s*(info|warning|tip)(?:\s+(.*))?$/);
      if (cm) {
        const mapKind = cm[1] === 'info' ? 'note' : cm[1] === 'warning' ? 'caution' : 'tip';
        containers.push({ kind: mapKind, title: (cm[2] || '').trim() });
        i++;
        continue;
      }
      if (/^:::\s*$/.test(line)) {
        i++;
        continue;
      }
    }
    cleanLines.push(line);
    i++;
  }
  return { containers, codeGroups, cleanMarkdown: cleanLines.join('\n') };
}

function extractContainersTarget(body, isSplash) {
  const containers = [];
  const codeGroups = [];
  let text = body.replace(/^import\s+\{[^}]+\}\s+from\s+['"][^'"]+['"];\s*\n*/gm, '');
  if (isSplash) {
    text = text.replace(/<CardGrid>[\s\S]*?<\/CardGrid>\s*/g, '');
  }

  // Extract <Tabs> blocks in document order
  const lines = text.split('\n');
  const cleanLines = [];
  let inFence = false;
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      cleanLines.push(line);
      i++;
      continue;
    }
    if (!inFence && line.trim() === '<Tabs>') {
      const cg = { tabLabels: [], blocks: [] };
      i++;
      let currentLabel = null;
      while (i < lines.length && lines[i].trim() !== '</Tabs>') {
        const tabOpen = lines[i].match(/<TabItem\s+label=(?:"([^"]*)"|'([^']*)')>/);
        if (tabOpen) {
          currentLabel = decodeHtmlEntities(tabOpen[1] ?? tabOpen[2] ?? '');
          i++;
          continue;
        }
        if (lines[i].trim() === '</TabItem>') {
          currentLabel = null;
          i++;
          continue;
        }
        const fm = lines[i].match(/^```([^\s]*)\s*$/);
        if (fm) {
          const lang = fm[1] || '';
          const codeLines = [];
          i++;
          while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) {
            codeLines.push(lines[i]);
            i++;
          }
          cg.tabLabels.push(currentLabel ?? lang);
          cg.blocks.push({ lang, content: codeLines.join('\n') + '\n' });
          cleanLines.push('```' + lang);
          cleanLines.push(...codeLines);
          cleanLines.push('```');
          i++;
          continue;
        }
        i++;
      }
      codeGroups.push(cg);
      i++;
      continue;
    }
    if (!inFence) {
      const cm = line.match(/^:::\s*(note|caution|tip)(?:\[([^\]]*)\])?\s*$/);
      if (cm) {
        containers.push({ kind: cm[1], title: (cm[2] || '').trim() });
        i++;
        continue;
      }
      if (/^:::\s*$/.test(line)) {
        i++;
        continue;
      }
    }
    cleanLines.push(line);
    i++;
  }

  const unescaped = cleanLines
    .join('\n')
    .replace(/&lt;/g, '<')
    .replace(/&#123;/g, '{')
    .replace(/&#125;/g, '}');
  return { containers, codeGroups, cleanMarkdown: unescaped };
}

function stripDiscoverabilityTrailingLine(markdown) {
  return markdown.replace(/\n*\*\*(Related Guides|Связанные руководства):\*\*[^\n]*\s*$/, '');
}

function extractInlineText(children, startIdx, closeType) {
  let buf = '';
  let j = startIdx + 1;
  while (j < children.length && children[j].type !== closeType) {
    const c = children[j];
    if (c.type === 'text' || c.type === 'code_inline') buf += c.content;
    else if (c.type === 'softbreak' || c.type === 'hardbreak') buf += ' ';
    j++;
  }
  return buf;
}

function parseAlignFromToken(t) {
  const style = t.attrGet('style') || '';
  const m = style.match(/text-align:\s*(left|center|right)/i);
  return m ? m[1].toLowerCase() : null;
}

function analyzeAst(markdown) {
  const tokens = md.parse(markdown, {});
  const headings = [];
  const paragraphs = [];
  const rootLists = [];
  const tables = [];
  const codeBlocks = [];
  const links = [];
  const images = [];
  const blockquotes = [];
  const inlineNodes = [];

  const listStack = [];
  let currentTable = null;
  let inThead = false;
  let currentRow = null;
  let currentCell = null;
  let inBlockquote = false;
  let blockquoteText = [];
  let inHeading = null;
  let inParagraph = false;
  let paragraphText = [];
  let linkOrder = 0;
  let imageOrder = 0;

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.type === 'heading_open') {
      inHeading = { level: Number(t.tag.slice(1)), text: '' };
    } else if (t.type === 'heading_close') {
      headings.push({
        level: inHeading.level,
        text: normalizeSpaces(inHeading.text),
        slug: slugifyHeading(inHeading.text),
      });
      inHeading = null;
    } else if (t.type === 'paragraph_open') {
      inParagraph = true;
      paragraphText = [];
    } else if (t.type === 'paragraph_close') {
      const txt = normalizeSpaces(paragraphText.join(''));
      if (inBlockquote) {
        blockquoteText.push(txt);
      } else if (listStack.length > 0) {
        const topList = listStack[listStack.length - 1];
        const curItem = topList.items[topList.items.length - 1];
        if (curItem && txt) {
          curItem.text = curItem.text ? `${curItem.text} ${txt}` : txt;
        }
      } else if (txt) {
        paragraphs.push(txt);
      }
      inParagraph = false;
    } else if (t.type === 'bullet_list_open' || t.type === 'ordered_list_open') {
      const ordered = t.type === 'ordered_list_open';
      const start = ordered ? Number(t.attrGet('start') || 1) : null;
      const node = { ordered, start, items: [] };
      if (listStack.length > 0) {
        const parentList = listStack[listStack.length - 1];
        const parentItem = parentList.items[parentList.items.length - 1];
        if (parentItem) parentItem.children.push(node);
      } else {
        rootLists.push(node);
      }
      listStack.push(node);
    } else if (t.type === 'bullet_list_close' || t.type === 'ordered_list_close') {
      listStack.pop();
    } else if (t.type === 'list_item_open') {
      const topList = listStack[listStack.length - 1];
      if (topList) topList.items.push({ text: '', children: [] });
    } else if (t.type === 'table_open') {
      currentTable = { headers: [], rows: [], rowCount: 0, colCount: 0, colCountsPerRow: [] };
    } else if (t.type === 'table_close' && currentTable) {
      tables.push(currentTable);
      currentTable = null;
    } else if (t.type === 'thead_open') {
      inThead = true;
    } else if (t.type === 'thead_close') {
      inThead = false;
    } else if (t.type === 'tr_open' && currentTable) {
      currentRow = [];
    } else if (t.type === 'tr_close' && currentTable && currentRow) {
      if (inThead) {
        currentTable.headers = currentRow;
      } else {
        currentTable.rows.push(currentRow);
      }
      currentTable.rowCount++;
      currentTable.colCountsPerRow.push(currentRow.length);
      currentTable.colCount = Math.max(currentTable.colCount, currentRow.length);
      currentRow = null;
    } else if ((t.type === 'th_open' || t.type === 'td_open') && currentTable) {
      currentCell = { text: '', align: parseAlignFromToken(t) };
    } else if ((t.type === 'th_close' || t.type === 'td_close') && currentTable && currentCell) {
      currentCell.text = normalizeSpaces(currentCell.text);
      currentRow?.push(currentCell);
      currentCell = null;
    } else if (t.type === 'fence' || t.type === 'code_block') {
      codeBlocks.push({ lang: (t.info || '').trim().split(/\s+/)[0] || '', content: t.content });
    } else if (t.type === 'blockquote_open') {
      inBlockquote = true;
      blockquoteText = [];
    } else if (t.type === 'blockquote_close') {
      blockquotes.push(normalizeSpaces(blockquoteText.join(' ')));
      inBlockquote = false;
    } else if (t.type === 'inline' && t.children) {
      const ch = t.children;
      for (let j = 0; j < ch.length; j++) {
        const c = ch[j];
        if (c.type === 'strong_open') {
          inlineNodes.push({ type: 'strong', text: normalizeSpaces(extractInlineText(ch, j, 'strong_close')) });
        } else if (c.type === 'em_open') {
          inlineNodes.push({ type: 'em', text: normalizeSpaces(extractInlineText(ch, j, 'em_close')) });
        } else if (c.type === 's_open') {
          inlineNodes.push({ type: 's', text: normalizeSpaces(extractInlineText(ch, j, 's_close')) });
        } else if (c.type === 'code_inline') {
          inlineNodes.push({ type: 'code_inline', text: c.content });
        } else if (c.type === 'html_inline') {
          inlineNodes.push({ type: 'html_inline', text: c.content });
        } else if (c.type === 'link_open') {
          links.push({
            order: linkOrder++,
            href: c.attrGet('href') || '',
            text: normalizeSpaces(extractInlineText(ch, j, 'link_close')),
            title: c.attrGet('title') || '',
          });
        } else if (c.type === 'image') {
          const alt =
            c.content ||
            (c.children ? c.children.map((x) => x.content || '').join('') : '');
          images.push({
            order: imageOrder++,
            src: c.attrGet('src') || '',
            alt,
            title: c.attrGet('title') || '',
            attrs: c.attrs || [],
          });
        }
      }
      if (inHeading) inHeading.text += t.content;
      if (inParagraph) paragraphText.push(t.content);
      if (currentCell) currentCell.text += t.content;
    }
  }

  return {
    headings,
    paragraphs,
    lists: rootLists,
    tables,
    codeBlocks,
    links,
    images,
    blockquotes,
    inlineNodes,
  };
}

function normalizeTableForCfc(table) {
  return {
    ...table,
    headers: table.headers.map((h) => ({ ...h, text: normalizeCfcText(h.text) })),
    rows: table.rows.map((r) => r.map((c) => ({ ...c, text: normalizeCfcText(c.text) }))),
  };
}

function normalizeListForCfc(node) {
  return {
    ...node,
    items: node.items.map((it) => ({
      text: normalizeCfcText(it.text),
      children: it.children.map(normalizeListForCfc),
    })),
  };
}

export function compareDocumentPair(srcRaw, tgtRaw, { rel, isSplash, hasDiscoverability }) {
  const diffs = [];
  const intentional = {
    h1ToTitle: null,
    containers: [],
    codeGroups: [],
    legacyDomainLinks: [],
    legacyDomainTexts: 0,
    discoverabilityAppended: Boolean(hasDiscoverability),
    splashHeroAndCardsConverted: Boolean(isSplash),
  };

  const { fm: srcFm, body: srcBody } = splitFm(srcRaw);
  const { fm: tgtFm, body: tgtBody } = splitFm(tgtRaw);

  const srcExt = extractContainersSource(srcBody);
  const tgtBodyForParity = hasDiscoverability ? stripDiscoverabilityTrailingLine(tgtBody) : tgtBody;
  const tgtExt = extractContainersTarget(tgtBodyForParity, isSplash);
  const tgtFullExt = extractContainersTarget(tgtBody, isSplash);

  const srcAst = analyzeAst(srcExt.cleanMarkdown);
  const tgtAst = analyzeAst(tgtExt.cleanMarkdown);
  const tgtFullAst = analyzeAst(tgtFullExt.cleanMarkdown);

  // A: Splash <CardGrid>
  const tgtCardsAll = extractTargetCardGrid(tgtBody);
  let cardGridComparison = [];
  if (isSplash) {
    const srcCards = (Array.isArray(srcFm.features) ? srcFm.features : []).map((f, index) => ({
      index,
      title: f?.title,
      description: f?.details,
      href: f?.link,
    }));
    const maxCards = Math.max(srcCards.length, tgtCardsAll.length);
    for (let i = 0; i < maxCards; i++) {
      const s = srcCards[i] || null;
      const t = tgtCardsAll[i] || null;
      const matched =
        Boolean(s && t) &&
        s.title === t.title &&
        s.description === t.description &&
        s.href === t.href;
      cardGridComparison.push({ file: rel, index: i, matched, source: s, target: t });
      if (!matched) {
        diffs.push({ file: rel, dim: 'cardGrid', message: `CardGrid mismatch at index ${i}`, source: s, target: t });
      }
    }
  }

  // G1 & G2: Strict Semantic Frontmatter & Nested Hero/Actions/Features Validation
  const locale = rel.startsWith('ru/') ? 'ru' : 'en';
  const pageType = isSplash ? 'splash' : 'content';
  const observedSourcePageType = srcFm.layout === 'home' ? 'splash' : 'content';
  const observedTargetPageType = tgtFm.template === 'splash' ? 'splash' : 'content';
  const sourceKeys = Object.keys(srcFm).sort();
  const targetKeys = Object.keys(tgtFm).sort();
  const expectedSrcKeys = [
    ...(isSplash
      ? FRONTMATTER_SEMANTIC_MAPPING.sourceInventory.splashPages.exactKeys
      : FRONTMATTER_SEMANTIC_MAPPING.sourceInventory.contentPages.exactKeys),
  ].sort();
  const expectedTgtKeys = [
    ...(isSplash
      ? FRONTMATTER_SEMANTIC_MAPPING.targetInventory.splashPages.exactKeys
      : FRONTMATTER_SEMANTIC_MAPPING.targetInventory.contentPages.exactKeys),
  ].sort();

  const unexpectedSourceKeys = sourceKeys.filter((k) => !expectedSrcKeys.includes(k));
  const missingSourceKeys = expectedSrcKeys.filter((k) => !sourceKeys.includes(k));
  const unexpectedTargetKeys = targetKeys.filter((k) => !expectedTgtKeys.includes(k));
  const missingTargetKeys = expectedTgtKeys.filter((k) => !targetKeys.includes(k));

  const srcH1 = !isSplash ? srcAst.headings.find((h) => h.level === 1) : null;
  const srcDesc = typeof srcFm.description === 'string' ? srcFm.description.trim() : '';
  const tgtDesc = typeof tgtFm.description === 'string' ? tgtFm.description.trim() : '';
  const hasCyrillic = /[\u0400-\u04FF]/.test(tgtDesc);
  const internalHeroLinks = ((tgtFm.hero && Array.isArray(tgtFm.hero.actions) ? tgtFm.hero.actions : [])
    .map((a) => a?.link)
    .filter((l) => typeof l === 'string' && l.startsWith('/')));

  const sourceHeroKeys = isPlainObject(srcFm.hero) ? Object.keys(srcFm.hero).sort() : [];
  const targetHeroKeys = isPlainObject(tgtFm.hero) ? Object.keys(tgtFm.hero).sort() : [];
  const expectedSrcHeroKeys = [...FRONTMATTER_SEMANTIC_MAPPING.sourceInventory.splashHeroExactKeys].sort();
  const expectedTgtHeroKeys = [...FRONTMATTER_SEMANTIC_MAPPING.targetInventory.splashHeroExactKeys].sort();

  const sourceActionKeyLists = Array.isArray(srcFm.hero?.actions)
    ? srcFm.hero.actions.map((a) => (isPlainObject(a) ? Object.keys(a).sort() : []))
    : [];
  const targetActionKeyLists = Array.isArray(tgtFm.hero?.actions)
    ? tgtFm.hero.actions.map((a) => (isPlainObject(a) ? Object.keys(a).sort() : []))
    : [];
  const sourceFeatureKeyLists = Array.isArray(srcFm.features)
    ? srcFm.features.map((f) => (isPlainObject(f) ? Object.keys(f).sort() : []))
    : [];

  const expSrcActKeys = [...FRONTMATTER_SEMANTIC_MAPPING.sourceInventory.splashActionExactKeys].sort();
  const expTgtActKeys = [...FRONTMATTER_SEMANTIC_MAPPING.targetInventory.splashActionExactKeys].sort();
  const expSrcFeatKeys = [...FRONTMATTER_SEMANTIC_MAPPING.sourceInventory.splashFeatureExactKeys].sort();

  const heroActionsValid = isSplash
    ? Array.isArray(srcFm.hero?.actions) &&
      srcFm.hero.actions.length === FRONTMATTER_SEMANTIC_MAPPING.sourceInventory.splashActionsPerPage &&
      Array.isArray(tgtFm.hero?.actions) &&
      tgtFm.hero.actions.length === FRONTMATTER_SEMANTIC_MAPPING.targetInventory.splashActionsPerPage &&
      tgtFm.hero.actions.length === srcFm.hero.actions.length &&
      srcFm.hero.actions.every((sa, i) => {
        const ta = tgtFm.hero.actions[i];
        if (!isPlainObject(sa) || !isPlainObject(ta)) return false;
        if (JSON.stringify(Object.keys(sa).sort()) !== JSON.stringify(expSrcActKeys)) return false;
        if (JSON.stringify(Object.keys(ta).sort()) !== JSON.stringify(expTgtActKeys)) return false;
        if (sa.theme !== 'brand' && sa.theme !== 'alt') return false;
        if (typeof sa.text !== 'string' || !sa.text.trim() || typeof sa.link !== 'string' || !sa.link.trim()) return false;
        const expectedVariant = sa.theme === 'brand' ? 'primary' : 'secondary';
        return ta.text === sa.text && ta.link === sa.link && ta.variant === expectedVariant;
      })
    : true;

  const featuresTransformedValid = isSplash
    ? Array.isArray(srcFm.features) &&
      srcFm.features.length === FRONTMATTER_SEMANTIC_MAPPING.sourceInventory.splashFeaturesPerPage &&
      srcFm.features.every(
        (f) =>
          isPlainObject(f) &&
          JSON.stringify(Object.keys(f).sort()) === JSON.stringify(expSrcFeatKeys) &&
          typeof f.title === 'string' &&
          f.title.trim().length > 0 &&
          typeof f.details === 'string' &&
          f.details.trim().length > 0 &&
          typeof f.link === 'string' &&
          f.link.trim().length > 0
      ) &&
      tgtFm.features === undefined &&
      tgtCardsAll.length === FRONTMATTER_SEMANTIC_MAPPING.targetInventory.splashCardGridPerPage &&
      tgtCardsAll.length === srcFm.features.length &&
      cardGridComparison.length === srcFm.features.length &&
      cardGridComparison.every((c) => c.matched)
    : srcFm.features === undefined && tgtFm.features === undefined && tgtCardsAll.length === 0;

  const fmChecks = {
    exactSourceKeys: JSON.stringify(sourceKeys) === JSON.stringify(expectedSrcKeys),
    exactTargetKeys: JSON.stringify(targetKeys) === JSON.stringify(expectedTgtKeys),
    noUnexpectedLangOverride: !('lang' in srcFm) && !('lang' in tgtFm),
    titleValid: isSplash
      ? typeof srcFm.hero?.name === 'string' &&
        srcFm.hero.name.trim().length > 0 &&
        typeof tgtFm.title === 'string' &&
        tgtFm.title.trim().length > 0 &&
        tgtFm.title === srcFm.hero.name
      : typeof tgtFm.title === 'string' &&
        tgtFm.title.trim().length > 0 &&
        Boolean(srcH1?.text) &&
        normalizeSpaces(tgtFm.title) === srcH1.text,
    descriptionValid:
      typeof srcFm.description === 'string' &&
      srcDesc.length >= 60 &&
      typeof tgtFm.description === 'string' &&
      tgtDesc.length >= 60 &&
      srcDesc === tgtDesc,
    localeMetadataValid:
      locale === 'ru'
        ? hasCyrillic && internalHeroLinks.every((l) => l.startsWith('/ru/'))
        : !hasCyrillic && internalHeroLinks.every((l) => !l.startsWith('/ru/')),
    splashTemplateValid: isSplash
      ? srcFm.layout === 'home' && tgtFm.template === 'splash'
      : tgtFm.template === undefined && srcFm.layout === undefined,
    heroNestedKeysValid: isSplash
      ? isPlainObject(srcFm.hero) &&
        isPlainObject(tgtFm.hero) &&
        JSON.stringify(sourceHeroKeys) === JSON.stringify(expectedSrcHeroKeys) &&
        JSON.stringify(targetHeroKeys) === JSON.stringify(expectedTgtHeroKeys)
      : srcFm.hero === undefined && tgtFm.hero === undefined,
    heroTitleValid: isSplash
      ? typeof srcFm.hero?.name === 'string' &&
        srcFm.hero.name.trim().length > 0 &&
        typeof srcFm.hero?.text === 'string' &&
        srcFm.hero.text.trim().length > 0 &&
        typeof tgtFm.hero?.title === 'string' &&
        tgtFm.hero.title === `${srcFm.hero.name} — ${srcFm.hero.text}`
      : tgtFm.hero === undefined,
    heroTaglineValid: isSplash
      ? typeof srcFm.hero?.tagline === 'string' &&
        srcFm.hero.tagline.trim().length > 0 &&
        typeof tgtFm.hero?.tagline === 'string' &&
        tgtFm.hero.tagline.trim().length > 0 &&
        tgtFm.hero.tagline === srcFm.hero.tagline
      : true,
    heroActionsValid,
    featuresTransformedValid,
  };

  const sourceActionCount = isSplash && Array.isArray(srcFm.hero?.actions) ? srcFm.hero.actions.length : 0;
  const targetActionCount = isSplash && Array.isArray(tgtFm.hero?.actions) ? tgtFm.hero.actions.length : 0;
  const sourceFeatureCount = isSplash && Array.isArray(srcFm.features) ? srcFm.features.length : 0;
  const targetCardGridCount = isSplash ? cardGridComparison.filter((c) => c.target !== null).length : 0;

  const frontmatterValidation = {
    locale,
    pageType,
    observedSourcePageType,
    observedTargetPageType,
    sourceKeys,
    targetKeys,
    unexpectedSourceKeys,
    missingSourceKeys,
    unexpectedTargetKeys,
    missingTargetKeys,
    sourceHeroKeys,
    targetHeroKeys,
    sourceActionKeyLists,
    targetActionKeyLists,
    sourceFeatureKeyLists,
    sourceActionCount,
    targetActionCount,
    sourceFeatureCount,
    targetCardGridCount,
    checks: fmChecks,
    valid: Object.values(fmChecks).every(Boolean),
  };

  if (!frontmatterValidation.valid) {
    const failedFmChecks = Object.entries(fmChecks)
      .filter(([, ok]) => !ok)
      .map(([k]) => k);
    diffs.push({
      file: rel,
      dim: 'frontmatter',
      message: `Semantic frontmatter validation failed: ${failedFmChecks.join(', ')}`,
      failedChecks: failedFmChecks,
      unexpectedSourceKeys,
      missingSourceKeys,
      unexpectedTargetKeys,
      missingTargetKeys,
    });
  }

  // G3: Admonition containers
  if (JSON.stringify(srcExt.containers) !== JSON.stringify(tgtExt.containers)) {
    diffs.push({ file: rel, dim: 'containers', message: 'Admonition container mismatch', src: srcExt.containers, tgt: tgtExt.containers });
  } else {
    intentional.containers = tgtExt.containers;
  }

  // G4: code-group -> Tabs/TabItem
  if (JSON.stringify(srcExt.codeGroups) !== JSON.stringify(tgtExt.codeGroups)) {
    diffs.push({ file: rel, dim: 'codeGroups', message: 'CodeGroup tabLabels or code blocks mismatch', src: srcExt.codeGroups, tgt: tgtExt.codeGroups });
  } else {
    intentional.codeGroups = tgtExt.codeGroups.map((cg) => ({ tabLabels: cg.tabLabels, blockCount: cg.blocks.length }));
  }

  // Headings
  if (!isSplash) {
    if (!srcH1 || srcH1.text !== normalizeSpaces(tgtFm.title)) {
      diffs.push({ file: rel, dim: 'headings', message: `H1 mismatch: src=${srcH1?.text} vs title=${tgtFm.title}` });
    } else {
      intentional.h1ToTitle = tgtFm.title;
    }
    const srcRestH = srcAst.headings.filter((h) => h.level > 1).map((h) => `${h.level}:${h.text}`);
    const tgtAllH = tgtAst.headings.map((h) => `${h.level}:${h.text}`);
    if (JSON.stringify(srcRestH) !== JSON.stringify(tgtAllH)) {
      diffs.push({ file: rel, dim: 'headings', message: 'H2..H6 hierarchy mismatch', src: srcRestH, tgt: tgtAllH });
    }
  } else {
    const srcH = srcAst.headings.map((h) => `${h.level}:${h.text}`);
    const tgtH = tgtAst.headings.map((h) => `${h.level}:${h.text}`);
    if (JSON.stringify(srcH) !== JSON.stringify(tgtH)) {
      diffs.push({ file: rel, dim: 'headings', message: 'Splash heading mismatch', src: srcH, tgt: tgtH });
    }
  }

  // Paragraphs (explicitly track CF-C domain replacements)
  if (srcAst.paragraphs.length !== tgtAst.paragraphs.length) {
    diffs.push({ file: rel, dim: 'paragraphs', message: `Paragraph count mismatch (src=${srcAst.paragraphs.length}, tgt=${tgtAst.paragraphs.length})` });
  } else {
    for (let i = 0; i < srcAst.paragraphs.length; i++) {
      if (srcAst.paragraphs[i] !== tgtAst.paragraphs[i]) {
        if (normalizeCfcText(srcAst.paragraphs[i]) === tgtAst.paragraphs[i]) {
          intentional.legacyDomainTexts++;
        } else {
          diffs.push({ file: rel, dim: 'paragraphs', message: `Paragraph ${i} mismatch`, src: srcAst.paragraphs[i], tgt: tgtAst.paragraphs[i] });
        }
      }
    }
  }

  // C: Recursive Lists
  const srcListsNorm = srcAst.lists.map(normalizeListForCfc);
  const tgtListsNorm = tgtAst.lists.map(normalizeListForCfc);
  if (JSON.stringify(srcListsNorm) !== JSON.stringify(tgtListsNorm)) {
    diffs.push({ file: rel, dim: 'lists', message: 'Recursive list tree mismatch' });
  }

  // B: Tables (headers, rows, alignment, dimensions)
  const srcTablesNorm = srcAst.tables.map(normalizeTableForCfc);
  const tgtTablesNorm = tgtAst.tables.map(normalizeTableForCfc);
  if (JSON.stringify(srcTablesNorm) !== JSON.stringify(tgtTablesNorm)) {
    diffs.push({ file: rel, dim: 'tables', message: 'Table structure/content/alignment mismatch' });
  }

  // Code blocks
  const srcCodes = srcAst.codeBlocks.map((b) => ({ lang: b.lang, content: normalizeCfcText(b.content) }));
  const tgtCodes = tgtAst.codeBlocks.map((b) => ({ lang: b.lang, content: normalizeCfcText(b.content) }));
  if (JSON.stringify(srcCodes) !== JSON.stringify(tgtCodes)) {
    diffs.push({ file: rel, dim: 'codeBlocks', message: 'Code block mismatch' });
  }

  // F: Ordered Links (order, text, title, raw href with explicit CF-C tracking)
  if (srcAst.links.length !== tgtAst.links.length) {
    diffs.push({ file: rel, dim: 'links', message: `Link count mismatch (src=${srcAst.links.length}, tgt=${tgtAst.links.length})` });
  } else {
    for (let i = 0; i < srcAst.links.length; i++) {
      const s = srcAst.links[i];
      const t = tgtAst.links[i];
      const textOk = s.text === t.text || normalizeCfcText(s.text) === t.text;
      const titleOk = s.title === t.title;
      const hrefExact = s.href === t.href;
      const hrefCfc = s.href.replaceAll('https://labourlens.pages.dev', 'https://labourlens.artanovskaya.com') === t.href;
      if (!textOk || !titleOk || (!hrefExact && !hrefCfc)) {
        diffs.push({ file: rel, dim: 'links', message: `Link ${i} mismatch`, source: s, target: t });
      } else if (!hrefExact && hrefCfc) {
        intentional.legacyDomainLinks.push({
          file: rel,
          order: i,
          from: s.href,
          to: t.href,
          reason: 'CF-C legacy domain replacement',
        });
      }
    }
  }

  // D: Images (order, src, alt, title, attrs)
  if (JSON.stringify(srcAst.images) !== JSON.stringify(tgtAst.images)) {
    diffs.push({ file: rel, dim: 'images', message: 'Image metadata/alt/src mismatch', src: srcAst.images, tgt: tgtAst.images });
  }

  // Blockquotes (explicitly track CF-C domain replacements)
  if (srcAst.blockquotes.length !== tgtAst.blockquotes.length) {
    diffs.push({ file: rel, dim: 'blockquotes', message: 'Blockquote count mismatch' });
  } else {
    for (let i = 0; i < srcAst.blockquotes.length; i++) {
      if (srcAst.blockquotes[i] !== tgtAst.blockquotes[i]) {
        if (normalizeCfcText(srcAst.blockquotes[i]) === tgtAst.blockquotes[i]) {
          intentional.legacyDomainTexts++;
        } else {
          diffs.push({ file: rel, dim: 'blockquotes', message: `Blockquote ${i} mismatch`, src: srcAst.blockquotes[i], tgt: tgtAst.blockquotes[i] });
        }
      }
    }
  }

  // E: Ordered semantic inline formatting nodes
  if (srcAst.inlineNodes.length !== tgtAst.inlineNodes.length) {
    diffs.push({
      file: rel,
      dim: 'inlineFormatting',
      message: `Inline node count mismatch (src=${srcAst.inlineNodes.length}, tgt=${tgtAst.inlineNodes.length})`,
    });
  } else {
    for (let i = 0; i < srcAst.inlineNodes.length; i++) {
      const s = srcAst.inlineNodes[i];
      const t = tgtAst.inlineNodes[i];
      if (s.type !== t.type) {
        diffs.push({ file: rel, dim: 'inlineFormatting', message: `Inline node ${i} type mismatch`, src: s, tgt: t });
      } else if (s.text !== t.text) {
        if (normalizeCfcText(s.text) === t.text) {
          intentional.legacyDomainTexts++;
        } else {
          diffs.push({ file: rel, dim: 'inlineFormatting', message: `Inline node ${i} text mismatch`, src: s, tgt: t });
        }
      }
    }
  }

  return {
    diffs,
    intentional,
    frontmatterValidation,
    cardGridComparison,
    tgtFullAst,
    tgtFullExt,
    counts: {
      headings: tgtFullAst.headings.length,
      paragraphs: tgtFullAst.paragraphs.length,
      lists: tgtFullAst.lists.length,
      tables: tgtFullAst.tables.length,
      codeBlocks: tgtFullAst.codeBlocks.length,
      codeGroups: tgtFullExt.codeGroups.length,
      containers: tgtFullExt.containers.length,
      links: tgtFullAst.links.length,
      images: tgtFullAst.images.length,
      blockquotes: tgtFullAst.blockquotes.length,
      inlineNodes: tgtFullAst.inlineNodes.length,
      frontmatterValid: frontmatterValidation.valid,
    },
  };
}

function sha256File(p) {
  return crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
}

function relToRoute(rel) {
  if (rel === 'index.md') return '/';
  if (rel === 'ru/index.md') return '/ru/';
  return '/' + rel.replace(/\.md$/, '');
}

export function runFullAstAudit(outPath = null) {
  const root = process.cwd();
  const docsDir = path.join(root, 'docs');
  const starlightDir = path.join(root, 'src', 'content', 'docs');
  const publicDir = path.join(root, 'public');
  const docsPublicDir = path.join(docsDir, 'public');

  const sourceFiles = walkSource(docsDir);
  const allRoutes = new Set(sourceFiles.map((f) => relToRoute(path.relative(docsDir, f).replace(/\\/g, '/'))));

  const unexplainedDiffs = [];
  const cardGridComparison = [];
  const perPageResults = [];
  const pageSummaries = new Map();
  const headingSlugsByRoute = new Map();
  const targetAsts = new Map();
  const linkGraph = new Map();
  for (const r of allRoutes) linkGraph.set(r, { inDegree: 0, outDegree: 0 });

  const intentionalTransformations = {
    h1ToTitleCount: 0,
    containerCount: 0,
    codeGroupCount: 0,
    legacyDomainLinksCount: 0,
    legacyDomainLinks: [],
    discoverabilityDeltas: [],
    splashConversions: [],
  };

  for (const srcPath of sourceFiles) {
    const rel = path.relative(docsDir, srcPath).replace(/\\/g, '/');
    const route = relToRoute(rel);
    const isSplash = rel === 'index.md' || rel === 'ru/index.md';
    const hasDiscoverability = DISCOVERABILITY_ROUTES.has(rel);
    const targetRel =
      isSplash || fs.existsSync(path.join(starlightDir, rel.replace(/\.md$/, '.mdx')))
        ? rel.replace(/\.md$/, '.mdx')
        : rel;
    const tgtPath = path.join(starlightDir, targetRel);

    if (!fs.existsSync(tgtPath)) {
      unexplainedDiffs.push({ file: rel, dim: 'existence', message: `Missing target ${targetRel}` });
      continue;
    }

    const srcRaw = fs.readFileSync(srcPath, 'utf8');
    const tgtRaw = fs.readFileSync(tgtPath, 'utf8');
    const cmp = compareDocumentPair(srcRaw, tgtRaw, { rel, isSplash, hasDiscoverability });

    for (const img of cmp.tgtFullAst.images) {
      if (img.src.startsWith('/')) {
        const assetPath = path.join(publicDir, img.src.slice(1));
        if (!fs.existsSync(assetPath)) {
          cmp.diffs.push({ file: rel, dim: 'images', message: `Missing public asset ${img.src}` });
        }
      }
    }

    unexplainedDiffs.push(...cmp.diffs);
    cardGridComparison.push(...cmp.cardGridComparison);

    if (cmp.intentional.h1ToTitle) intentionalTransformations.h1ToTitleCount++;
    intentionalTransformations.containerCount += cmp.intentional.containers.length;
    intentionalTransformations.codeGroupCount += cmp.intentional.codeGroups.length;
    intentionalTransformations.legacyDomainLinks.push(...cmp.intentional.legacyDomainLinks);
    intentionalTransformations.legacyDomainLinksCount += cmp.intentional.legacyDomainLinks.length;
    if (hasDiscoverability) intentionalTransformations.discoverabilityDeltas.push(rel);
    if (isSplash) intentionalTransformations.splashConversions.push(rel);

    const failedDims = new Set(cmp.diffs.map((d) => d.dim));
    perPageResults.push({
      file: rel,
      target: targetRel,
      route,
      passed: cmp.diffs.length === 0,
      failedDimensions: Array.from(failedDims),
      frontmatterValidation: cmp.frontmatterValidation,
      counts: cmp.counts,
    });

    headingSlugsByRoute.set(route, new Set(cmp.tgtFullAst.headings.map((h) => h.slug)));
    targetAsts.set(route, { ast: cmp.tgtFullAst, ext: cmp.tgtFullExt, cardCount: cmp.cardGridComparison.length });
    pageSummaries.set(route, {
      headingsCount: cmp.counts.headings,
      containersCount: cmp.counts.containers,
      codeGroupsCount: cmp.counts.codeGroups,
      tablesCount: cmp.counts.tables,
      listsCount: cmp.counts.lists,
      codeBlocksCount: cmp.counts.codeBlocks,
      cardsCount: cmp.cardGridComparison.length,
    });
  }

  // Binary asset SHA-256 parity
  const publicAssetParity = BINARY_PUBLIC_ASSETS.map((name) => {
    const srcSha = sha256File(path.join(docsPublicDir, name));
    const tgtPath = path.join(publicDir, name);
    const tgtSha = fs.existsSync(tgtPath) ? sha256File(tgtPath) : null;
    const matched = srcSha === tgtSha;
    if (!matched) {
      unexplainedDiffs.push({ file: `public/${name}`, dim: 'images', message: 'Binary asset SHA-256 mismatch' });
    }
    return { asset: name, srcSha, tgtSha, matched };
  });

  // Link graph + broken internal links + cross-locale check
  const brokenInternalLinks = [];
  const crossLocaleBodyLinks = [];
  for (const [route, { ast }] of targetAsts.entries()) {
    const isRu = route === '/ru/' || route.startsWith('/ru/');
    const seenOut = new Set();
    for (const link of ast.links) {
      const href = link.href;
      if (!href.startsWith('/')) continue;
      const [rawPath, hash] = href.split('#');
      const cleanTarget = rawPath === '' ? route : rawPath;
      if (!allRoutes.has(cleanTarget)) {
        brokenInternalLinks.push({ from: route, href });
        continue;
      }
      const targetIsRu = cleanTarget === '/ru/' || cleanTarget.startsWith('/ru/');
      if (isRu !== targetIsRu) {
        crossLocaleBodyLinks.push({ from: route, href });
      }
      if (hash) {
        const slugs = headingSlugsByRoute.get(cleanTarget);
        if (!slugs || !slugs.has(hash.toLowerCase())) {
          brokenInternalLinks.push({ from: route, href, reason: 'missing_anchor' });
        }
      }
      if (!seenOut.has(cleanTarget) && cleanTarget !== route) {
        seenOut.add(cleanTarget);
        linkGraph.get(route).outDegree++;
        linkGraph.get(cleanTarget).inDegree++;
      }
    }
  }

  // EN <-> RU parity
  const enRuParity = [];
  let enRuParityFailures = 0;
  for (const route of allRoutes) {
    if (route === '/ru/' || route.startsWith('/ru/')) continue;
    const ruRoute = route === '/' ? '/ru/' : `/ru${route}`;
    const enSum = pageSummaries.get(route);
    const ruSum = pageSummaries.get(ruRoute);
    const matched = Boolean(enSum && ruSum && JSON.stringify(enSum) === JSON.stringify(ruSum));
    if (!matched) enRuParityFailures++;
    enRuParity.push({
      enRoute: route,
      ruRoute,
      matched,
      enSummary: enSum,
      ruSummary: ruSum,
    });
  }
  const enRuParitySchemaAssertion = assertEnRuParitySchema(enRuParity);

  const sourceInv = enumerateSourceInventory(docsDir);
  const targetInv = enumerateTargetInventory(starlightDir);

  const pairedRoutes = [];
  const missingTargetFiles = [];
  const unpairedTargetFiles = [];

  for (const [route, srcMeta] of sourceInv.byRoute.entries()) {
    if (targetInv.byRoute.has(route)) {
      pairedRoutes.push(route);
    } else {
      missingTargetFiles.push({ file: srcMeta.rel, route, observedPageType: srcMeta.observedPageType });
    }
  }
  for (const [route, tgtMeta] of targetInv.byRoute.entries()) {
    if (!sourceInv.byRoute.has(route)) {
      unpairedTargetFiles.push({ file: tgtMeta.rel, route, observedPageType: tgtMeta.observedPageType });
    }
  }
  pairedRoutes.sort();

  const sourceTargetPairing = {
    sourceCount: sourceInv.totalPages,
    targetCount: targetInv.totalPages,
    pairedCount: pairedRoutes.length,
    pairedRoutes,
    unpairedTargetFiles,
    missingTargetFiles,
    duplicateTargetRoutes: targetInv.duplicateTargetRoutes,
    passed:
      unpairedTargetFiles.length === 0 &&
      missingTargetFiles.length === 0 &&
      targetInv.duplicateTargetRoutes.length === 0 &&
      pairedRoutes.length === FRONTMATTER_SEMANTIC_MAPPING.sourceInventory.totalPages &&
      sourceInv.totalPages === targetInv.totalPages,
  };

  for (const unpaired of unpairedTargetFiles) {
    unexplainedDiffs.push({
      file: unpaired.file,
      dim: 'targetInventory',
      message: `Unpaired target file with no source counterpart: ${unpaired.file} (route=${unpaired.route})`,
    });
  }
  for (const dup of targetInv.duplicateTargetRoutes) {
    unexplainedDiffs.push({
      file: dup.duplicateFile,
      dim: 'targetInventory',
      message: `Duplicate target route ${dup.route}: ${dup.existingFile} and ${dup.duplicateFile}`,
    });
  }

  const observedSource = {
    enumeratedFileCount: sourceInv.enumeratedFileCount,
    totalPages: sourceInv.totalPages,
    contentPages: sourceInv.contentPages,
    splashPages: sourceInv.splashPages,
    splashActionTotal: sourceInv.splashActionTotal,
    splashActionsPerPage: sourceInv.splashActionsPerPage,
    splashFeatureTotal: sourceInv.splashFeatureTotal,
    splashFeaturesPerPage: sourceInv.splashFeaturesPerPage,
    contentKeyCounts: sourceInv.contentKeyCounts,
    splashKeyCounts: sourceInv.splashKeyCounts,
    splashHeroKeyCounts: sourceInv.splashHeroKeyCounts,
    splashActionKeyCounts: sourceInv.splashActionKeyCounts,
    splashFeatureKeyCounts: sourceInv.splashFeatureKeyCounts,
  };
  const observedTarget = {
    enumeratedFileCount: targetInv.enumeratedFileCount,
    totalPages: targetInv.totalPages,
    contentPages: targetInv.contentPages,
    splashPages: targetInv.splashPages,
    splashActionTotal: targetInv.splashActionTotal,
    splashActionsPerPage: targetInv.splashActionsPerPage,
    splashCardGridTotal: targetInv.splashCardGridTotal,
    splashCardGridPerPage: targetInv.splashCardGridPerPage,
    contentKeyCounts: targetInv.contentKeyCounts,
    splashKeyCounts: targetInv.splashKeyCounts,
    splashHeroKeyCounts: targetInv.splashHeroKeyCounts,
    splashActionKeyCounts: targetInv.splashActionKeyCounts,
  };

  const inventoryValidation = validateFrontmatterInventory(observedSource, observedTarget, FRONTMATTER_SEMANTIC_MAPPING);
  for (const err of inventoryValidation.errors) {
    unexplainedDiffs.push({ file: '<inventory>', dim: 'frontmatterInventory', message: err });
  }

  const frontmatterSummary = {
    total: perPageResults.length,
    valid: perPageResults.filter((p) => p.counts.frontmatterValid === true).length,
    invalid: perPageResults.filter((p) => p.counts.frontmatterValid !== true).length,
    observedSource,
    observedTarget,
    inventoryValidation,
  };

  const sourceInventoryEnumeration = {
    totalPages: sourceInv.totalPages,
    enumeratedFileCount: sourceInv.enumeratedFileCount,
    contentPages: sourceInv.contentPages,
    splashPages: sourceInv.splashPages,
    filesCount: sourceInv.files.length,
    files: sourceInv.files,
  };
  const targetInventoryEnumeration = {
    totalPages: targetInv.totalPages,
    enumeratedFileCount: targetInv.enumeratedFileCount,
    mdCount: targetInv.mdCount,
    mdxCount: targetInv.mdxCount,
    contentPages: targetInv.contentPages,
    splashPages: targetInv.splashPages,
    duplicateTargetRoutes: targetInv.duplicateTargetRoutes,
    filesCount: targetInv.files.length,
    files: targetInv.files,
  };

  const lowInDegreeAfter = {
    '/guide/why-labourlens': linkGraph.get('/guide/why-labourlens'),
    '/guide/use-cases': linkGraph.get('/guide/use-cases'),
    '/guide/design-system': linkGraph.get('/guide/design-system'),
    '/ru/guide/why-labourlens': linkGraph.get('/ru/guide/why-labourlens'),
    '/ru/guide/use-cases': linkGraph.get('/ru/guide/use-cases'),
    '/ru/guide/design-system': linkGraph.get('/ru/guide/design-system'),
  };

  const result = {
    checkedPages: sourceFiles.length,
    passed:
      sourceFiles.length === 54 &&
      observedSource.totalPages === 54 &&
      observedTarget.totalPages === 54 &&
      perPageResults.length === 54 &&
      sourceTargetPairing.passed === true &&
      unexplainedDiffs.length === 0 &&
      perPageResults.every((p) => p.counts.frontmatterValid === true) &&
      frontmatterSummary.inventoryValidation.passed === true &&
      cardGridComparison.length === 8 &&
      cardGridComparison.every((c) => c.matched) &&
      brokenInternalLinks.length === 0 &&
      crossLocaleBodyLinks.length === 0 &&
      enRuParityFailures === 0 &&
      enRuParitySchemaAssertion.passed &&
      publicAssetParity.every((a) => a.matched) &&
      lowInDegreeAfter['/guide/why-labourlens'].inDegree >= 2 &&
      lowInDegreeAfter['/guide/use-cases'].inDegree >= 2 &&
      lowInDegreeAfter['/guide/design-system'].inDegree >= 2 &&
      lowInDegreeAfter['/guide/design-system'].outDegree >= 2,
    unexplainedDiffCount: unexplainedDiffs.length,
    unexplainedDiffs,
    frontmatterMapping: FRONTMATTER_SEMANTIC_MAPPING,
    frontmatterSummary,
    sourceInventoryEnumeration,
    targetInventoryEnumeration,
    sourceTargetPairing,
    cardGridComparison,
    perPageResults,
    intentionalTransformations,
    publicAssetParity,
    enRuParity,
    enRuParitySchemaAssertion,
    lowInDegreeAfter,
    brokenInternalLinks,
    crossLocaleBodyLinks,
  };

  if (outPath) {
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(result, null, 2));
  }

  return result;
}

const isCli =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);

if (isCli) {
  const outArgIdx = process.argv.indexOf('--out');
  const outPath = outArgIdx !== -1 ? process.argv[outArgIdx + 1] : null;
  const result = runFullAstAudit(outPath);
  const summary = {
    checkedPages: result.checkedPages,
    passed: result.passed,
    unexplainedDiffCount: result.unexplainedDiffCount,
    unexplainedDiffs: result.unexplainedDiffs,
    sourceInventoryEnumeration: {
      totalPages: result.sourceInventoryEnumeration.totalPages,
      enumeratedFileCount: result.sourceInventoryEnumeration.enumeratedFileCount,
      contentPages: result.sourceInventoryEnumeration.contentPages,
      splashPages: result.sourceInventoryEnumeration.splashPages,
    },
    targetInventoryEnumeration: {
      totalPages: result.targetInventoryEnumeration.totalPages,
      enumeratedFileCount: result.targetInventoryEnumeration.enumeratedFileCount,
      mdCount: result.targetInventoryEnumeration.mdCount,
      mdxCount: result.targetInventoryEnumeration.mdxCount,
      contentPages: result.targetInventoryEnumeration.contentPages,
      splashPages: result.targetInventoryEnumeration.splashPages,
      duplicateTargetRoutes: result.targetInventoryEnumeration.duplicateTargetRoutes,
    },
    sourceTargetPairing: {
      sourceCount: result.sourceTargetPairing.sourceCount,
      targetCount: result.sourceTargetPairing.targetCount,
      pairedCount: result.sourceTargetPairing.pairedCount,
      unpairedTargetFiles: result.sourceTargetPairing.unpairedTargetFiles,
      missingTargetFiles: result.sourceTargetPairing.missingTargetFiles,
      duplicateTargetRoutes: result.sourceTargetPairing.duplicateTargetRoutes,
      passed: result.sourceTargetPairing.passed,
    },
    frontmatterSummary: result.frontmatterSummary,
    cardGridMatched: result.cardGridComparison.filter((c) => c.matched).length,
    cardGridTotal: result.cardGridComparison.length,
    publicAssetMatched: result.publicAssetParity.filter((a) => a.matched).length,
    enRuParityMatched: result.enRuParity.filter((p) => p.matched).length,
    enRuParitySchemaAssertion: result.enRuParitySchemaAssertion,
    lowInDegreeAfter: result.lowInDegreeAfter,
    brokenInternalLinks: result.brokenInternalLinks,
    crossLocaleBodyLinks: result.crossLocaleBodyLinks,
  };
  console.log(JSON.stringify(summary, null, 2));
  if (!result.passed) process.exit(1);
}
