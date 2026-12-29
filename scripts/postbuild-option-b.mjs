import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const distDir = path.resolve('dist');

function fail(msg) {
  console.error(`postbuild-option-b ERROR: ${msg}`);
  process.exit(1);
}

// 1. Rewrite dist/sitemap-*.xml for Option B /ru/ root
const sitemapFiles = fs
  .readdirSync(distDir)
  .filter((name) => /^sitemap-.*\.xml$/.test(name))
  .map((name) => path.join(distDir, name));

if (sitemapFiles.length === 0) {
  fail('No dist/sitemap-*.xml files found');
}

for (const file of sitemapFiles) {
  const xml = fs.readFileSync(file, 'utf8');
  const next = xml
    .replaceAll(
      'https://labourlens.artanovskaya.com/ru</loc>',
      'https://labourlens.artanovskaya.com/ru/</loc>'
    )
    .replaceAll(
      'href="https://labourlens.artanovskaya.com/ru"',
      'href="https://labourlens.artanovskaya.com/ru/"'
    );
  if (next !== xml) {
    fs.writeFileSync(file, next, 'utf8');
  }
}

// 2. Verify dist/ru/index.html exists and dist/ru.html does not
const ruIndexHtml = path.join(distDir, 'ru', 'index.html');
const ruHtml = path.join(distDir, 'ru.html');
if (!fs.existsSync(ruIndexHtml)) {
  fail('dist/ru/index.html is missing');
}
if (fs.existsSync(ruHtml)) {
  fail('dist/ru.html still exists (expected rename to dist/ru/index.html)');
}

// 3. Verify dist/sitemap-0.xml invariants
const sitemap0Path = path.join(distDir, 'sitemap-0.xml');
if (!fs.existsSync(sitemap0Path)) {
  fail('dist/sitemap-0.xml is missing');
}
const sitemap0 = fs.readFileSync(sitemap0Path, 'utf8');
if (!sitemap0.includes('https://labourlens.artanovskaya.com/ru/</loc>')) {
  fail('dist/sitemap-0.xml missing https://labourlens.artanovskaya.com/ru/</loc>');
}
if (sitemap0.includes('https://labourlens.artanovskaya.com/ru</loc>')) {
  fail('dist/sitemap-0.xml still contains https://labourlens.artanovskaya.com/ru</loc>');
}
if (sitemap0.includes('.html')) {
  fail('dist/sitemap-0.xml contains .html');
}

const sitemapLocs = new Set(
  Array.from(sitemap0.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1])
);

// 4. Verify canonical in all 4 built HTML files
const htmlTargets = [
  path.join(distDir, 'index.html'),
  path.join(distDir, 'guide', 'overview.html'),
  path.join(distDir, 'ru', 'index.html'),
  path.join(distDir, 'ru', 'guide', 'overview.html'),
];

for (const htmlFile of htmlTargets) {
  if (!fs.existsSync(htmlFile)) {
    fail(`Missing built HTML file: ${htmlFile}`);
  }
  const html = fs.readFileSync(htmlFile, 'utf8');
  const match =
    html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i) ||
    html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
  if (!match) {
    fail(`Missing <link rel="canonical"> in ${htmlFile}`);
  }
  const canonical = match[1];
  if (canonical.includes('.html')) {
    fail(`Canonical contains .html in ${htmlFile}: ${canonical}`);
  }
  if (!sitemapLocs.has(canonical)) {
    fail(`Canonical ${canonical} in ${htmlFile} not found in dist/sitemap-0.xml`);
  }
}

// 5. Verify Pagefind entry and fragments
const pagefindEntryPath = path.join(distDir, 'pagefind', 'pagefind-entry.json');
if (!fs.existsSync(pagefindEntryPath)) {
  fail('dist/pagefind/pagefind-entry.json is missing');
}
const pagefindEntry = JSON.parse(fs.readFileSync(pagefindEntryPath, 'utf8'));
if (pagefindEntry?.languages?.en?.page_count !== 2) {
  fail(`Expected pagefind en.page_count === 2, got ${pagefindEntry?.languages?.en?.page_count}`);
}
if (pagefindEntry?.languages?.ru?.page_count !== 2) {
  fail(`Expected pagefind ru.page_count === 2, got ${pagefindEntry?.languages?.ru?.page_count}`);
}

const fragmentDir = path.join(distDir, 'pagefind', 'fragment');
if (!fs.existsSync(fragmentDir)) {
  fail('dist/pagefind/fragment directory is missing');
}
for (const file of fs.readdirSync(fragmentDir)) {
  if (!file.endsWith('.pf_fragment')) continue;
  const buf = fs.readFileSync(path.join(fragmentDir, file));
  let text = buf.toString('utf8');
  if (text.includes('/ru.html')) {
    fail(`Dead /ru.html reference found in Pagefind fragment ${file}`);
  }
  try {
    const gunzipped = zlib.gunzipSync(buf).toString('utf8');
    if (gunzipped.includes('/ru.html')) {
      fail(`Dead /ru.html reference found in gunzipped Pagefind fragment ${file}`);
    }
  } catch {
    // Fragment is not gzip-wrapped (or uses another encoding); raw buffer check already ran
  }
}

console.log('postbuild-option-b: all Option B invariants verified.');
