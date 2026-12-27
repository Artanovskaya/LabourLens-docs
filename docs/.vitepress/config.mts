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
          { text: "Start", link: "/guide/getting-started" },
          { text: "Use Cases", link: "/guide/use-cases" },
          { text: "Trust & Data", link: "/guide/how-data-works" },
          { text: "API & MCP", link: "/developers/mcp-guide" },
          { text: "Community", link: "/guide/community" },
        ],
        sidebar: {
          "/guide/": [
            {
              text: "Why LabourLens",
              items: [
                { text: "What Is LabourLens?", link: "/guide/overview" },
                { text: "Start in 5 Minutes", link: "/guide/getting-started" },
                { text: "Why Choose LabourLens?", link: "/guide/why-labourlens" },
                { text: "Who It Helps (Playbooks)", link: "/guide/use-cases" },
              ],
            },
            {
              text: "How to Read the Data",
              items: [
                { text: "How Our Data Works", link: "/guide/how-data-works" },
                { text: "Market Indices (0–100)", link: "/guide/indices" },
                { text: "Countries (14 Markets)", link: "/guide/countries" },
                { text: "Industries (8 Sectors)", link: "/guide/industries" },
                { text: "Companies (Hiring / Layoffs / RTO)", link: "/guide/companies" },
                { text: "Professions (O*NET-SOC 2019)", link: "/guide/professions" },
                { text: "Briefings & Trend Cloud", link: "/guide/briefings" },
                { text: "Weekly Research Reports", link: "/guide/research-reports" },
                { text: "Glossary & FAQ", link: "/guide/glossary" },
              ],
            },
            {
              text: "Community & Standards",
              items: [
                { text: "How to Contribute & Cite", link: "/guide/community" },
                { text: "Source Intake Rubric", link: "/guide/source-rubric" },
                { text: "Independence & Promo Policy", link: "/guide/advertising-policy" },
                { text: "Public Roadmap", link: "/guide/roadmap" },
              ],
            },
          ],
          "/developers/": [
            {
              text: "Connect & Export",
              items: [
                { text: "Connect an AI Assistant (MCP)", link: "/developers/mcp-guide" },
                { text: "Query the Data API", link: "/developers/data-api" },
                { text: "RSS, Markdown & Exports", link: "/developers/exports" },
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
          { text: "Старт", link: "/ru/guide/getting-started" },
          { text: "Сценарии", link: "/ru/guide/use-cases" },
          { text: "Доверие и данные", link: "/ru/guide/how-data-works" },
          { text: "API и MCP", link: "/ru/developers/mcp-guide" },
          { text: "Комьюнити", link: "/ru/guide/community" },
        ],
        sidebar: {
          "/ru/": [
            {
              text: "Зачем LabourLens",
              items: [
                { text: "Что такое LabourLens?", link: "/ru/guide/overview" },
                { text: "Старт за 5 минут", link: "/ru/guide/getting-started" },
                { text: "Почему выбирают LabourLens", link: "/ru/guide/why-labourlens" },
                { text: "Кому и как помогает", link: "/ru/guide/use-cases" },
              ],
            },
            {
              text: "Как читать данные",
              items: [
                { text: "Как устроены данные", link: "/ru/guide/how-data-works" },
                { text: "Индексы рынка (0–100)", link: "/ru/guide/indices" },
                { text: "Страны (14 рынков)", link: "/ru/guide/countries" },
                { text: "Отрасли (8 секторов)", link: "/ru/guide/industries" },
                { text: "Компании (найм / сокращения / RTO)", link: "/ru/guide/companies" },
                { text: "Профессии (O*NET-SOC 2019)", link: "/ru/guide/professions" },
                { text: "Брифинги и тренды", link: "/ru/guide/briefings" },
                { text: "Еженедельные отчёты", link: "/ru/guide/research-reports" },
                { text: "Глоссарий и FAQ", link: "/ru/guide/glossary" },
              ],
            },
            {
              text: "Комьюнити и стандарты",
              items: [
                { text: "Участие и цитирование", link: "/ru/guide/community" },
                { text: "Критерии отбора источников", link: "/ru/guide/source-rubric" },
                { text: "Независимость и реклама", link: "/ru/guide/advertising-policy" },
                { text: "Публичный Roadmap", link: "/ru/guide/roadmap" },
              ],
            },
            {
              text: "API, MCP и экспорты",
              items: [
                { text: "Подключение ИИ (MCP)", link: "/ru/developers/mcp-guide" },
                { text: "Справочник Data API", link: "/ru/developers/data-api" },
                { text: "RSS, Markdown и экспорты", link: "/ru/developers/exports" },
              ],
            },
          ],
        },
      },
    },
  },
});
