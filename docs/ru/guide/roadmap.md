# Дорожная карта продукта

`Synced App Commit: f1eba24` · Руководство комьюнити: [Участие и использование](/ru/guide/community)

LabourLens развивается поэтапно поверх движка AIHOT. Каждый этап фиксируется в **реестре статусов** (`DONE` / `IN_PROGRESS` / `PLANNED` / `DEFERRED` / `PARTIAL`) с привязкой к конкретному коммиту приложения.

---

## Реестр статусов (Waves 0–4 и LinkedIn Companion)

| Волна / ID | Возможность | Статус | Коммит | Документация / Примечания |
|---|---|---|---|---|
| **Core / Governance** | Сервисные токены, L2-подтверждения мутаций и неизменяемый журнал аудита | `DONE` | `3a9c0dc` | Внутренний контур управления |
| **Core / Config** | Динамическая таксономия и брендинг (`config_sets`, `config_versions`), 3 языка UI (`EN/RU/中文`), светлая/тёмная 4-токенная тема | `DONE` | `e600334` | [Обзор](/ru/guide/overview) |
| **Core / Auth** | Опциональный вход через `logto.io` OIDC (`/api/auth/oidc/*`, кнопка `Sign in` в `TopHeader`) | `DONE` | `8175aa0` | Проверено (`S256` PKCE) |
| **Stage 2D / Indices** | `modules/labor-indices/` (`/indices`, часовые индексы 0–100, обогащённые карточки) | `DONE` | `78a57d9` | [Market Indices](/guide/indices) |
| **Stage 2D / Countries** | `modules/country-intelligence/` (`/countries`, 14 юрисдикций, включая MENA `EG`, `AE`, `SA`) | `DONE` | `677fc34` | [Country Intelligence](/guide/countries) |
| **Stage 2D / Industries** | `modules/industry-intelligence/` (`/industries`, `/industries/:slug`, `signals_7d` + `Hiring/Layoffs/RTO`, фикс regex в PG) | `DONE` | `16243cc` | [Отраслевая аналитика](/ru/guide/industries) |
| **Stage 2D / Data API** | `modules/data-api/` (`/api/data/v1/*`, `/developers` в `/more → Tools`) | `DONE` | `677fc34` | [Справочник Data API](/ru/developers/data-api) |
| **Stage 2D / Reports** | `modules/research-reports/` (`/reports`, цитаты `[C#]`, LLM v2, OG PNG 1200×630, Share Kit) | `DONE` | `78a57d9` | [Research Reports](/ru/guide/research-reports) |
| **Wave 0 / Epic 0.1–0.4** | Сканер CJK-zero по backend, `/changelog`, HMAC-защита `/feedback`, пайплайн `/hot`, `npm run allure:gate` | `DONE` | `677fc34` | Проверено автотестами качества |
| **Wave 1 / Epic 1.2** | `IntelligenceHero` (фикс фильтра `Policy`), полоса `HotTopics` под Hero, баннер `Workplace signals`, `TopHeader`, `/more`, EN `/terms` и `/privacy` | `DONE` | `9e36789` | [Обзор](/ru/guide/overview) |
| **Wave 1 / Epic 1.3** | Портал документации (`llms.txt`, `llms-full.txt`, SEO, EN+RU, гейт `docs:check`) | `DONE` | `7a974ef` | [Комьюнити](/ru/guide/community) |
| **Wave 1 / LI-04** | `modules/editorial-briefing/` (`/items/:id` брифинги + grounded LLM v4) | `DONE` | `63dd526` | [Брифинги и тренды](/ru/guide/briefings) |
| **Wave 1 / LI-08** | Массовый импорт источников (`CSV/TSV/;/OPML/JSON`, `dry-run`, `long_tail`) | `DONE` | `5614c73` | [Критерии отбора источников](/ru/guide/source-rubric) |
| **Wave 1 / LI-13** | `WorkforceTrendCloud` без LLM на `/hot` (`lg:col-span-12`, RU-метки, скрытие `unknown` delta) | `DONE` | `0432377` | [Брифинги и тренды](/ru/guide/briefings) |
| **Wave 2 / LI-12** | `modules/company-tracker/` (`/companies`, Hiring/Layoffs/RTO и навыки, расширен до 50/1500) | `DONE` | `78a57d9` | [Трекер компаний](/ru/guide/companies) |
| **Wave 1 / Epic 1.1** | Расширение живых лент (`150` проверенных фидов по Waves 1–3; `14/14` стран, `8/8` отраслей, `1,442+` статей) | `DONE` | `78a57d9` | Проверено в БД стенда |
| **Wave 2 / Epic 2.1** | Отдельные OG/PNG-карточки (`1200×630` + ETag/304) для `/indices` и `/indices/:slug` | `DONE` | `4061833` | `/og/indices.png` и `/og/indices/:slug.png` |
| **Wave 2 / Epic 2.2** | Режим Executive Briefing (grounded LLM `v4`: `Executive Brief`, `Key Takeaways`, `Deep Dive`, `Impact Analysis`, `Action Checklist`) | `DONE` | `63dd526` | Проверено (`STATUS=ready`, `MODEL=llm_grounded`) |
| **Wave 3 / Epic 3.1** | Официальные макро-якоря (BLS JOLTS, Eurostat vacancy rate) в `labor-indices` | `DONE` | `4061833` | `GET /api/indices/macro-anchors` (кэш 6ч) |
| **Wave 3 / Epic 3.2** | Улучшенная детекция стран/отраслей (`sources.tags` `country:*`/`industry:*` работает; LLM-верификация в ожидании) | `PARTIAL` | `157603c` | Fallback по тегам источников (`14/14` стран, `8/8` отраслей) |
| **Wave 3 / Promo Slots** | Единая ротируемая промо-карточка в сайдбаре (до 5 слотов, 6с ротация) + [Политика рекламы](/ru/guide/advertising-policy) | `DONE` | `f1eba24` | `rel="noopener noreferrer sponsored"` |
| **Wave 4 / PM-23** | Чистый перенос в приватные `artanovskaya/LabourLens` и `Artanovskaya/labourlens-docs` | `IN_PROGRESS` | `101f221` | Подготовка завершена; ждёт приёмки стенда (`PM-08`) |
| **Wave 3 / LI-06a** | `modules/profession-intelligence/` (24 роли `O*NET-SOC 2019`, `/professions`, `/professions/:slug`, Share Kit) | `DONE` | `4061833` | Готовый матчер; расширяется под полный импорт O*NET/ESCO |
| **Wave 2 / LI-06b** | `modules/personal-intelligence/` (синк `starred`/`read` через `logto.io` OIDC, `/api/me/state`) | `DONE` | `52a70df` | Проверено (`401` guard) |

---

## Утверждённый план доработок (по аудиту целевой аудитории и сценариев)

*Источник: `docs/Целевая_аудитория_пользовательские_сценарии.md` (сверено с `AIHOT-productization@0432377`). Официальные экспорты `JSON` (`/api/v1/*`, `/api/data/v1/*`), `Markdown` (`/items/:id/markdown`, `/agent/*.md`), `RSS` (`/rss`) и `PNG` (`/og/*.png`) уже работают.*

| ID | Доработка поверх существующих модулей | Статус | Ссылка | Примечания / Основание аудита |
|---|---|---|---|---|
| **D-EXP** | Табличный и документный экспорт (`CSV`, `Excel`, `PDF`) для `/reports` и `/indices` с метаданными методологии и версии данных | `PLANNED` | `§2.11` | Дополняет уже работающие `JSON`, `Markdown` и `RSS` |
| **D-WAGE** | Слой зарплатных диапазонов в `modules/profession-intelligence/` (разделение: официальные зарплаты vs вилки вакансий) | `PLANNED` | `§2.5 (#5, #16)`, `§2.9`, `§2.20` | Расширяет роли `O*NET-SOC 2019` (`4061833`) числовыми сериями |
| **D-SUB** | Подписки и уведомления об изменениях (по стране, профессии, компании, навыку) и сохранённые сравнения в `modules/personal-intelligence/` | `PLANNED` | `§2.5`, `§2.15`, `§2.18` | Расширяет `user_reader_state` (`starred`/`read`, `52a70df`) |
| **D-ASK** | Публичный UI-интерфейс AI-исследователя на сайте поверх уже работающего `/api/mcp` | `PLANNED` | `§2.8`, `§2.17`, `§2.19` | Backend MCP (`7` read-only инструментов) уже работает; нужен веб-UI |
| **D-LANG** | Арабский (`AR`) для MENA + `ES` / `DE` / `FR` в UI и мультиязычный ingest/нормализация неанглоязычных лент | `PLANNED` | `§2.12`, `§2.13` | Расширяет `EN / RU / 中文` UI и `editorial/english.ts` |
| **D-LAW** | Структурированные карточки трудовых и миграционных норм в `/countries/:code` («норма vs практика», дата актуальности, дисклеймер) | `PLANNED` | `§2.14` | Расширяет `14` страновых досье (`countries.ts`) |
| **D-SPACE** | Командные пространства `Business`, `Research` и `Education & Policy` | `DEFERRED` | `§2.8`, `§2.10`, `§2.18` | Отложено до реализации `D-SUB` и стабилизации ядра |
| **D-AI-MATRIX** | Матрица «задачи профессии × AI» (автоматизация vs дополнение vs спрос) и мультифакторное сравнение стран для найма | `DEFERRED` | `§2.20`, `§2.21`, `§2.22` | Отложено до `D-WAGE` и завершения `Wave 3 / Epic 3.2` |

---

## План роста трафика и дистрибуции (без усложнения системы)

*Источник: `docs/LabourLens_Application_Roadmap_v0.3.md` (§1, §7, §9) и `docs/Playbook_LabourLens_v3.docx` (сверено с `AIHOT-productization@3a20cc1`).*

| ID | Доработка для трафика | Статус | Источник | Примечания / Основание аудита |
|---|---|---|---|---|
| **T-1** | Включить `/indices/*` и `/countries/*` в `sitemap.xml` | `PLANNED` | `Roadmap v0.3 §7` | В `companies`, `industries`, `professions`, `reports` уже есть `sitemap` в `server.ts`; в `indices` и `countries` — ещё нет |
| **T-2** | Внутренняя перелинковка `Related Dossiers` на `/items/:id` и `/reports/:slug` | `PLANNED` | `Roadmap v0.3 §7` | Связка новостей/отчётов с досье страны, отрасли, профессии и компании |
| **T-3** | Единый `OG PNG 1200×630` + `LinkedIn Share Kit` на `/countries/:code` и `/industries/:slug` | `PLANNED` | `Playbook v3` / `§7` | Переиспользует готовый паттерн `OG PNG` из `reports` и `indices` |
| **T-4** | Лёгкий фид / webhook готовых `linkedin_post_en`/`ru` для внешней дистрибуции (`n8n` / `Postiz`) | `PLANNED` | `Roadmap v0.3 §1, §9` | Выносит автопостинг за пределы ядра AIHOT |
| **T-5** | Публичный EN+RU глоссарий и FAQ («Как читать показатели рынка труда», JOLTS, vacancy rate) | `PLANNED` | `Playbook v3` / `§7` | Accessible Layer со ссылками на живые `/indices` и `/reports` |
| **T-6** | Перевести `GET /llms.txt` приложения (`llmsTxt()` в `llms.ts`) на английский при `SITE.locale = "en"` + добавить ссылку на `https://labourlens.pages.dev/llms.txt` | `PLANNED` | `Аудит кода` | Сейчас `llmsTxt()` отдаёт китайский шаблонный текст при `ENGLISH = null` |
