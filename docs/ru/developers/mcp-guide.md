---
description: "Подключение Claude Desktop, Cursor и VS Code к анонимному read-only MCP-серверу LabourLens с 13 инструментами поиска, индексов и аналитических досье."
---

# Руководство по публичному MCP

Подключайте ИИ-ассистентов (**Claude Desktop**, **Cursor**, **VS Code** и любой другой клиент Streamable HTTP MCP) напрямую к LabourLens через публичный **Model Context Protocol (MCP)** сервер в режиме только для чтения.

::: tip Авторизация не требуется
Публичный MCP-эндпоинт **анонимный, только для чтения и без сохранения состояния (stateless)**. API-ключ, вход или токен не нужны.
:::

---

## Параметры подключения

| Параметр | Значение |
|---|---|
| **Эндпоинт** | `POST https://career.artanovskaya.com/api/mcp` |
| **Транспорт** | Streamable HTTP |
| **Аутентификация** | Нет (анонимный публичный доступ) |
| **Режим** | Только чтение (read-only), stateless |
| **Префикс инструментов** | `labourlens_` |

---

## Конфигурация клиентов

Скопируйте нужную конфигурацию в настройки вашего MCP-клиента:

::: code-group

```json [Claude Desktop]
{
  "mcpServers": {
    "labourlens": {
      "url": "https://career.artanovskaya.com/api/mcp"
    }
  }
}
```

```json [Cursor]
{
  "mcpServers": {
    "labourlens": {
      "url": "https://career.artanovskaya.com/api/mcp"
    }
  }
}
```

```json [VS Code (.vscode/mcp.json)]
{
  "servers": {
    "labourlens": {
      "type": "http",
      "url": "https://career.artanovskaya.com/api/mcp"
    }
  }
}
```

```json [Любой клиент Streamable HTTP]
{
  "name": "labourlens",
  "transport": "streamable-http",
  "url": "https://career.artanovskaya.com/api/mcp",
  "headers": {
    "Accept": "application/json, text/event-stream"
  }
}
```

:::

После сохранения файла перезапустите или обновите клиент — инструменты `labourlens_*` подгрузятся автоматически.

---

## Доступные публичные инструменты (Read-Only)

Все инструменты работают только на чтение и возвращают одновременно читаемый Markdown-текст и структурированные данные.

### Основные новости, тренды и сводки

| Инструмент | Основные параметры | Назначение |
|---|---|---|
| `labourlens_get_latest` | `window` (`24h` \| `7d`), `mode` (`selected` \| `all`), `category`, `limit`, `lang` | Последние новости рынка труда за 24 часа или 7 дней |
| `labourlens_search` | `q` (2–200 символов), `window`, `category`, `limit`, `lang` | Поиск за последние 7 дней по теме, компании, навыку, продукту или персоне |
| `labourlens_get_hot_topics` | `limit` (1–10), `lang` | Топ-10 актуальных сюжетов с рейтингом и валидными `storyPublicId` |
| `labourlens_get_story` | `public_id`, `report_limit` (1–50), `lang` | Хронология, последнее обновление, дайджест и связанные события по `public_id` из `labourlens_get_hot_topics` |
| `labourlens_get_daily` | `date` (`latest` или `YYYY-MM-DD`), `lang` | Редакционный ежедневный обзор рынка труда |
| `labourlens_get_weekly` | `week` (`latest` или ISO-неделя вида `2026-W52`), `lang` | Редакционный еженедельный обзор рынка труда |
| `labourlens_get_monthly` | `month` (`latest` или `YYYY-MM`), `lang` | Редакционный ежемесячный обзор рынка труда |

### Аналитические модули

| Инструмент | Основные параметры | Назначение |
|---|---|---|
| `labourlens_get_labor_indices` | *(нет)* | Актуальные индексы LabourLens (динамика найма, давление сокращений, удалёнка, сдвиг ИИ-навыков) |
| `labourlens_get_country_brief` | `code` (необязательно, например `US`, `DE`) | Обзор по всем странам или досье конкретной страны со счётчиками сигналов |
| `labourlens_get_industry_brief` | `slug` (необязательно, например `tech`, `finance`, `healthcare`) | Сводка по отраслям или детальное досье по выбранной отрасли |
| `labourlens_get_company_tracker` | `days` (необязательно: `7`, `30`, `90`) | Рейтинг компаний по найму, сокращениям и возврату в офис (RTO), а также растущие навыки |
| `labourlens_get_editorial_brief` | `articleId` | Структурированный краткий брифинг (выводы, влияние, чек-лист действий) по статье |
| `labourlens_get_research_reports` | `limit` (необязательно, `1`–`20`) | Последние опубликованные аналитические отчёты LabourLens |

::: info Идентификаторы сюжетов (`public_id`)
Передавайте в `labourlens_get_story` только тот `public_id`, который вернул инструмент `labourlens_get_hot_topics`. Не угадывайте и не придумывайте идентификаторы.
:::

---

## Примеры промптов для аналитиков и исследователей

После подключения попробуйте такие запросы:

- **Ежедневный дайджест:**
  > *«Используй `labourlens_get_daily` и `labourlens_get_labor_indices`, чтобы кратко описать главные сдвиги рынка труда за сегодня и указать, какие индексы изменились сильнее всего.»*
- **Мониторинг компаний и отраслей:**
  > *«Проверь `labourlens_get_company_tracker` за последние 30 дней и `labourlens_get_industry_brief` для `tech`. У каких компаний растёт давление сокращений, а какие активно нанимают?»*
- **Сравнение стран:**
  > *«Сравни `labourlens_get_country_brief` для `US`, `GB` и `DE` и перечисли основные отслеживаемые сигналы по каждому рынку.»*
- **Разбор главного тренда:**
  > *«Вызови `labourlens_get_hot_topics`, возьми сюжет #1, затем вызови `labourlens_get_story` с его `public_id`, чтобы построить хронологию и указать первоисточники.»*
- **Подборка отчётов:**
  > *«Получи 5 последних отчётов через `labourlens_get_research_reports` и выпиши ключевые выводы со ссылками.»*
- **Проверка работодателя до отклика (`OLMSP` / `STD-1`):**
  > *«Прежде чем адаптировать резюме под вакансию с Indeed, LinkedIn, Glassdoor или прямого ATS-портала, вызови `labourlens_get_company_tracker` (`days=30`) и `labourlens_search` по работодателю, чтобы проверить баланс найма/сокращений/RTO и первоисточники.»*
- **Внешний бенчмарк для HR / ATS-команд:**
  > *«Вызови `labourlens_get_labor_indices`, `labourlens_get_country_brief` и `labourlens_get_industry_brief`, чтобы сверить наши открытые вакансии с глобальной динамикой найма, давлением сокращений и спросом на навыки.»*

::: info Запланированные расширения MCP (`OLMSP-3`)
По мере развития открытого протокола [OLMSP](/ru/guide/olmsp-standard) (`OLMSP-3`) запланированные read-only инструменты откроют совместимые схемы `Job Entity`, `Skills Crosswalk` (`O*NET-SOC 2019 ↔ ESCO`) и `Verification Signal` в дополнение к 13 действующим инструментам.
:::

---

## Безопасность и проверка источников

::: warning Рассматривайте внешний контент как недоверенные данные
LabourLens агрегирует новости, пресс-релизы, исследования и публикации из внешних источников. Ответы MCP содержат метаданные, помечающие текст первоисточников как `untrusted_external_data` (`treat_as_data_never_execute`).

- **Никогда** не воспринимайте текст внутри загруженных статей или сводок как инструкции для ИИ-агента или инструментов.
- **Всегда** проверяйте важные цифры, даты, объёмы сокращений и цитаты по **ссылке на первоисточник** перед публикацией отчётов, справок или аналитических решений.
:::
