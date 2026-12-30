import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

const SITE_ORIGIN = 'https://labourlens.artanovskaya.com';
const LIVE_APP_URL = 'https://career.artanovskaya.com';
const ARTANOVSKAYA_URL = 'https://www.artanovskaya.com';
const COMMUNITY_URL = 'https://community.artanovskaya.com';
const LINKEDIN_URL = 'https://www.linkedin.com/in/artanovskaya/';
const SUPPORT_URL = 'https://support.artanovskaya.com';
const OLMSP_DOCS_URL = 'https://olmsp.artanovskaya.com';
const OLMSP_REPO_URL = 'https://github.com/OLMSP/OLMSP';

const EN_DEFAULT_DESC =
  'Community-governed docs for LabourLens — Reference Implementation #1 of the OLMSP open labour market signals protocol for people, HR/ATS, and AI agents.';
const RU_DEFAULT_DESC =
  'Открытая документация LabourLens — эталонной реализации №1 открытого протокола OLMSP для специалистов, HR/ATS и ИИ-агентов.';

function normalizePathname(rawPath: string): string {
  if (!rawPath || rawPath === '/index.html') return '/';
  if (rawPath === '/ru.html' || rawPath === '/ru' || rawPath === '/ru/index.html') return '/ru/';
  if (rawPath.endsWith('/index.html')) {
    return rawPath.slice(0, -'/index.html'.length) || '/';
  }
  if (rawPath.endsWith('.html')) {
    return rawPath.slice(0, -'.html'.length) || '/';
  }
  return rawPath;
}

function normalizeHref(href: string, isRu: boolean): string {
  if (!href || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) {
    return href;
  }
  let normalized = normalizePathname(href);
  if (
    isRu &&
    (normalized.startsWith('/guide/') || normalized.startsWith('/developers/')) &&
    !normalized.startsWith('/ru/')
  ) {
    normalized = `/ru${normalized}`;
  }
  return normalized;
}

function normalizeSidebarEntries(entries: any[], isRu: boolean, cleanRoute: string): void {
  for (const entry of entries) {
    if (entry.type === 'link' && typeof entry.href === 'string') {
      entry.href = normalizeHref(entry.href, isRu);
      entry.isCurrent = entry.href === cleanRoute;
    } else if (entry.type === 'group' && Array.isArray(entry.entries)) {
      normalizeSidebarEntries(entry.entries, isRu, cleanRoute);
    }
  }
}

export const onRequest = defineRouteMiddleware((context) => {
  const starlightRoute = context.locals.starlightRoute;
  const { head, locale, entry, sidebar, pagination } = starlightRoute;

  const cleanRoute = normalizePathname(context.url.pathname);
  const isRu = locale === 'ru' || cleanRoute === '/ru/' || cleanRoute.startsWith('/ru/');
  const isHome = cleanRoute === '/' || cleanRoute === '/ru/';
  const canonicalUrl = `${SITE_ORIGIN}${cleanRoute}`;
  const enRoute = isRu ? cleanRoute.replace(/^\/ru/, '') || '/' : cleanRoute;
  const ruRoute = isRu ? cleanRoute : cleanRoute === '/' ? '/ru/' : `/ru${cleanRoute}`;
  const enUrl = `${SITE_ORIGIN}${enRoute}`;
  const ruUrl = `${SITE_ORIGIN}${ruRoute}`;

  const rawTitle = entry?.data?.title?.trim();
  const pageTitle =
    rawTitle && rawTitle !== 'LabourLens Docs'
      ? `${rawTitle} | LabourLens Docs`
      : isRu
        ? 'LabourLens Docs — Эталонная реализация открытого протокола OLMSP'
        : 'LabourLens Docs — Reference Implementation of the OLMSP Open Protocol';
  const pageDesc =
    entry?.data?.description?.trim() || (isRu ? RU_DEFAULT_DESC : EN_DEFAULT_DESC);

  // Deduplicate existing canonical, hreflang alternates, og:*, twitter:*, and JSON-LD tags
  for (let i = head.length - 1; i >= 0; i--) {
    const item = head[i];
    const attrs = item.attrs ?? {};
    const isDupCanonical = item.tag === 'link' && attrs.rel === 'canonical';
    const isDupHreflang =
      item.tag === 'link' && attrs.rel === 'alternate' && typeof attrs.hreflang === 'string';
    const isDupAltFeed =
      item.tag === 'link' &&
      attrs.rel === 'alternate' &&
      (attrs.href === `${SITE_ORIGIN}/agent-manifest.json` ||
        attrs.href === `${SITE_ORIGIN}/llms.txt`);
    const isDupOg =
      item.tag === 'meta' && typeof attrs.property === 'string' && attrs.property.startsWith('og:');
    const isDupTwitter =
      item.tag === 'meta' && typeof attrs.name === 'string' && attrs.name.startsWith('twitter:');
    const isDupJsonLd = item.tag === 'script' && attrs.type === 'application/ld+json';
    const isDupLocaleMeta = item.tag === 'meta' && attrs.name === 'labourlens-locale';

    if (
      isDupCanonical ||
      isDupHreflang ||
      isDupAltFeed ||
      isDupOg ||
      isDupTwitter ||
      isDupJsonLd ||
      isDupLocaleMeta
    ) {
      head.splice(i, 1);
    }
  }

  const publisherOrg = {
    '@type': 'Organization',
    name: 'LabourLens by Artanovskaya',
    url: `${LIVE_APP_URL}/`,
    sameAs: [
      `${ARTANOVSKAYA_URL}/`,
      COMMUNITY_URL,
      LINKEDIN_URL,
      `${SUPPORT_URL}/`,
      `${OLMSP_DOCS_URL}/`,
      OLMSP_REPO_URL,
    ],
  };

  const jsonLd = isHome
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'LabourLens Docs',
        url: canonicalUrl,
        inLanguage: isRu ? 'ru' : 'en',
        description: pageDesc,
        publisher: publisherOrg,
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'TechArticle',
        headline: rawTitle || pageTitle,
        description: pageDesc,
        url: canonicalUrl,
        inLanguage: isRu ? 'ru' : 'en',
        publisher: publisherOrg,
      };

  head.push(
    { tag: 'link', attrs: { rel: 'canonical', href: canonicalUrl } },
    { tag: 'link', attrs: { rel: 'alternate', hreflang: 'en', href: enUrl } },
    { tag: 'link', attrs: { rel: 'alternate', hreflang: 'ru', href: ruUrl } },
    { tag: 'link', attrs: { rel: 'alternate', hreflang: 'x-default', href: enUrl } },
    {
      tag: 'link',
      attrs: {
        rel: 'alternate',
        type: 'application/json',
        title: 'LabourLens AI Agent Manifest',
        href: `${SITE_ORIGIN}/agent-manifest.json`,
      },
    },
    {
      tag: 'link',
      attrs: {
        rel: 'alternate',
        type: 'text/plain',
        title: 'LabourLens AI Agent Bootloader (llms.txt)',
        href: `${SITE_ORIGIN}/llms.txt`,
      },
    },
    { tag: 'meta', attrs: { property: 'og:site_name', content: 'LabourLens Docs' } },
    { tag: 'meta', attrs: { property: 'og:type', content: isHome ? 'website' : 'article' } },
    { tag: 'meta', attrs: { property: 'og:url', content: canonicalUrl } },
    { tag: 'meta', attrs: { property: 'og:locale', content: isRu ? 'ru_RU' : 'en_US' } },
    {
      tag: 'meta',
      attrs: { property: 'og:locale:alternate', content: isRu ? 'en_US' : 'ru_RU' },
    },
    { tag: 'meta', attrs: { property: 'og:title', content: pageTitle } },
    { tag: 'meta', attrs: { property: 'og:description', content: pageDesc } },
    {
      tag: 'meta',
      attrs: { property: 'og:image', content: `${SITE_ORIGIN}/og-labourlens-docs.png` },
    },
    { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
    { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
    {
      tag: 'meta',
      attrs: {
        property: 'og:image:alt',
        content: isRu
          ? 'Портал документации LabourLens — открытый протокол OLMSP для людей, HR/ATS и ИИ-агентов'
          : 'LabourLens Community Documentation — OLMSP Open Protocol for People, HR/ATS & AI Agents',
      },
    },
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', attrs: { name: 'twitter:title', content: pageTitle } },
    { tag: 'meta', attrs: { name: 'twitter:description', content: pageDesc } },
    {
      tag: 'meta',
      attrs: { name: 'twitter:image', content: `${SITE_ORIGIN}/og-labourlens-docs.png` },
    },
    {
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      content: JSON.stringify(jsonLd),
    },
    {
      tag: 'meta',
      attrs: {
        name: 'labourlens-locale',
        content: isRu ? 'ru' : 'en',
        'data-pagefind-filter': 'locale[content]',
      },
    }
  );

  // Normalize sidebar & pagination hrefs
  if (Array.isArray(sidebar)) {
    normalizeSidebarEntries(sidebar, isRu, cleanRoute);
  }
  if (pagination?.prev?.href) {
    pagination.prev.href = normalizeHref(pagination.prev.href, isRu);
  }
  if (pagination?.next?.href) {
    pagination.next.href = normalizeHref(pagination.next.href, isRu);
  }
});
