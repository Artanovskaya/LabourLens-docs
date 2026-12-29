import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

const SITE_ORIGIN = 'https://labourlens.artanovskaya.com';

function normalizePublicUrl(raw: string): string {
  if (!raw.startsWith(SITE_ORIGIN)) return raw;
  const url = new URL(raw);
  if (url.pathname === '/index.html') {
    url.pathname = '/';
  } else if (url.pathname === '/ru.html' || url.pathname === '/ru' || url.pathname === '/ru/index.html') {
    url.pathname = '/ru/';
  } else if (url.pathname.endsWith('/index.html')) {
    url.pathname = url.pathname.slice(0, -'/index.html'.length) || '/';
  } else if (url.pathname.endsWith('.html')) {
    url.pathname = url.pathname.slice(0, -'.html'.length);
  }
  return url.toString();
}

export const onRequest = defineRouteMiddleware((context) => {
  const { head, locale } = context.locals.starlightRoute;
  const normalizedLocale = locale === 'ru' ? 'ru' : 'en';

  for (const entry of head) {
    if (!entry.attrs) continue;
    if (
      entry.tag === 'link' &&
      (entry.attrs.rel === 'canonical' || entry.attrs.rel === 'alternate') &&
      typeof entry.attrs.href === 'string'
    ) {
      entry.attrs.href = normalizePublicUrl(entry.attrs.href);
    }
    if (
      entry.tag === 'meta' &&
      entry.attrs.property === 'og:url' &&
      typeof entry.attrs.content === 'string'
    ) {
      entry.attrs.content = normalizePublicUrl(entry.attrs.content);
    }
  }

  head.push({
    tag: 'meta',
    attrs: {
      name: 'labourlens-locale',
      content: normalizedLocale,
      'data-pagefind-filter': 'locale[content]',
    },
  });
});
