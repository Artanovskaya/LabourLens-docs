import { execSync } from "node:child_process";
import { defineConfig, type HeadConfig } from "vitepress";
import {
  ARTANOVSKAYA_URL,
  COMMUNITY_URL,
  EN_SECTIONS,
  LINKEDIN_URL,
  LIVE_APP_URL,
  OLMSP_DOCS_URL,
  OLMSP_REPO_URL,
  RU_SECTIONS,
  SITE_URL,
  SUPPORT_URL,
} from "./site-map.mjs";

const EN_DEFAULT_DESC =
  "Community-governed docs for LabourLens — Reference Implementation #1 of the OLMSP open labour market signals protocol for people, HR/ATS, and AI agents.";
const RU_DEFAULT_DESC =
  "Открытая документация LabourLens — эталонной реализации №1 открытого протокола OLMSP для специалистов, HR/ATS и ИИ-агентов.";

function resolveBuildStamp(): string {
  const cfSha = process.env.CF_PAGES_COMMIT_SHA?.trim();
  let sha = cfSha ? cfSha.slice(0, 7) : "dev";
  if (!cfSha) {
    try {
      sha = execSync("git rev-parse --short HEAD", {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }).trim();
    } catch {
      sha = "dev";
    }
  }
  const utc = new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC";
  return `Build: ${sha} · ${utc}`;
}

function toCleanRoute(relativePath: string): string {
  if (relativePath === "index.md") return "/";
  if (relativePath.endsWith("/index.md")) {
    return "/" + relativePath.slice(0, -"index.md".length);
  }
  return "/" + relativePath.replace(/\.md$/, "");
}

export default defineConfig({
  title: "LabourLens Docs",
  description: EN_DEFAULT_DESC,
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: SITE_URL,
  },
  head: [
    ["link", { rel: "icon", href: "/favicon.ico", sizes: "any" }],
    ["link", { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" }],
    ["link", { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" }],
    ["link", { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" }],
    ["link", { rel: "alternate", type: "application/json", title: "LabourLens AI Agent Manifest", href: `${SITE_URL}/agent-manifest.json` }],
    ["link", { rel: "alternate", type: "text/plain", title: "LabourLens AI Agent Bootloader (llms.txt)", href: `${SITE_URL}/llms.txt` }],
    ["meta", { property: "og:site_name", content: "LabourLens Docs" }],
    ["meta", { property: "og:image", content: `${SITE_URL}/og-labourlens-docs.png` }],
    ["meta", { property: "og:image:width", content: "1200" }],
    ["meta", { property: "og:image:height", content: "630" }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:image", content: `${SITE_URL}/og-labourlens-docs.png` }],
  ],

  transformHead({ pageData }): HeadConfig[] {
    const cleanRoute = toCleanRoute(pageData.relativePath);
    const isRu = cleanRoute === "/ru/" || cleanRoute.startsWith("/ru/");
    const isHome = cleanRoute === "/" || cleanRoute === "/ru/";
    const canonicalUrl = `${SITE_URL}${cleanRoute}`;
    const enRoute = isRu ? cleanRoute.replace(/^\/ru/, "") || "/" : cleanRoute;
    const ruRoute = isRu ? cleanRoute : cleanRoute === "/" ? "/ru/" : `/ru${cleanRoute}`;
    const enUrl = `${SITE_URL}${enRoute}`;
    const ruUrl = `${SITE_URL}${ruRoute}`;

    const rawTitle = pageData.title?.trim();
    const pageTitle = rawTitle && rawTitle !== "LabourLens Docs"
      ? `${rawTitle} | LabourLens Docs`
      : isRu
        ? "LabourLens Docs — Эталонная реализация открытого протокола OLMSP"
        : "LabourLens Docs — Reference Implementation of the OLMSP Open Protocol";
    const pageDesc =
      pageData.frontmatter?.description?.trim() ||
      pageData.description?.trim() ||
      (isRu ? RU_DEFAULT_DESC : EN_DEFAULT_DESC);

    const publisherOrg = {
      "@type": "Organization",
      name: "LabourLens by Artanovskaya",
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
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "LabourLens Docs",
          url: canonicalUrl,
          inLanguage: isRu ? "ru" : "en",
          description: pageDesc,
          publisher: publisherOrg,
        }
      : {
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: rawTitle || pageTitle,
          description: pageDesc,
          url: canonicalUrl,
          inLanguage: isRu ? "ru" : "en",
          publisher: publisherOrg,
        };

    return [
      ["link", { rel: "canonical", href: canonicalUrl }],
      ["link", { rel: "alternate", hreflang: "en", href: enUrl }],
      ["link", { rel: "alternate", hreflang: "ru", href: ruUrl }],
      ["link", { rel: "alternate", hreflang: "x-default", href: enUrl }],
      ["meta", { property: "og:type", content: isHome ? "website" : "article" }],
      ["meta", { property: "og:url", content: canonicalUrl }],
      ["meta", { property: "og:locale", content: isRu ? "ru_RU" : "en_US" }],
      ["meta", { property: "og:locale:alternate", content: isRu ? "en_US" : "ru_RU" }],
      ["meta", { property: "og:title", content: pageTitle }],
      ["meta", { property: "og:description", content: pageDesc }],
      [
        "meta",
        {
          property: "og:image:alt",
          content: isRu
            ? "Портал документации LabourLens — открытый протокол OLMSP для людей, HR/ATS и ИИ-агентов"
            : "LabourLens Community Documentation — OLMSP Open Protocol for People, HR/ATS & AI Agents",
        },
      ],
      ["meta", { name: "twitter:title", content: pageTitle }],
      ["meta", { name: "twitter:description", content: pageDesc }],
      ["script", { type: "application/ld+json" }, JSON.stringify(jsonLd)],
    ];
  },

  themeConfig: {
    search: {
      provider: "local",
      options: {
        locales: {
          ru: {
            translations: {
              button: {
                buttonText: "Поиск",
                buttonAriaLabel: "Поиск по документации",
              },
              modal: {
                displayDetails: "Показать подробный список",
                resetButtonTitle: "Очистить запрос",
                backButtonTitle: "Закрыть поиск",
                noResultsText: "Ничего не найдено по запросу",
                footer: {
                  selectText: "выбрать",
                  selectKeyAriaLabel: "Enter",
                  navigateText: "перейти",
                  navigateUpKeyAriaLabel: "Стрелка вверх",
                  navigateDownKeyAriaLabel: "Стрелка вниз",
                  closeText: "закрыть",
                  closeKeyAriaLabel: "Escape",
                },
              },
            },
          },
        },
      },
    },
    socialLinks: [
      { icon: "linkedin", link: LINKEDIN_URL, ariaLabel: "ARTANOVSKAYA on LinkedIn" },
    ],
    footer: {
      message: `Community-governed by <a href="${COMMUNITY_URL}" target="_blank" rel="noopener">ARTANOVSKAYA Community</a> · <a href="${OLMSP_DOCS_URL}/" target="_blank" rel="noopener">OLMSP Standard</a> · <a href="${LIVE_APP_URL}/" target="_blank" rel="noopener">LabourLens App</a> · <a href="${ARTANOVSKAYA_URL}/" target="_blank" rel="noopener">ARTANOVSKAYA</a> · <a href="${SUPPORT_URL}/" target="_blank" rel="noopener">Support</a>`,
      copyright: resolveBuildStamp(),
    },
  },

  vite: {
    define: {
      __LABOURLENS_VP_CACHE_REV__: JSON.stringify("3"),
    },
    plugins: [
      {
        name: "labourlens-vitepress-dev-stability",
        enforce: "pre",
        transform(code, id) {
          const cleanId = id.split("?")[0];
          if (cleanId.endsWith("vitepress/dist/client/app/components/Content.js")) {
            return code.replace(
              /import\s*\{\s*useData\s*,\s*useRoute\s*\}\s*from\s*['"]vitepress['"]\s*;?/,
              "import { useData } from '../data';\nimport { useRoute } from '../router';"
            );
          }
          return null;
        },
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const url = req.url ?? "";
            const pathOnly = url.split("?")[0];
            const isModuleReq =
              url.startsWith("/@fs/") ||
              url.startsWith("/@id/") ||
              url.startsWith("/@vite/") ||
              url.startsWith("/.vitepress/cache/") ||
              /\.(?:vue|js|mjs|ts|mts)$/.test(pathOnly);
            if (isModuleReq) {
              // Prevent stale conditional 304 or proxy-cached partial module bodies in dev mode
              delete req.headers["if-none-match"];
              delete req.headers["if-modified-since"];
              const origSetHeader = res.setHeader.bind(res);
              res.setHeader = ((name: string, value: number | string | readonly string[]) => {
                const lower = name.toLowerCase();
                if (lower === "cache-control") {
                  return origSetHeader(name, "no-store, no-cache, must-revalidate");
                }
                if (lower === "etag" || lower === "last-modified") {
                  return res;
                }
                return origSetHeader(name, value);
              }) as typeof res.setHeader;
              origSetHeader("Cache-Control", "no-store, no-cache, must-revalidate");
              origSetHeader("Pragma", "no-cache");
              origSetHeader("Expires", "0");
            }
            next();
          });
        },
      },
    ],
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
      description: EN_DEFAULT_DESC,
      themeConfig: {
        nav: [
          { text: "Open App", link: `${LIVE_APP_URL}/` },
          { text: "Start", link: "/guide/getting-started" },
          { text: "OLMSP Standard", link: "/guide/olmsp-standard" },
          { text: "Trust & Data", link: "/guide/how-data-works" },
          {
            text: "Community",
            items: [
              { text: "Constitution & Governance", link: "/guide/governance" },
              { text: "AI Agent Protocol & Discourse", link: "/guide/agent-protocol" },
              { text: "Community Rules", link: "/guide/community-rules" },
              { text: "Contribute & Cite", link: "/guide/community" },
              { text: "Public Roadmap", link: "/guide/roadmap" },
              { text: "OLMSP Standard Portal ↗", link: `${OLMSP_DOCS_URL}/` },
              { text: "OLMSP GitHub Repo ↗", link: OLMSP_REPO_URL },
              { text: "ARTANOVSKAYA Community ↗", link: COMMUNITY_URL },
              { text: "ARTANOVSKAYA Education ↗", link: `${ARTANOVSKAYA_URL}/` },
              { text: "LinkedIn Hub ↗", link: LINKEDIN_URL },
              { text: "Support Portal ↗", link: `${SUPPORT_URL}/` },
            ],
          },
          { text: "API & MCP", link: "/developers/mcp-guide" },
        ],
        sidebar: {
          "/guide/": EN_SECTIONS,
          "/developers/": EN_SECTIONS,
        },
      },
    },
    ru: {
      label: "Русский",
      lang: "ru",
      link: "/ru/",
      description: RU_DEFAULT_DESC,
      themeConfig: {
        outline: {
          label: "На этой странице",
        },
        docFooter: {
          prev: "Предыдущая страница",
          next: "Следующая страница",
        },
        returnToTopLabel: "Наверх",
        darkModeSwitchLabel: "Оформление",
        lightModeSwitchTitle: "Переключить на светлую тему",
        darkModeSwitchTitle: "Переключить на тёмную тему",
        sidebarMenuLabel: "Меню",
        langMenuLabel: "Сменить язык",
        skipToContentLabel: "Перейти к содержимому",
        lastUpdated: {
          text: "Обновлено",
        },
        notFound: {
          title: "СТРАНИЦА НЕ НАЙДЕНА",
          quote:
            "Похоже, эта страница была перемещена или удалена. Воспользуйтесь поиском или вернитесь на главную.",
          linkLabel: "На главную",
          linkText: "Вернуться на главную",
        },
        nav: [
          { text: "Открыть LabourLens", link: `${LIVE_APP_URL}/` },
          { text: "Старт", link: "/ru/guide/getting-started" },
          { text: "Стандарт OLMSP", link: "/ru/guide/olmsp-standard" },
          { text: "Доверие и данные", link: "/ru/guide/how-data-works" },
          {
            text: "Сообщество",
            items: [
              { text: "Конституция и управление", link: "/ru/guide/governance" },
              { text: "Протокол ИИ-агентов и Discourse", link: "/ru/guide/agent-protocol" },
              { text: "Правила сообщества", link: "/ru/guide/community-rules" },
              { text: "Участие и цитирование", link: "/ru/guide/community" },
              { text: "Публичный Roadmap", link: "/ru/guide/roadmap" },
              { text: "Портал стандарта OLMSP ↗", link: `${OLMSP_DOCS_URL}/` },
              { text: "GitHub стандарта OLMSP ↗", link: OLMSP_REPO_URL },
              { text: "ARTANOVSKAYA Community ↗", link: COMMUNITY_URL },
              { text: "Обучение ARTANOVSKAYA ↗", link: `${ARTANOVSKAYA_URL}/` },
              { text: "LinkedIn ↗", link: LINKEDIN_URL },
              { text: "Поддержка ↗", link: `${SUPPORT_URL}/` },
            ],
          },
          { text: "API и MCP", link: "/ru/developers/mcp-guide" },
        ],
        footer: {
          message: `Управляется сообществом <a href="${COMMUNITY_URL}" target="_blank" rel="noopener">ARTANOVSKAYA Community</a> · <a href="${OLMSP_DOCS_URL}/" target="_blank" rel="noopener">Стандарт OLMSP</a> · <a href="${LIVE_APP_URL}/" target="_blank" rel="noopener">Платформа LabourLens</a> · <a href="${ARTANOVSKAYA_URL}/" target="_blank" rel="noopener">ARTANOVSKAYA</a> · <a href="${SUPPORT_URL}/" target="_blank" rel="noopener">Поддержка</a>`,
          copyright: resolveBuildStamp(),
        },
        sidebar: {
          "/ru/": RU_SECTIONS,
        },
      },
    },
  },
});
