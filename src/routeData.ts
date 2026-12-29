import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

export const onRequest = defineRouteMiddleware((context) => {
  const { head, locale } = context.locals.starlightRoute;
  const normalizedLocale = locale === 'ru' ? 'ru' : 'en';

  head.push({
    tag: 'meta',
    attrs: {
      name: 'labourlens-locale',
      content: normalizedLocale,
      'data-pagefind-filter': 'locale[content]',
    },
  });
});
