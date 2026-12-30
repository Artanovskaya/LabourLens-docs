import fs from 'node:fs';
import path from 'node:path';
import MarkdownIt from 'markdown-it';
import YAML from 'yaml';

const root = process.cwd();
const docsDir = path.join(root, 'docs');
const starlightDir = path.join(root, 'src', 'content', 'docs');
const publicDir = path.join(root, 'public');

const outArgIdx = process.argv.indexOf('--out');
const outPath = outArgIdx !== -1 ? process.argv[outArgIdx + 1] : null;

const md = new MarkdownIt({ html: true, linkify: false });

const DISCOVERABILITY_ROUTES = new Set([
  'guide/overview.md',
  'ru/guide/overview.md',
  'guide/community.md',
  'ru/guide/community.md',
  'guide/design-system.md',
  'ru/guide/design-system.md',
]);

function walkSource(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.vitepress') || entry.name === 'public' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkSource(full, out);
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(full);
  }
  return out.sort();
}

function splitFm(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { fm: {}, body: raw };
  return { fm: YAML.parse(m[1]) || {}, body: raw.slice(m[0].length) };
}

function extractContainersSource(body) {
  const containers = [];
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
      const cg = line.match(/^:::\s*code-group\s*$/);
      if (cg) {
        containers.push({ kind: 'code-group', title: '' });
        i++;
        let cgFence = false;
        while (i < lines.length) {
          if (/^\s*```/.test(lines[i])) cgFence = !cgFence;
          if (!cgFence && /^:::\s*$/.test(lines[i])) break;
          const fm = lines[i].match(/^```([^\s\[]*)\s*(?:\[([^\]]+)\])?\s*$/);
          cleanLines.push(fm ? '```' + (fm[1] || '') : lines[i]);
          i++;
        }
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
  return { containers, cleanMarkdown: cleanLines.join('\n') };
}

function extractContainersTarget(body, isSplash) {
  const containers = [];
  let text = body.replace(/^import\s+\{[^}]+\}\s+from\s+['"][^'"]+['"];\s*\n*/gm, '');
  if (isSplash) {
    text = text.replace(/<CardGrid>[\s\S]*?<\/CardGrid>\s*/g, '');
  }
  text = text
    .replace(/<\/Tabs>/g, '')
    .replace(/<TabItem\s+label=(?:"[^"]*"|'[^']*')>/g, '')
    .replace(/<\/TabItem>/g, '');

  const lines = text.split('\n');
  const cleanLines = [];
  let inFence = false;
  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      cleanLines.push(line);
      continue;
    }
    if (!inFence) {
      if (line.trim() === '<Tabs>') {
        containers.push({ kind: 'code-group', title: '' });
        continue;
      }
      const cm = line.match(/^:::\s*(note|caution|tip)(?:\[([^\]]*)\])?\s*$/);
      if (cm) {
        containers.push({ kind: cm[1], title: (cm[2] || '').trim() });
        continue;
      }
      if (/^:::\s*$/.test(line)) {
        continue;
      }
    }
    cleanLines.push(line);
  }
  // Unescape MDX entities back to plain text for AST parity
  const unescaped = cleanLines
    .join('\n')
    .replace(/&lt;/g, '<')
    .replace(/&#123;/g, '{')
    .replace(/&#125;/g, '}');
  return { containers, cleanMarkdown: unescaped };
}

function stripDiscoverabilityTrailingLine(markdown) {
  return markdown.replace(/\n*\*\*(Related Guides|Связанные руководства):\*\*[^\n]*\s*$/, '');
}

function normalizeText(s) {
  return s
    .replaceAll('labourlens.pages.dev', 'labourlens.artanovskaya.com')
    .replace(/\s+/g, ' ')
    .trim();
}

function slugifyHeading(s) {
  return s
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function analyzeAst(markdown) {
  const tokens = md.parse(markdown, {});
  const headings = [];
  const paragraphs = [];
  const lists = [];
  const tables = [];
  const codeBlocks = [];
  const links = [];
  const images = [];
  const blockquotes = [];
  const inlineCounts = { strong: 0, em: 0, code_inline: 0 };

  let listDepth = 0;
  let currentTable = null;
  let currentRowCells = 0;
  let inBlockquote = false;
  let blockquoteText = [];
  let inHeading = null;
  let inParagraph = false;
  let paragraphText = [];

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.type === 'heading_open') {
      inHeading = { level: Number(t.tag.slice(1)), text: '' };
    } else if (t.type === 'heading_close') {
      headings.push({ level: inHeading.level, text: normalizeText(inHeading.text), slug: slugifyHeading(inHeading.text) });
      inHeading = null;
    } else if (t.type === 'paragraph_open') {
      inParagraph = true;
      paragraphText = [];
    } else if (t.type === 'paragraph_close') {
      const txt = normalizeText(paragraphText.join(''));
      if (inBlockquote) blockquoteText.push(txt);
      else if (txt) paragraphs.push(txt);
      inParagraph = false;
    } else if (t.type === 'bullet_list_open' || t.type === 'ordered_list_open') {
      listDepth++;
      lists.push({ ordered: t.type === 'ordered_list_open', depth: listDepth });
    } else if (t.type === 'bullet_list_close' || t.type === 'ordered_list_close') {
      listDepth--;
    } else if (t.type === 'table_open') {
      currentTable = { rows: 0, cells: 0 };
    } else if (t.type === 'table_close') {
      tables.push(currentTable);
      currentTable = null;
    } else if (t.type === 'tr_open' && currentTable) {
      currentTable.rows++;
      currentRowCells = 0;
    } else if ((t.type === 'th_open' || t.type === 'td_open') && currentTable) {
      currentTable.cells++;
      currentRowCells++;
    } else if (t.type === 'fence' || t.type === 'code_block') {
      codeBlocks.push({
        lang: (t.info || '').trim().split(/\s+/)[0] || '',
        content: t.content.replaceAll('labourlens.pages.dev', 'labourlens.artanovskaya.com'),
      });
    } else if (t.type === 'blockquote_open') {
      inBlockquote = true;
      blockquoteText = [];
    } else if (t.type === 'blockquote_close') {
      blockquotes.push(normalizeText(blockquoteText.join(' ')));
      inBlockquote = false;
    } else if (t.type === 'inline' && t.children) {
      for (const c of t.children) {
        if (c.type === 'strong_open') inlineCounts.strong++;
        else if (c.type === 'em_open') inlineCounts.em++;
        else if (c.type === 'code_inline') inlineCounts.code_inline++;
        else if (c.type === 'link_open') {
          const href = c.attrGet('href') || '';
          links.push(normalizeText(href));
        } else if (c.type === 'image') {
          images.push(c.attrGet('src') || '');
        }
      }
      if (inHeading) inHeading.text += t.content;
      if (inParagraph) paragraphText.push(t.content);
    }
  }

  return { headings, paragraphs, lists, tables, codeBlocks, links, images, blockquotes, inlineCounts };
}

function relToRoute(rel) {
  if (rel === 'index.md') return '/';
  if (rel === 'ru/index.md') return '/ru/';
  return '/' + rel.replace(/\.md$/, '');
}

const sourceFiles = walkSource(docsDir);
const allRoutes = new Set(sourceFiles.map((f) => relToRoute(path.relative(docsDir, f).replace(/\\/g, '/'))));

const diffs = [];
const pageSummaries = new Map();
const linkGraph = new Map();
for (const r of allRoutes) linkGraph.set(r, { inDegree: 0, outDegree: 0 });

const headingSlugsByRoute = new Map();
const targetAsts = new Map();

for (const srcPath of sourceFiles) {
  const rel = path.relative(docsDir, srcPath).replace(/\\/g, '/');
  const route = relToRoute(rel);
  const isSplash = rel === 'index.md' || rel === 'ru/index.md';
  const targetRel = isSplash || fs.existsSync(path.join(starlightDir, rel.replace(/\.md$/, '.mdx')))
    ? rel.replace(/\.md$/, '.mdx')
    : rel;
  const tgtPath = path.join(starlightDir, targetRel);

  if (!fs.existsSync(tgtPath)) {
    diffs.push({ file: rel, dim: 'existence', message: `Missing migrated target ${targetRel}` });
    continue;
  }

  const srcRaw = fs.readFileSync(srcPath, 'utf8');
  const tgtRaw = fs.readFileSync(tgtPath, 'utf8');
  const { fm: srcFm, body: srcBody } = splitFm(srcRaw);
  const { fm: tgtFm, body: tgtBody } = splitFm(tgtRaw);

  // Dim 11: Frontmatter
  if (!tgtFm.title || typeof tgtFm.title !== 'string') {
    diffs.push({ file: rel, dim: 11, message: 'Missing frontmatter.title' });
  }
  if (!tgtFm.description || String(tgtFm.description).trim().length < 60) {
    diffs.push({ file: rel, dim: 11, message: 'frontmatter.description < 60 chars' });
  }
  if (isSplash && (tgtFm.template !== 'splash' || !tgtFm.hero)) {
    diffs.push({ file: rel, dim: 11, message: 'Splash page missing template: splash or hero' });
  }

  const srcExt = extractContainersSource(srcBody);
  const tgtBodyForParity = DISCOVERABILITY_ROUTES.has(rel)
    ? stripDiscoverabilityTrailingLine(tgtBody)
    : tgtBody;
  const tgtExt = extractContainersTarget(tgtBodyForParity, isSplash);
  const tgtFullExt = extractContainersTarget(tgtBody, isSplash);

  // Dim 10: Containers
  if (JSON.stringify(srcExt.containers) !== JSON.stringify(tgtExt.containers)) {
    diffs.push({ file: rel, dim: 10, message: 'Container count/kind/title mismatch', src: srcExt.containers, tgt: tgtExt.containers });
  }

  const srcAst = analyzeAst(srcExt.cleanMarkdown);
  const tgtAst = analyzeAst(tgtExt.cleanMarkdown);
  const tgtFullAst = analyzeAst(tgtFullExt.cleanMarkdown);
  targetAsts.set(route, { ast: tgtFullAst, containers: tgtFullExt.containers });

  // Dim 1: Headings
  if (!isSplash) {
    const srcH1 = srcAst.headings.find((h) => h.level === 1);
    if (!srcH1 || srcH1.text !== normalizeText(tgtFm.title)) {
      diffs.push({ file: rel, dim: 1, message: `H1 mismatch: src=${srcH1?.text} vs title=${tgtFm.title}` });
    }
    const srcRestH = srcAst.headings.filter((h) => h.level > 1).map((h) => `${h.level}:${h.text}`);
    const tgtAllH = tgtAst.headings.map((h) => `${h.level}:${h.text}`);
    if (JSON.stringify(srcRestH) !== JSON.stringify(tgtAllH)) {
      diffs.push({ file: rel, dim: 1, message: 'H2..H6 hierarchy mismatch', src: srcRestH, tgt: tgtAllH });
    }
    headingSlugsByRoute.set(route, new Set(tgtFullAst.headings.map((h) => h.slug)));
  } else {
    const srcH = srcAst.headings.map((h) => `${h.level}:${h.text}`);
    const tgtH = tgtAst.headings.map((h) => `${h.level}:${h.text}`);
    if (JSON.stringify(srcH) !== JSON.stringify(tgtH)) {
      diffs.push({ file: rel, dim: 1, message: 'Splash heading mismatch', src: srcH, tgt: tgtH });
    }
    headingSlugsByRoute.set(route, new Set(tgtFullAst.headings.map((h) => h.slug)));
  }

  // Dim 2: Paragraphs
  const srcParas = srcAst.paragraphs.map(normalizeText);
  const tgtParas = tgtAst.paragraphs.map(normalizeText);
  if (JSON.stringify(srcParas) !== JSON.stringify(tgtParas)) {
    diffs.push({ file: rel, dim: 2, message: `Paragraph mismatch (src=${srcParas.length}, tgt=${tgtParas.length})` });
  }

  // Dim 3: Lists & nesting
  if (JSON.stringify(srcAst.lists) !== JSON.stringify(tgtAst.lists)) {
    diffs.push({ file: rel, dim: 3, message: 'List structure mismatch' });
  }

  // Dim 4: Tables
  if (JSON.stringify(srcAst.tables) !== JSON.stringify(tgtAst.tables)) {
    diffs.push({ file: rel, dim: 4, message: 'Table structure mismatch' });
  }

  // Dim 5: Code blocks & lang tags
  if (JSON.stringify(srcAst.codeBlocks) !== JSON.stringify(tgtAst.codeBlocks)) {
    diffs.push({ file: rel, dim: 5, message: 'Code block mismatch' });
  }

  // Dim 6: Links (excluding documented discoverability additions)
  if (JSON.stringify(srcAst.links) !== JSON.stringify(tgtAst.links)) {
    diffs.push({ file: rel, dim: 6, message: 'Link list mismatch', src: srcAst.links, tgt: tgtAst.links });
  }

  // Dim 7: Images & public assets
  if (JSON.stringify(srcAst.images) !== JSON.stringify(tgtAst.images)) {
    diffs.push({ file: rel, dim: 7, message: 'Image list mismatch' });
  }
  for (const img of tgtFullAst.images) {
    if (img.startsWith('/')) {
      const assetPath = path.join(publicDir, img.slice(1));
      if (!fs.existsSync(assetPath)) {
        diffs.push({ file: rel, dim: 7, message: `Missing public asset for image ${img}` });
      }
    }
  }

  // Dim 8: Blockquotes
  if (JSON.stringify(srcAst.blockquotes) !== JSON.stringify(tgtAst.blockquotes)) {
    diffs.push({ file: rel, dim: 8, message: 'Blockquote mismatch' });
  }

  // Dim 9: Inline emphasis & code
  if (JSON.stringify(srcAst.inlineCounts) !== JSON.stringify(tgtAst.inlineCounts)) {
    diffs.push({ file: rel, dim: 9, message: 'Inline emphasis/code count mismatch', src: srcAst.inlineCounts, tgt: tgtAst.inlineCounts });
  }

  pageSummaries.set(route, {
    headingsCount: tgtFullAst.headings.length,
    containersCount: tgtFullExt.containers.length,
    tablesCount: tgtFullAst.tables.length,
    codeBlocksCount: tgtFullAst.codeBlocks.length,
  });
}

// Link graph + broken internal links + cross-locale check across full target ASTs
const brokenInternalLinks = [];
const crossLocaleBodyLinks = [];
for (const [route, { ast }] of targetAsts.entries()) {
  const isRu = route === '/ru/' || route.startsWith('/ru/');
  const seenOut = new Set();
  for (const href of ast.links) {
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

// Dim 12: EN <-> RU structural parity
const enRuParityDiffs = [];
for (const route of allRoutes) {
  if (route === '/ru/' || route.startsWith('/ru/')) continue;
  const ruRoute = route === '/' ? '/ru/' : `/ru${route}`;
  const enSum = pageSummaries.get(route);
  const ruSum = pageSummaries.get(ruRoute);
  if (!enSum || !ruSum || JSON.stringify(enSum) !== JSON.stringify(ruSum)) {
    enRuParityDiffs.push({ en: route, ru: ruRoute, enSum, ruSum });
  }
}

// Verify 3 low-inDegree pages raised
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
  unexplainedDiffCount: diffs.length,
  unexplainedDiffs: diffs,
  brokenInternalLinks,
  crossLocaleBodyLinks,
  enRuLinkParityDiff: enRuParityDiffs,
  lowInDegreeAfter,
  passed:
    sourceFiles.length === 54 &&
    diffs.length === 0 &&
    brokenInternalLinks.length === 0 &&
    crossLocaleBodyLinks.length === 0 &&
    enRuParityDiffs.length === 0 &&
    lowInDegreeAfter['/guide/why-labourlens'].inDegree >= 2 &&
    lowInDegreeAfter['/guide/use-cases'].inDegree >= 2 &&
    lowInDegreeAfter['/guide/design-system'].inDegree >= 2 &&
    lowInDegreeAfter['/guide/design-system'].outDegree >= 2,
};

if (outPath) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(result, null, 2));
}

console.log(JSON.stringify(result, null, 2));
if (!result.passed) process.exit(1);
