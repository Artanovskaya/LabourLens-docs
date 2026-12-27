import { execSync } from "node:child_process";
import { defineConfig } from "vitepress";

function resolveBuildStamp(): string {
  const cfSha = process.env.CF_PAGES_COMMIT_SHA?.trim();
  let sha = cfSha ? cfSha.slice(0, 7) : "dev";
  if (!cfSha) {
    try {
      sha = execSync("git rev-parse --short HEAD", { encoding: "utf8" }).trim();
    } catch {
      sha = "dev";
    }
  }
  const utc = new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC";
  return `Build: ${sha} · ${utc}`;
}

export default defineConfig({
  title: "LabourLens Docs",
  description: "Public Community Documentation for LabourLens Readers, Researchers, Contributors, and API/MCP Consumers",
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: "https://labourlens.pages.dev",
  },
  head: [
    ["link", { rel: "icon", href: "/favicon.ico", sizes: "any" }],
    ["link", { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" }],
    ["link", { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" }],
    ["link", { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:site_name", content: "LabourLens Docs" }],
    ["meta", { property: "og:title", content: "LabourLens Docs" }],
    ["meta", { property: "og:description", content: "Public Community Documentation for LabourLens Readers, Researchers, Contributors, and API/MCP Consumers" }],
    ["meta", { property: "og:image", content: "https://labourlens.pages.dev/og-labourlens-docs.png" }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
  ],

  themeConfig: {
    search: { provider: "local" },
    footer: {
      message: "LabourLens by Artanovskaya",
      copyright: resolveBuildStamp(),
    },
  },

  vite: {
    server: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
      hmr: process.env.DISABLE_HMR !== "true",
      watch: process.env.DISABLE_HMR === "true" ? null : {},
    },
  },

  locales: {
    root: {
      label: "English",
      lang: "en",
      themeConfig: {
        nav: [
          { text: "Get Started", link: "/guide/getting-started" },
          { text: "Methodology", link: "/guide/overview" },
          { text: "API & MCP", link: "/developers/mcp-guide" },
          { text: "Community", link: "/guide/community" },
        ],
        sidebar: {
          "/guide/": [
            {
              text: "Start Here (Tutorials)",
              items: [
                { text: "Start in 5 Minutes", link: "/guide/getting-started" },
                { text: "Platform Overview", link: "/guide/overview" },
                { text: "Glossary & FAQ", link: "/guide/glossary" },
              ],
            },
            {
              text: "Methodology & Signals",
              items: [
                { text: "Market Indices", link: "/guide/indices" },
                { text: "Country Intelligence", link: "/guide/countries" },
                { text: "Industry Intelligence", link: "/guide/industries" },
                { text: "Company Tracker", link: "/guide/companies" },
                { text: "Profession Intelligence", link: "/guide/professions" },
                { text: "Editorial Briefings & Trends", link: "/guide/briefings" },
                { text: "Research Reports", link: "/guide/research-reports" },
              ],
            },
            {
              text: "Community & Governance",
              items: [
                { text: "Community & Contributing", link: "/guide/community" },
                { text: "Source Intake Rubric", link: "/guide/source-rubric" },
                { text: "Advertising & Promo Policy", link: "/guide/advertising-policy" },
                { text: "Product Roadmap", link: "/guide/roadmap" },
              ],
            },
          ],
          "/developers/": [
            {
              text: "API, MCP & Exports",
              items: [
                { text: "Public MCP Guide", link: "/developers/mcp-guide" },
                { text: "Data API Reference", link: "/developers/data-api" },
                { text: "Exports, RSS & Feeds", link: "/developers/exports" },
                { text: "Module Architecture", link: "/developers/module-development" },
              ],
            },
          ],
        },
      },
    },
    ru: {
      label: "Русский",
      lang: "ru",
      link: "/ru/",
      themeConfig: {
        nav: [
          { text: "Быстрый старт", link: "/ru/guide/getting-started" },
          { text: "Методология", link: "/ru/guide/overview" },
          { text: "API и MCP", link: "/ru/developers/mcp-guide" },
          { text: "Комьюнити", link: "/ru/guide/community" },
          { text: "English", link: "/" },
        ],
        sidebar: {
          "/ru/": [
            {
              text: "Быстрый старт",
              items: [
                { text: "Старт за 5 минут", link: "/ru/guide/getting-started" },
                { text: "Обзор LabourLens", link: "/ru/guide/overview" },
                { text: "Глоссарий и FAQ", link: "/ru/guide/glossary" },
              ],
            },
            {
              text: "Методология и сигналы",
              items: [
                { text: "Индексы рынка", link: "/ru/guide/indices" },
                { text: "Аналитика стран", link: "/ru/guide/countries" },
                { text: "Отраслевая аналитика", link: "/ru/guide/industries" },
                { text: "Трекер компаний", link: "/ru/guide/companies" },
                { text: "Аналитика профессий", link: "/ru/guide/professions" },
                { text: "Брифинги и тренды", link: "/ru/guide/briefings" },
                { text: "Research Reports", link: "/ru/guide/research-reports" },
              ],
            },
            {
              text: "Комьюнити и стандарты",
              items: [
                { text: "Комьюнити и участие", link: "/ru/guide/community" },
                { text: "Критерии отбора источников", link: "/ru/guide/source-rubric" },
                { text: "Политика рекламы", link: "/ru/guide/advertising-policy" },
                { text: "Дорожная карта", link: "/ru/guide/roadmap" },
              ],
            },
            {
              text: "API, MCP и экспорты",
              items: [
                { text: "Подключение MCP", link: "/ru/developers/mcp-guide" },
                { text: "Справочник Data API", link: "/ru/developers/data-api" },
                { text: "Экспорты, RSS и фиды", link: "/ru/developers/exports" },
              ],
            },
          ],
        },
      },
    },
  },
});
