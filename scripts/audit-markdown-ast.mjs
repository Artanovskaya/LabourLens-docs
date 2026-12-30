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

  // G1: Frontmatter
  if (!tgtFm.title || typeof tgtFm.title !== 'string') {
    diffs.push({ file: rel, dim: 'frontmatter', message: 'Missing frontmatter.title' });
  }
  const srcDesc = String(srcFm.description || '').trim();
  const tgtDesc = String(tgtFm.description || '').trim();
  if (tgtDesc.length < 60 || srcDesc !== tgtDesc) {
    diffs.push({
      file: rel,
      dim: 'frontmatter',
      message: `Description mismatch or < 60 chars (srcLen=${srcDesc.length}, tgtLen=${tgtDesc.length})`,
    });
  }
  if (isSplash && (tgtFm.template !== 'splash' || !tgtFm.hero)) {
    diffs.push({ file: rel, dim: 'frontmatter', message: 'Splash page missing template: splash or hero' });
  }

  // G2: Splash Hero
  if (isSplash && srcFm.hero && tgtFm.hero) {
    const expectedHeroTitle = `${srcFm.hero.name} — ${srcFm.hero.text}`;
    if (tgtFm.hero.title !== expectedHeroTitle) {
      diffs.push({ file: rel, dim: 'splashHero', message: 'hero.title mismatch', expected: expectedHeroTitle, actual: tgtFm.hero.title });
    }
    if (tgtFm.hero.tagline !== srcFm.hero.tagline) {
      diffs.push({ file: rel, dim: 'splashHero', message: 'hero.tagline mismatch' });
    }
    const srcActions = (srcFm.hero.actions || []).map((a) => ({
      text: a.text,
      link: a.link,
      variant: a.theme === 'brand' ? 'primary' : 'secondary',
    }));
    const tgtActions = (tgtFm.hero.actions || []).map((a) => ({
      text: a.text,
      link: a.link,
      variant: a.variant,
    }));
    if (JSON.stringify(srcActions) !== JSON.stringify(tgtActions)) {
      diffs.push({ file: rel, dim: 'splashHero', message: 'hero.actions mismatch', srcActions, tgtActions });
    }
  }

  // A: Splash <CardGrid>
  let cardGridComparison = [];
  if (isSplash) {
    const srcCards = (srcFm.features || []).map((f, index) => ({
      index,
      title: f.title,
      description: f.details,
      href: f.link,
    }));
    const tgtCards = extractTargetCardGrid(tgtBody);
    const maxCards = Math.max(srcCards.length, tgtCards.length);
    for (let i = 0; i < maxCards; i++) {
      const s = srcCards[i] || null;
      const t = tgtCards[i] || null;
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

  const srcExt = extractContainersSource(srcBody);
  const tgtBodyForParity = hasDiscoverability ? stripDiscoverabilityTrailingLine(tgtBody) : tgtBody;
  const tgtExt = extractContainersTarget(tgtBodyForParity, isSplash);
  const tgtFullExt = extractContainersTarget(tgtBody, isSplash);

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

  const srcAst = analyzeAst(srcExt.cleanMarkdown);
  const tgtAst = analyzeAst(tgtExt.cleanMarkdown);
  const tgtFullAst = analyzeAst(tgtFullExt.cleanMarkdown);

  // Headings
  if (!isSplash) {
    const srcH1 = srcAst.headings.find((h) => h.level === 1);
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
      frontmatterValid: true,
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
    enRuParity.push({ en: route, ru: ruRoute, matched, en: enSum, ru: ruSum });
  }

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
      unexplainedDiffs.length === 0 &&
      cardGridComparison.length === 8 &&
      cardGridComparison.every((c) => c.matched) &&
      brokenInternalLinks.length === 0 &&
      crossLocaleBodyLinks.length === 0 &&
      enRuParityFailures === 0 &&
      publicAssetParity.every((a) => a.matched) &&
      lowInDegreeAfter['/guide/why-labourlens'].inDegree >= 2 &&
      lowInDegreeAfter['/guide/use-cases'].inDegree >= 2 &&
      lowInDegreeAfter['/guide/design-system'].inDegree >= 2 &&
      lowInDegreeAfter['/guide/design-system'].outDegree >= 2,
    unexplainedDiffCount: unexplainedDiffs.length,
    unexplainedDiffs,
    cardGridComparison,
    perPageResults,
    intentionalTransformations,
    publicAssetParity,
    enRuParity,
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
    cardGridMatched: result.cardGridComparison.filter((c) => c.matched).length,
    cardGridTotal: result.cardGridComparison.length,
    publicAssetMatched: result.publicAssetParity.filter((a) => a.matched).length,
    enRuParityMatched: result.enRuParity.filter((p) => p.matched).length,
    lowInDegreeAfter: result.lowInDegreeAfter,
    brokenInternalLinks: result.brokenInternalLinks,
    crossLocaleBodyLinks: result.crossLocaleBodyLinks,
  };
  console.log(JSON.stringify(summary, null, 2));
  if (!result.passed) process.exit(1);
}
