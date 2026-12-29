import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://labourlens.artanovskaya.com',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  integrations: [
    starlight({
      title: 'LabourLens Docs',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        ru: { label: 'Русский', lang: 'ru' },
      },
      routeMiddleware: './src/routeData.ts',
      sidebar: [
        {
          label: 'Why LabourLens',
          translations: { ru: 'Зачем LabourLens' },
          items: [{ slug: 'guide/overview' }],
        },
      ],
    }),
  ],
});
