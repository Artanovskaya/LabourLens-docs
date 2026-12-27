# Дорожная карта продукта

`Synced App Commit: 78a57d9` · Регламент: [Методика ведения документации и Roadmap](/developers/docs-governance)

LabourLens развивается поэтапно поверх движка AIHOT. Каждый этап фиксируется в **реестре статусов** (`DONE` / `IN_PROGRESS` / `PLANNED` / `DEFERRED`) с привязкой к конкретному коммиту приложения.

---

## Реестр статусов (Waves 0–4 и LinkedIn Companion)

| Волна / ID | Возможность | Статус | Коммит | Документация / Примечания |
|---|---|---|---|---|
| **Core / Admin MSP** | Токены IAM (`/admin/iam/tokens`), контракт L2 `admin_approvals`, хеш-цепочка `audit_log` (`/admin/audit`), Admin MCP (`POST /api/admin/mcp`) | `DONE` | `3a9c0dc` | [Admin MSP](/ru/operators/admin-msp) |
| **Core / Config** | Динамическая таксономия и брендинг (`config_sets`, `config_versions`), 3 языка UI (`EN/RU/中文`), светлая/тёмная 4-токенная тема | `DONE` | `e600334` | [Обзор](/ru/guide/overview) |
| **Core / Auth** | Вход через `logto.io` OIDC (`/api/auth/oidc/*`, кнопка `Sign in` в `TopHeader`, выкл. если `LOGTO_*` не заданы) | `DONE` | `8175aa0` | Включается через `LOGTO_*` в Portainer |
| **Stage 2D / Indices** | `modules/labor-indices/` (`/indices`, часовые индексы 0–100, обогащённые карточки) | `DONE` | `78a57d9` | [Market Indices](/guide/indices) |
| **Stage 2D / Countries** | `modules/country-intelligence/` (`/countries`, 14 юрисдикций, включая MENA `EG`, `AE`, `SA`) | `DONE` | `677fc34` | [Country Intelligence](/guide/countries) |
| **Stage 2D / Industries** | `modules/industry-intelligence/` (`/industries`, `/industries/:slug`, обогащённые карточки) | `DONE` | `78a57d9` | [Отраслевая аналитика](/ru/guide/industries) |
| **Stage 2D / Data API** | `modules/data-api/` (`/api/data/v1/*`, `/admin/data-api`, `/developers` в `/more → Tools`) | `DONE` | `677fc34` | [Справочник Data API](/ru/developers/data-api) |
| **Stage 2D / Reports** | `modules/research-reports/` (`/reports`, цитаты `[C#]`, LLM v2, OG PNG 1200×630, Share Kit) | `DONE` | `78a57d9` | [Research Reports](/ru/editorial/research-publishing) |
| **Wave 0 / Epic 0.1–0.4** | Сканер CJK-zero по backend, `/changelog`, HMAC-защита `/feedback`, пайплайн `/hot`, `npm run allure:gate` | `DONE` | `677fc34` | [Local Testing](/developers/local-testing) |
| **Wave 1 / Epic 1.2** | `IntelligenceHero`, закреплённый `TopHeader`, 4-групповой `/more`, EN `/terms` и `/privacy` | `DONE` | `4129195` | [Обзор](/ru/guide/overview) |
| **Wave 1 / Epic 1.3** | Портал документации (`llms.txt`, `llms-full.txt`, SEO, EN+RU, гейт `docs:check`) | `DONE` | `7a974ef` | [Docs Governance](/developers/docs-governance) |
| **Wave 1 / LI-04** | `modules/editorial-briefing/` (`/items/:id` брифинги + grounded LLM v4) | `DONE` | `63dd526` | [Брифинги и тренды](/ru/guide/briefings) |
| **Wave 1 / LI-08** | Массовый импорт источников (`CSV/TSV/;/OPML/JSON`, `dry-run`, `long_tail`, 2-строчный тулбар `/admin/sources`) | `DONE` | `5614c73` | [Критерии отбора источников](/ru/guide/source-rubric) |
| **Wave 1 / LI-13** | `WorkforceTrendCloud` без LLM на `/hot` | `DONE` | `4129195` | [Брифинги и тренды](/ru/guide/briefings) |
| **Wave 2 / LI-12** | `modules/company-tracker/` (`/companies`, Hiring/Layoffs/RTO и навыки, расширен до 50/1500) | `DONE` | `78a57d9` | [Трекер компаний](/ru/guide/companies) |
| **Wave 1 / Epic 1.1** | Подключение живых лент (`BLS`, `Eurostat`, `OECD`, `ILO`) и загрузка `starter-sources-mena-eu-apac.csv` на стенд | `IN_PROGRESS` | `eed36e1` | Код готов; ожидается импорт в БД стенда |
| **Wave 2 / Epic 2.1** | Отдельные OG/PNG-карточки для `/indices` и Weekly Labor Pulse | `PLANNED` | — | OG/PNG для Research Reports уже работает |
| **Wave 2 / Epic 2.2** | Режим Executive Briefing (3-пунктовая сводка влияния на найм/компенсации) | `IN_PROGRESS` | `63dd526` | База работает в `modules/editorial-briefing/` |
| **Wave 3 / Epic 3.1** | Официальные макро-якоря (BLS JOLTS, Eurostat vacancy rate) в `labor-indices` | `PLANNED` | — | — |
| **Wave 3 / Epic 3.2** | Улучшенная детекция стран (LLM/tag-verified entity extraction) | `PLANNED` | — | — |
| **Wave 4 / PM-23** | Чистый перенос в приватные `artanovskaya/LabourLens` и `Artanovskaya/labourlens-docs` | `IN_PROGRESS` | `101f221` | Подготовка завершена; ждёт приёмки стенда (`PM-08`) |
| **Deferred / LI-06a** | `modules/profession-intelligence/` (O*NET / ESCO + ряды зарплат/вакансий) | `DEFERRED` | — | Заблокировано отсутствием датасетов O*NET/ESCO |
| **Deferred / LI-06b** | `modules/personal-intelligence/` (синк `starred`/`read` через `logto.io` OIDC, `/api/me/state`) | `DONE` | `52a70df` | Модуль и миграция `0324` готовы; активируется при заданных `LOGTO_*` в Portainer |
