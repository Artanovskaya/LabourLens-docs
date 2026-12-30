import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';

const root = process.cwd();
const docsDir = path.join(root, 'docs');
const targetDir = path.join(root, 'src', 'content', 'docs');

const reportArgIdx = process.argv.indexOf('--report');
const reportPath = reportArgIdx !== -1 ? process.argv[reportArgIdx + 1] : null;

function walkMarkdown(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.vitepress') || entry.name === 'public' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMarkdown(full, out);
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(full);
  }
  return out.sort();
}

function splitFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { fm: {}, body: raw };
  const fm = YAML.parse(m[1]) || {};
  const body = raw.slice(m[0].length);
  return { fm, body };
}

function escapeMdxProse(text) {
  const lines = text.split('\n');
  const out = [];
  let inFence = false;
  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      out.push(line);
      continue;
    }
    if (inFence) {
      out.push(line);
      continue;
    }
    // Split by inline code spans `...` so we never alter code
    const parts = line.split(/(`[^`]*`)/g);
    for (let i = 0; i < parts.length; i++) {
      if (i % 2 === 1) continue;
      parts[i] = parts[i]
        .replace(/<(?=\s|\d)/g, '&lt;')
        .replace(/\{/g, '&#123;')
        .replace(/\}/g, '&#125;');
    }
    out.push(parts.join(''));
  }
  return out.join('\n');
}

function convertCodeGroupBlock(blockLines) {
  const tabs = [];
  let i = 0;
  while (i < blockLines.length) {
    const line = blockLines[i];
    const fenceStart = line.match(/^```([^\s\[]*)\s*(?:\[([^\]]+)\])?\s*$/);
    if (fenceStart) {
      const lang = fenceStart[1] || '';
      const label = fenceStart[2] || lang || 'Example';
      const codeLines = [];
      i++;
      while (i < blockLines.length && !/^```\s*$/.test(blockLines[i])) {
        codeLines.push(blockLines[i]);
        i++;
      }
      tabs.push({ lang, label, code: codeLines.join('\n') });
    }
    i++;
  }
  const out = ['<Tabs>'];
  for (const tab of tabs) {
    out.push(`<TabItem label=${JSON.stringify(tab.label)}>`);
    out.push('');
    out.push('```' + tab.lang);
    out.push(tab.code);
    out.push('```');
    out.push('');
    out.push('</TabItem>');
  }
  out.push('</Tabs>');
  return out.join('\n');
}

function convertContainers(body, stats) {
  const lines = body.split('\n');
  const out = [];
  let inFence = false;
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      out.push(line);
      i++;
      continue;
    }
    if (!inFence) {
      const cgMatch = line.match(/^:::\s*code-group\s*$/);
      if (cgMatch) {
        stats.codeGroup++;
        const blockLines = [];
        i++;
        let cgFence = false;
        while (i < lines.length) {
          if (/^\s*```/.test(lines[i])) cgFence = !cgFence;
          if (!cgFence && /^:::\s*$/.test(lines[i])) break;
          blockLines.push(lines[i]);
          i++;
        }
        out.push(convertCodeGroupBlock(blockLines));
        i++;
        continue;
      }

      const calloutMatch = line.match(/^:::\s*(info|warning|tip)(?:\s+(.*))?$/);
      if (calloutMatch) {
        const kind = calloutMatch[1];
        const title = (calloutMatch[2] || '').trim();
        let targetKind = kind;
        if (kind === 'info') {
          targetKind = 'note';
          stats.info++;
        } else if (kind === 'warning') {
          targetKind = 'caution';
          stats.warning++;
        } else if (kind === 'tip') {
          targetKind = 'tip';
          stats.tip++;
        }
        out.push(title ? `:::${targetKind}[${title}]` : `:::${targetKind}`);
        i++;
        continue;
      }
    }
    out.push(line);
    i++;
  }

  return out.join('\n');
}

function extractLeadingH1(body) {
  const lines = body.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed) continue;
    const m = lines[i].match(/^#\s+(.+?)\s*$/);
    if (!m) {
      throw new Error(`Expected leading # Heading, found: ${lines[i]}`);
    }
    const title = m[1].trim();
    const rest = [...lines.slice(0, i), ...lines.slice(i + 1)];
    while (rest.length > 0 && rest[0].trim() === '') rest.shift();
    return { title, body: rest.join('\n') };
  }
  throw new Error('Empty markdown body; no # Heading found');
}

const DISCOVERABILITY_APPEND = {
  'guide/overview.md':
    '\n\n**Related Guides:** [Why Choose LabourLens?](/guide/why-labourlens) · [Who It Helps (Playbooks)](/guide/use-cases)\n',
  'ru/guide/overview.md':
    '\n\n**Связанные руководства:** [Почему выбирают LabourLens](/ru/guide/why-labourlens) · [Кому и как помогает](/ru/guide/use-cases)\n',
  'guide/community.md':
    '\n\n**Related Guides:** [Design System (Light / Dark)](/guide/design-system)\n',
  'ru/guide/community.md':
    '\n\n**Связанные руководства:** [Дизайн-система (Light / Dark)](/ru/guide/design-system)\n',
  'guide/design-system.md':
    '\n\n**Related Guides:** [How to Contribute & Cite](/guide/community) · [Public Roadmap](/guide/roadmap)\n',
  'ru/guide/design-system.md':
    '\n\n**Связанные руководства:** [Участие и цитирование](/ru/guide/community) · [Публичный Roadmap](/ru/guide/roadmap)\n',
};

// Remove legacy PoC index.md / ru/index.md so no duplicate route exists with index.mdx
for (const legacyIdx of [
  path.join(targetDir, 'index.md'),
  path.join(targetDir, 'ru', 'index.md'),
]) {
  if (fs.existsSync(legacyIdx)) fs.unlinkSync(legacyIdx);
}

const sourceFiles = walkMarkdown(docsDir);
const report = {
  sourceCount: sourceFiles.length,
  migratedCount: 0,
  containers: { info: 0, warning: 0, tip: 0, codeGroup: 0, total: 0 },
  cfcReplacementsTotal: 0,
  discoverabilityDeltas: [],
  files: [],
};

for (const srcPath of sourceFiles) {
  const rel = path.relative(docsDir, srcPath).replace(/\\/g, '/');
  const raw = fs.readFileSync(srcPath, 'utf8');
  const { fm, body: rawBody } = splitFrontmatter(raw);

  const isSplash = rel === 'index.md' || rel === 'ru/index.md';
  const hasCodeGroup = /^:::\s*code-group\s*$/m.test(rawBody);
  const targetRel = isSplash || hasCodeGroup ? rel.replace(/\.md$/, '.mdx') : rel;
  const outPath = path.join(targetDir, targetRel);

  const fileContainerStats = { info: 0, warning: 0, tip: 0, codeGroup: 0 };
  let outContent = '';
  let extractedTitle = '';

  if (isSplash) {
    const heroName = fm.hero?.name || 'LabourLens Docs';
    const heroText = fm.hero?.text || '';
    const heroTitle = heroText ? `${heroName} — ${heroText}` : heroName;
    const starlightFm = {
      title: heroName,
      description: fm.description,
      template: 'splash',
      hero: {
        title: heroTitle,
        tagline: fm.hero?.tagline || '',
        actions: (fm.hero?.actions || []).map((a) => ({
          text: a.text,
          link: a.link,
          variant: a.theme === 'brand' ? 'primary' : 'secondary',
        })),
      },
    };
    const cards = (fm.features || [])
      .map(
        (f) =>
          `  <LinkCard\n    title=${JSON.stringify(f.title)}\n    description=${JSON.stringify(f.details)}\n    href=${JSON.stringify(f.link)}\n  />`
      )
      .join('\n');

    const safeBody = escapeMdxProse(rawBody.trim());
    outContent =
      `---\n${YAML.stringify(starlightFm).trim()}\n---\n\n` +
      `import { CardGrid, LinkCard } from '@astrojs/starlight/components';\n\n` +
      `<CardGrid>\n${cards}\n</CardGrid>\n\n` +
      `${safeBody}\n`;
    extractedTitle = heroName;
  } else {
    const { title, body: bodyWithoutH1 } = extractLeadingH1(rawBody);
    extractedTitle = title;
    let converted = convertContainers(bodyWithoutH1, fileContainerStats);
    if (hasCodeGroup) {
      converted = escapeMdxProse(converted);
    }
    if (DISCOVERABILITY_APPEND[rel]) {
      converted = converted.trimEnd() + DISCOVERABILITY_APPEND[rel];
      report.discoverabilityDeltas.push(rel);
    }
    const starlightFm = {
      title,
      description: fm.description,
    };
    const importLine = hasCodeGroup
      ? "import { Tabs, TabItem } from '@astrojs/starlight/components';\n\n"
      : '';
    outContent = `---\n${YAML.stringify(starlightFm).trim()}\n---\n\n${importLine}${converted.trim()}\n`;
  }

  // CF-C legacy URL cleanup (both https://labourlens.pages.dev and bare labourlens.pages.dev)
  const cfcMatches = outContent.match(/labourlens\.pages\.dev/g);
  const cfcCount = cfcMatches ? cfcMatches.length : 0;
  if (cfcCount > 0) {
    outContent = outContent.replaceAll('labourlens.pages.dev', 'labourlens.artanovskaya.com');
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, outContent, 'utf8');

  report.migratedCount++;
  report.containers.info += fileContainerStats.info;
  report.containers.warning += fileContainerStats.warning;
  report.containers.tip += fileContainerStats.tip;
  report.containers.codeGroup += fileContainerStats.codeGroup;
  report.cfcReplacementsTotal += cfcCount;
  report.files.push({
    source: rel,
    target: targetRel,
    title: extractedTitle,
    containers: fileContainerStats,
    cfcReplacements: cfcCount,
  });
}

report.containers.total =
  report.containers.info +
  report.containers.warning +
  report.containers.tip +
  report.containers.codeGroup;

if (reportPath) {
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
}

console.log(
  `Migrated ${report.migratedCount}/${report.sourceCount} files ` +
    `(containers: info=${report.containers.info}, warning=${report.containers.warning}, ` +
    `tip=${report.containers.tip}, codeGroup=${report.containers.codeGroup}, total=${report.containers.total}; ` +
    `CF-C replacements=${report.cfcReplacementsTotal}; discoverabilityDeltas=${report.discoverabilityDeltas.length}).`
);
