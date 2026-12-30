import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { EN_SECTIONS, RU_SECTIONS, SITE_URL } from '../src/data/site-map.mjs';

const distDir = path.resolve('dist');
const SITE_ORIGIN = SITE_URL;

function fail(msg) {
  console.error(`postbuild-option-b ERROR: ${msg}`);
  process.exit(1);
}

const expectedEnUrls = ['/', ...EN_SECTIONS.flatMap((s) => s.items.map((i) => i.link))];
const expectedRuUrls = ['/ru/', ...RU_SECTIONS.flatMap((s) => s.items.map((i) => i.link))];
const approvedRoutes = [...expectedEnUrls, ...expectedRuUrls];

if (expectedEnUrls.length !== expectedRuUrls.length || approvedRoutes.length === 0) {
  fail(`Expected matching non-empty EN/RU routes in src/data/site-map.mjs (EN=${expectedEnUrls.length}, RU=${expectedRuUrls.length})`);
}

function routeToDistHtml(route) {
  if (route === '/') return path.join(distDir, 'index.html');
  if (route === '/ru/') return path.join(distDir, 'ru', 'index.html');
  const clean = route.replace(/^\/+/, '').replace(/\/$/, '');
  return path.join(distDir, `${clean}.html`);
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
    .replaceAll(`${SITE_ORIGIN}/ru</loc>`, `${SITE_ORIGIN}/ru/</loc>`)
    .replaceAll(`href="${SITE_ORIGIN}/ru"`, `href="${SITE_ORIGIN}/ru/"`);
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

// 3. Verify dist/sitemap-0.xml and sync byte-identical dist/sitemap.xml
const sitemap0Path = path.join(distDir, 'sitemap-0.xml');
const sitemapXmlPath = path.join(distDir, 'sitemap.xml');
const sitemapIndexPath = path.join(distDir, 'sitemap-index.xml');
if (!fs.existsSync(sitemap0Path)) {
  fail('dist/sitemap-0.xml is missing');
}
if (!fs.existsSync(sitemapIndexPath)) {
  fail('dist/sitemap-index.xml is missing');
}
const sitemapIndex = fs.readFileSync(sitemapIndexPath, 'utf8');
if (!sitemapIndex.includes(`${SITE_ORIGIN}/sitemap-0.xml`)) {
  fail(`dist/sitemap-index.xml does not reference ${SITE_ORIGIN}/sitemap-0.xml`);
}

const sitemap0 = fs.readFileSync(sitemap0Path, 'utf8');
if (!sitemap0.includes(`${SITE_ORIGIN}/ru/</loc>`)) {
  fail(`dist/sitemap-0.xml missing ${SITE_ORIGIN}/ru/</loc>`);
}
if (sitemap0.includes(`${SITE_ORIGIN}/ru</loc>`)) {
  fail(`dist/sitemap-0.xml still contains ${SITE_ORIGIN}/ru</loc>`);
}
if (sitemap0.includes('.html')) {
  fail('dist/sitemap-0.xml contains .html');
}

fs.copyFileSync(sitemap0Path, sitemapXmlPath);
const sitemap0Buf = fs.readFileSync(sitemap0Path);
const sitemapXmlBuf = fs.readFileSync(sitemapXmlPath);
if (!sitemap0Buf.equals(sitemapXmlBuf)) {
  fail('dist/sitemap.xml is not byte-identical to dist/sitemap-0.xml');
}
if (!sitemapXmlBuf.toString('utf8').includes('<urlset')) {
  fail('dist/sitemap.xml is not valid sitemap XML');
}

const sitemapLocs = new Set(
  Array.from(sitemap0.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1])
);
if (sitemapLocs.size !== approvedRoutes.length) {
  fail(`Expected ${approvedRoutes.length} <loc> URLs in dist/sitemap-0.xml, got ${sitemapLocs.size}`);
}
for (const route of approvedRoutes) {
  const expectedLoc = `${SITE_ORIGIN}${route}`;
  if (!sitemapLocs.has(expectedLoc)) {
    fail(`Canonical route ${expectedLoc} missing from dist/sitemap-0.xml`);
  }
}

// 4. Verify all built HTML files
for (const route of approvedRoutes) {
  const htmlFile = routeToDistHtml(route);
  const isHome = route === '/' || route === '/ru/';
  if (!fs.existsSync(htmlFile)) {
    fail(`Missing built HTML file for ${route}: ${htmlFile}`);
  }
  const html = fs.readFileSync(htmlFile, 'utf8');

  const canonicalMatches = Array.from(
    html.matchAll(/<link[^>]+rel=["']canonical["'][^>]*>/gi),
    (m) => m[0]
  );
  if (canonicalMatches.length !== 1) {
    fail(`Expected exactly 1 canonical tag in ${htmlFile}, got ${canonicalMatches.length}`);
  }
  const canonical = (canonicalMatches[0].match(/href=["']([^"']+)["']/i) || [])[1];
  const expectedCanonical = `${SITE_ORIGIN}${route}`;
  if (canonical !== expectedCanonical) {
    fail(`Canonical mismatch in ${htmlFile}: expected ${expectedCanonical}, got ${canonical}`);
  }
  if (canonical.includes('.html')) {
    fail(`Canonical contains .html in ${htmlFile}: ${canonical}`);
  }
  if (!sitemapLocs.has(canonical)) {
    fail(`Canonical ${canonical} in ${htmlFile} not found in dist/sitemap-0.xml`);
  }

  for (const altMatch of html.matchAll(/<link[^>]+rel=["']alternate["'][^>]*>/gi)) {
    const tag = altMatch[0];
    if (tag.includes('hreflang=')) {
      const href = (tag.match(/href=["']([^"']+)["']/i) || [])[1] || '';
      if (href.includes('.html')) {
        fail(`Hreflang contains .html in ${htmlFile}: ${href}`);
      }
    }
  }

  const ogUrlMatch =
    html.match(/<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']+)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:url["']/i);
  if (!ogUrlMatch || ogUrlMatch[1].includes('.html')) {
    fail(`Invalid og:url in ${htmlFile}: ${ogUrlMatch?.[1]}`);
  }

  const jsonLdMatches = Array.from(
    html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi),
    (m) => m[1]
  );
  if (jsonLdMatches.length !== 1) {
    fail(`Expected exactly 1 JSON-LD block in ${htmlFile}, got ${jsonLdMatches.length}`);
  }
  const parsedLd = JSON.parse(jsonLdMatches[0]);
  const expectedType = isHome ? 'WebSite' : 'TechArticle';
  if (parsedLd['@type'] !== expectedType) {
    fail(`Expected JSON-LD @type=${expectedType} in ${htmlFile}, got ${parsedLd['@type']}`);
  }

  const h1Matches = html.match(/<h1\b/gi) || [];
  if (h1Matches.length !== 1) {
    fail(`Expected exactly 1 <h1> in ${htmlFile}, got ${h1Matches.length}`);
  }

  const langSelectMatch = html.match(/<starlight-lang-select\b[^>]*>[\s\S]*?<\/starlight-lang-select>/i);
  if (!langSelectMatch) {
    fail(`Missing <starlight-lang-select> in ${htmlFile}`);
  }
  for (const optMatch of langSelectMatch[0].matchAll(/<option[^>]+value=["']([^"']+)["']/gi)) {
    if (optMatch[1].includes('.html')) {
      fail(`LanguageSelect option contains .html in ${htmlFile}: ${optMatch[1]}`);
    }
  }
}

// 5. Verify Pagefind entry and fragments
const pagefindEntryPath = path.join(distDir, 'pagefind', 'pagefind-entry.json');
if (!fs.existsSync(pagefindEntryPath)) {
  fail('dist/pagefind/pagefind-entry.json is missing');
}
const pagefindEntry = JSON.parse(fs.readFileSync(pagefindEntryPath, 'utf8'));
if (pagefindEntry?.languages?.en?.page_count !== expectedEnUrls.length) {
  fail(`Expected pagefind en.page_count === ${expectedEnUrls.length}, got ${pagefindEntry?.languages?.en?.page_count}`);
}
if (pagefindEntry?.languages?.ru?.page_count !== expectedRuUrls.length) {
  fail(`Expected pagefind ru.page_count === ${expectedRuUrls.length}, got ${pagefindEntry?.languages?.ru?.page_count}`);
}

const fragmentDir = path.join(distDir, 'pagefind', 'fragment');
if (!fs.existsSync(fragmentDir)) {
  fail('dist/pagefind/fragment directory is missing');
}
for (const file of fs.readdirSync(fragmentDir)) {
  if (!file.endsWith('.pf_fragment')) continue;
  const buf = fs.readFileSync(path.join(fragmentDir, file));
  const text = buf.toString('utf8');
  if (text.includes('/ru.html')) {
    fail(`Dead /ru.html reference found in Pagefind fragment ${file}`);
  }
  try {
    const gunzipped = zlib.gunzipSync(buf).toString('utf8');
    if (gunzipped.includes('/ru.html')) {
      fail(`Dead /ru.html reference found in gunzipped Pagefind fragment ${file}`);
    }
  } catch {
    // Fragment is not gzip-wrapped; raw buffer check already ran
  }
}

// 6. Verify dist/404.html invariants and Cloudflare Pages _headers / _redirects
const html404Path = path.join(distDir, '404.html');
if (!fs.existsSync(html404Path)) {
  fail('dist/404.html is missing');
}
const html404 = fs.readFileSync(html404Path, 'utf8');
if (!html404.includes('name="robots" content="noindex, nofollow"')) {
  fail('dist/404.html missing <meta name="robots" content="noindex, nofollow">');
}
if (html404.includes('rel="canonical"')) {
  fail('dist/404.html must not contain rel="canonical"');
}
if (html404.includes('hreflang=')) {
  fail('dist/404.html must not contain hreflang alternates');
}
if (html404.includes('"@type":"TechArticle"')) {
  fail('dist/404.html must not contain TechArticle JSON-LD');
}
if (html404.includes('value="/ru/404"')) {
  fail('dist/404.html LanguageSelect must not link to /ru/404');
}
if (!fs.existsSync(path.join(distDir, '_headers'))) {
  fail('dist/_headers is missing');
}
if (!fs.existsSync(path.join(distDir, '_redirects'))) {
  fail('dist/_redirects is missing');
}

console.log(`postbuild-option-b: all ${approvedRoutes.length} routes (${expectedEnUrls.length}+${expectedRuUrls.length}), 404.html, _headers/_redirects, Option B, sitemap.xml, SEO, JSON-LD, single-H1, LanguageSelect & Pagefind invariants verified.`);
