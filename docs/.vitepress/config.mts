import { execSync } from "node:child_process";
import { defineConfig, type HeadConfig } from "vitepress";
import { EN_SECTIONS, LIVE_APP_URL, RU_SECTIONS, SITE_URL } from "./site-map.mjs";

const EN_DEFAULT_DESC =
  "Public community documentation for LabourLens readers, researchers, contributors, and API/MCP consumers.";
const RU_DEFAULT_DESC =
  "Публичная документация сообщества LabourLens для читателей, исследователей, участников комьюнити и разработчиков API и MCP.";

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
        ? "LabourLens Docs — Документация платформы аналитики рынка труда"
        : "LabourLens Docs — Global Labour Market Intelligence Documentation";
    const pageDesc =
      pageData.frontmatter?.description?.trim() ||
      pageData.description?.trim() ||
      (isRu ? RU_DEFAULT_DESC : EN_DEFAULT_DESC);

    const jsonLd = isHome
      ? {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "LabourLens Docs",
          url: canonicalUrl,
          inLanguage: isRu ? "ru" : "en",
          description: pageDesc,
          publisher: {
            "@type": "Organization",
            name: "LabourLens by Artanovskaya",
            url: "https://career.artanovskaya.com/",
          },
        }
      : {
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: rawTitle || pageTitle,
          description: pageDesc,
          url: canonicalUrl,
          inLanguage: isRu ? "ru" : "en",
          publisher: {
            "@type": "Organization",
            name: "LabourLens by Artanovskaya",
            url: "https://career.artanovskaya.com/",
          },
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
            ? "Портал документации LabourLens — аналитика рынка труда"
            : "LabourLens Community Documentation Portal",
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
    footer: {
      message: "LabourLens by Artanovskaya",
      copyright: resolveBuildStamp(),
    },
  },

  vite: {
    define: {
      __LABOURLENS_VP_CACHE_REV__: JSON.stringify("2"),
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
            if (req.url?.startsWith("/@fs/")) {
              const origSetHeader = res.setHeader.bind(res);
              res.setHeader = ((name: string, value: number | string | readonly string[]) => {
                if (name.toLowerCase() === "cache-control") {
                  return origSetHeader(name, "no-cache");
                }
                return origSetHeader(name, value);
              }) as typeof res.setHeader;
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
          { text: "Start", link: "/guide/getting-started" },
          { text: "Use Cases", link: "/guide/use-cases" },
          { text: "Trust & Data", link: "/guide/how-data-works" },
          { text: "API & MCP", link: "/developers/mcp-guide" },
          { text: "Community", link: "/guide/community" },
          { text: "Open App", link: `${LIVE_APP_URL}/` },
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
          { text: "Старт", link: "/ru/guide/getting-started" },
          { text: "Сценарии", link: "/ru/guide/use-cases" },
          { text: "Доверие и данные", link: "/ru/guide/how-data-works" },
          { text: "API и MCP", link: "/ru/developers/mcp-guide" },
          { text: "Комьюнити", link: "/ru/guide/community" },
          { text: "Открыть платформу", link: `${LIVE_APP_URL}/` },
        ],
        sidebar: {
          "/ru/": RU_SECTIONS,
        },
      },
    },
  },
});
