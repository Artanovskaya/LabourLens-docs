# Дорожная карта (Roadmap)

## Работает сейчас (Stage 2A, 2C и 2D)
- **Admin MSP и Admin MCP:** сервисные токены, очередь L2-одобрений (`/admin/approvals`), журнал аудита (`/admin/audit`), 29 MCP-инструментов и динамический конфиг (`/admin/config`).
- **Индексы рынка (`/indices`):** скользящие индикаторы 0–100.
- **Страны (`/countries`):** страновые досье.
- **Data API (`/developers`, `/admin/data-api`):** scope `data:read`, RPM и атомарные месячные квоты UTC.
- **Research Reports (`/reports`, `/admin/research-reports`):** еженедельные отчёты с цитатами `[C#]`, динамическими OG-карточками и **LinkedIn Share Kit**.

## Следующая волна
- **Wave 2 — `modules/industry-intelligence/`:** отраслевые сигналы найма, сокращений и зарплатного давления.

## Запланировано / Заблокировано
- **Stage 2B:** пользовательские аккаунты, RBAC и изоляция тенантов (блокер для `personal-intelligence`).
- **Wave 2 — `profession-intelligence`:** требует датасетов O*NET/ESCO и рядов зарплат/вакансий.
