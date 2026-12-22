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
                { text: "Research Reports", link: "/guide/research-reports" },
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
