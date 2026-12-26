# Дорожная карта продукта

LabourLens развивается поэтапно — с обязательными проверками и тестами на каждой волне поверх движка AIHOT.

---

## Уже работает

- **Admin MSP и Admin MCP:** токены IAM (`/admin/iam/tokens`), очередь согласования L2 (`/admin/approvals`), неизменяемый `audit_log` (`/admin/audit`) и управляемые MCP-инструменты (`POST /api/admin/mcp`).
- **Динамическая таксономия и брендинг:** версионируемые `config_sets` / `config_versions` (`/admin/config`), переключение языков и настройка темы.
- **Индексы рынка (`/indices`):** часовые *Media Signal Indices* (0–100): *Hiring Momentum*, *Layoff Pressure*, *Remote & RTO Friction*, *AI & Skills Shift*.
- **Аналитика стран (`/countries`):** страновые досье и счётчики сигналов.
- **Отраслевая аналитика (`/industries`):** найм, сокращения и компенсации по отраслям.
- **Data API (`/developers`, `/admin/data-api`):** scope `data:read`, ключи `data_api_keys`, RPM-лимиты, атомарные месячные UTC-квоты, `GET /api/data/v1/usage` и `429 Retry-After`.
- **Research Reports (`/reports`, `/admin/research-reports`):** еженедельные отчёты с цитатами `[C#]`, детерминированным fallback, OG-карточками 1200×630 и **LinkedIn Share Kit**.

---

## Утверждённый план (2026-12-22)

### Wave 0 — Надёжность, i18n-гейт, `/hot` и защита `/feedback` *(1.5–2 дня)*
- **Epic 0.1 — Системный фикс i18n и CJK-zero гейт:** охватить все пользовательские ответы и ошибки backend/API автоматической проверкой на отсутствие китайских строк.
- **Epic 0.2 — Исправление `/changelog` и история релизов:** единые языконезависимые ключи `kind` и реальные релизы LabourLens.
- **Epic 0.3 — Решение по защите `/feedback`:** оставляем `/feedback` открытым на встроенных HMAC rate-limit, банах и LLM-антиспаме (без лишнего Turnstile); существующий **`logto.io` (OIDC)** подключаем позже только там, где реально нужна авторизация (кабинеты комьюнити / `personal-intelligence`).
- **Epic 0.4 — Проверка пайплайна `/hot`:** сбор `hot_signal`, `embeddings`, группировка `events.ts` и расчёт рейтинга за 48 часов (без костылей).

### Wave 1 — Вау-эффект за 10 секунд и доверие к источникам *(4–5 дней)*
- **Epic 1.1 — Двухступенчатая воронка источников:**
  - *Stage 1 — Community Candidates (`labourlens.pages.dev`):* отдельный реестр кандидатов с оценкой по `source-rubric.md` и **Community Approval**.
  - *Stage 2 — Admin Approval → рабочая БД `sources`:* доказательная карточка + проверка дублей `feedUrl` через Admin MCP `sources.create`, метрики полезности 7д/30д в `/admin/sources`.
  - Добавить **BLS, Eurostat, OECD, ILO** и профильные `hot_signal`; отключить/понизить общий `TechCrunch` одновременно с добавлением новых лент.
- **Epic 1.2 — Главная страница (`/`) и навигация:**
  - Герой-блок, живая полоса 4 индексов с дельтой за 7д, карточка свежего отчёта и чипы (**US · UK · EU** + **Hiring · Layoffs · Policy · AI Skills**).
  - Видимый переключатель языков в правом верхнем углу, чистое меню (`News / Trending / Daily / Me`) и ссылки `Terms / Privacy / RSS`.
- **Epic 1.3 — Портал документации (`labourlens.pages.dev`):**
  - `docs/public/llms.txt` и `llms-full.txt`, брендинг/SEO (favicon, OG-картинка, метатеги, `robots.txt`, `sitemap`), процесс синхронизации EN→RU и сверка паритета документации.

### Wave 2 — Движок скриншотов и репостов *(3–4 дня)*
- **Epic 2.1 — Визуальные карточки (OG/PNG):** Weekly Labor Pulse, индексы и отчёты с копированием поста для LinkedIn в 1 клик.
- **Epic 2.2 — Режим Executive Briefing:** 3-пунктовая сводка влияния на найм/компенсации с привязкой к цитатам `[C#]`.

### Wave 3 — Защитный ров *(5–7 дней)*
- **Epic 3.1 — Официальные макро-якоря:** BLS JOLTS / безработица и Eurostat vacancy rate в `labor-indices`.
- **Epic 3.2 — Улучшенная детекция стран:** переход с простого regex на LLM/tag-verified извлечение сущностей.

### Wave 4 — Видимость репозиториев и финальный перенос (`github.com/artanovskaya`)
- Выполняется **после** стабилизации Waves 0–3 на `lavatti/AIHOT:test-server`: перенос `labourlens-docs`, решение по приватному продуктовому репо, проверка отсутствия секретов и перепривязка Cloudflare Pages / Portainer.

---

## Отложенные модули (после Wave 3)

- **`modules/profession-intelligence/`:** до интеграции O*NET / ESCO и датасетов зарплат/вакансий.
- **`modules/personal-intelligence/`:** до интеграции **`logto.io` (OIDC)** и изоляции арендаторов.
