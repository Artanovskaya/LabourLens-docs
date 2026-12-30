import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sidebar } from './src/data/sidebar';

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function ruRootOptionBPrePagefind() {
  return {
    name: 'labourlens-ru-root-option-b-pre-pagefind',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const distDir = fileURLToPath(dir);
        const ruHtml = path.join(distDir, 'ru.html');
        const ruIndexDir = path.join(distDir, 'ru');
        const ruIndexHtml = path.join(ruIndexDir, 'index.html');
        if (fs.existsSync(ruHtml)) {
          fs.mkdirSync(ruIndexDir, { recursive: true });
          fs.renameSync(ruHtml, ruIndexHtml);
        }
        for (const htmlFile of walkHtml(distDir)) {
          const src = fs.readFileSync(htmlFile, 'utf8');
          const next = src
            .replaceAll('value="/ru.html"', 'value="/ru/"')
            .replaceAll('href="/ru.html"', 'href="/ru/"')
            .replaceAll('value="/index.html"', 'value="/"')
            .replaceAll('href="/index.html"', 'href="/"');
          if (next !== src) fs.writeFileSync(htmlFile, next, 'utf8');
        }
      },
    },
  };
}

export default defineConfig({
  site: 'https://labourlens.artanovskaya.com',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  integrations: [
    ruRootOptionBPrePagefind(),
    starlight({
      title: 'LabourLens Docs',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        ru: { label: 'Русский', lang: 'ru' },
      },
      lastUpdated: true,
      customCss: ['@fontsource-variable/inter', './src/styles/labour-docs.css'],
      head: [
        { tag: 'link', attrs: { rel: 'icon', href: '/favicon.ico', sizes: 'any' } },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' } },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' } },
      ],
      routeMiddleware: './src/routeData.ts',
      social: [
        {
          icon: 'linkedin',
          label: 'ARTANOVSKAYA on LinkedIn',
          href: 'https://www.linkedin.com/in/artanovskaya/',
        },
      ],
      components: {
        Header: './src/components/Header.astro',
        MobileMenuFooter: './src/components/MobileMenuFooter.astro',
        Footer: './src/components/Footer.astro',
        LanguageSelect: './src/components/LanguageSelect.astro',
      },
      sidebar,
    }),
  ],
});
