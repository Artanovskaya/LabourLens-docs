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
  description: "Documentation for LabourLens Operators, Editorial Managers, Developers, and API Consumers",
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
    ["meta", { property: "og:description", content: "Documentation for LabourLens Operators, Editorial Managers, Developers, and API Consumers" }],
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
          { text: "User Guide", link: "/guide/overview" },
          { text: "Editorial & LinkedIn", link: "/editorial/workflow" },
          { text: "Operators", link: "/operators/admin-msp" },
          { text: "Developers", link: "/developers/data-api" },
          { text: "Roadmap", link: "/guide/roadmap" },
        ],
        sidebar: {
          "/guide/": [
            {
              text: "User Guide & Methodology",
              items: [
                { text: "Overview", link: "/guide/overview" },
                { text: "Market Indices", link: "/guide/indices" },
                { text: "Country Intelligence", link: "/guide/countries" },
                { text: "Industry Intelligence", link: "/guide/industries" },
                { text: "Company Tracker", link: "/guide/companies" },
                { text: "Profession Intelligence", link: "/guide/professions" },
                { text: "Editorial Briefings & Trends", link: "/guide/briefings" },
                { text: "Research Reports", link: "/guide/research-reports" },
                { text: "Source Intake Rubric", link: "/guide/source-rubric" },
                { text: "Product Roadmap", link: "/guide/roadmap" },
              ],
            },
          ],
          "/editorial/": [
            {
              text: "Content & LinkedIn Managers",
              items: [
                { text: "Editorial Workflow", link: "/editorial/workflow" },
                { text: "Research Reports Publishing", link: "/editorial/research-publishing" },
                { text: "LinkedIn Share Kit", link: "/editorial/linkedin-share-kit" },
              ],
            },
          ],
          "/operators/": [
            {
              text: "Platform Operators",
              items: [
                { text: "Admin MSP Overview", link: "/operators/admin-msp" },
                { text: "Data API Administration", link: "/operators/data-api-admin" },
                { text: "Admin MCP & Agent Guide", link: "/operators/admin-mcp" },
                { text: "Portainer & Deployment", link: "/operators/deployment" },
              ],
            },
          ],
          "/developers/": [
            {
              text: "Developers & API Consumers",
              items: [
                { text: "Data API Reference", link: "/developers/data-api" },
                { text: "Module Development", link: "/developers/module-development" },
                { text: "Local Testing & Gates", link: "/developers/local-testing" },
                { text: "Docs & Roadmap Governance", link: "/developers/docs-governance" },
                { text: "Upstream Sync Workflow", link: "/developers/upstream-sync" },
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
          { text: "Обзор", link: "/ru/guide/overview" },
          { text: "Roadmap", link: "/ru/guide/roadmap" },
          { text: "Публикации", link: "/ru/editorial/research-publishing" },
          { text: "Операторам", link: "/ru/operators/admin-msp" },
          { text: "Data API", link: "/ru/developers/data-api" },
          { text: "English", link: "/" },
        ],
        sidebar: {
          "/ru/": [
            {
              text: "Документация (RU)",
              items: [
                { text: "Обзор LabourLens", link: "/ru/guide/overview" },
                { text: "Отраслевая аналитика", link: "/ru/guide/industries" },
                { text: "Трекер компаний", link: "/ru/guide/companies" },
                { text: "Аналитика профессий", link: "/ru/guide/professions" },
                { text: "Брифинги и тренды", link: "/ru/guide/briefings" },
                { text: "Критерии отбора источников", link: "/ru/guide/source-rubric" },
                { text: "Дорожная карта", link: "/ru/guide/roadmap" },
                { text: "Research Reports и LinkedIn", link: "/ru/editorial/research-publishing" },
                { text: "Admin MSP (Операторам)", link: "/ru/operators/admin-msp" },
                { text: "Справочник Data API", link: "/ru/developers/data-api" },
              ],
            },
          ],
        },
      },
    },
  },
});
