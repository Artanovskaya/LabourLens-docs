---
title: Публичные экспорты и ленты
description: "Анонимные публичные экспорты LabourLens: Markdown, Agent Markdown
  API, JSON v1 REST, RSS-ленты, Open Graph PNG-карточки 1200x630 и llms.txt."
---

LabourLens предоставляет пять официальных публичных форматов экспорта для читателей, RSS-агрегаторов, внешних приложений и ИИ-агентов. Все эндпоинты в этом руководстве **анонимны и работают только на чтение** — API-ключ не требуется.

Базовый URL для живых экспортов:

```text
https://career.artanovskaya.com
```

---

## 1. Экспорт в Markdown

Используйте Markdown, когда нужно передавать статьи или сводки напрямую в контекст LLM, заметки или статические пайплайны.

### Скачивание отдельной статьи

| Эндпоинт | Описание |
|---|---|
| `GET /items/{id}/markdown` | Скачивает статью как файл `.md` (`Content-Type: text/markdown; charset=utf-8`, `Content-Disposition: attachment`) |

Ответ содержит заголовки `Link: <canonical-url>; rel="canonical"` и `X-Robots-Tag: noindex`. Если статья недоступна для экспорта, возвращается `404`.

### Markdown API для агентов (`/api/v1/agent`)

| Эндпоинт | Основные параметры запроса | Описание |
|---|---|---|
| `GET /api/v1/agent` | `lang` | Машиночитаемый Markdown-справочник всех возможностей для агентов |
| `GET /api/v1/agent/latest` | `window` (`24h` \| `7d`), `mode` (`selected` \| `all`), `category`, `limit`, `lang` | Последняя сводка новостей в формате Markdown |
| `GET /api/v1/agent/hot` | `limit` (1–10), `lang` | Актуальные тренды в формате Markdown |
| `GET /api/v1/agent/daily` | `lang` | Последний ежедневный обзор (архив: `/api/v1/agent/daily/{YYYY-MM-DD}`) |
| `GET /api/v1/agent/weekly` | `lang` | Последний еженедельный обзор (архив: `/api/v1/agent/weekly/{YYYY-Www}`) |
| `GET /api/v1/agent/monthly` | `lang` | Последний ежемесячный обзор (архив: `/api/v1/agent/monthly/{YYYY-MM}`) |
| `GET /api/v1/agent/search` | `q` (2–200 символов), `window`, `category`, `limit`, `lang` | Полнотекстовый поиск с ответом в Markdown |
| `GET /api/v1/agent/stories/{publicId}` | `limit` (1–50), `lang` | Хронология сюжета из нескольких источников в Markdown |

```bash
curl -H "Accept-Encoding: gzip, br" \
  "https://career.artanovskaya.com/api/v1/agent/latest?window=24h&mode=selected&limit=10"
```

---

## 2. Публичный JSON REST API (`v1`)

Стабильные публичные JSON-эндпоинты, описанные схемой OpenAPI. Где поддерживается, передавайте `lang=en` для получения англоязычной версии.

| Эндпоинт | Описание |
|---|---|
| `GET /openapi-v1.json` | Спецификация OpenAPI для публичного `v1` JSON API |
| `GET /api/v1/items` | Постраничный список материалов (`mode`, `category`, `window`, `by`, `q`, `limit`, `cursor`, `lang`) |
| `GET /api/v1/hot-topics` | Актуальный рейтинг трендовых сюжетов |
| `GET /api/v1/stories/{publicId}` | Детальная хронология сюжета и связанные публикации |
| `GET /api/v1/dailies/latest` | Последний редакционный ежедневный обзор в JSON |
| `GET /api/v1/selected/snapshot` | Начальный снимок для инкрементальной синхронизации отобранных материалов (`fields`, `limit`, `page`) |
| `GET /api/v1/selected/changes` | Поток изменений по курсору из `/snapshot` (`cursor`, `limit`) |

:::tip[Инкрементальная синхронизация]
Для зеркалирования отобранных материалов сначала запросите `GET /api/v1/selected/snapshot`, чтобы получить валидный курсор, а затем опрашивайте `GET /api/v1/selected/changes?cursor=...`. Запрос к `/changes` без курсора или с невалидным курсором вернёт `409 snapshot_required`.
:::

---

## 3. RSS-ленты

Стандартные ленты `application/rss+xml; charset=utf-8`, совместимые с любыми RSS-ридерами и сценариями автоматизации.

| Путь ленты | Содержимое |
|---|---|
| `/feed.xml` | Выбор редакции (Top Picks) |
| `/feed/full.xml` | Выбор редакции с полным текстом |
| `/feed/all.xml` | Все публичные материалы |
| `/feed/daily.xml` | Ежедневные обзоры |
| `/feed/weekly.xml` | Еженедельные обзоры |
| `/feed/monthly.xml` | Ежемесячные обзоры |
| `/feed/category/{slug}.xml` | Выбор редакции по слагу категории |
| `/feed/full/category/{slug}.xml` | Выбор редакции с полным текстом по слагу категории |

Все ленты поддерживают `ETag` и кэшируются на 5 минут (`Cache-Control: public, max-age=300, s-maxage=300, must-revalidate`).

---

## 4. Визуальные карточки (OG PNG 1200×630)

Динамические Open Graph изображения PNG (1200×630), готовые для встраивания в рассылки, уведомления Slack/Discord, отчёты и превью в соцсетях.

| Эндпоинт | Описание |
|---|---|
| `GET /og/research/{slug}.png` | Карточка опубликованного исследовательского отчёта (английская версия: `/og/en/research/{slug}.png`) |
| `GET /og/indices.png` | Обзорная карточка рыночных индексов LabourLens |
| `GET /og/indices/{slug}.png` | Карточка конкретного рыночного индекса |

---

## 5. Обнаружение для ИИ (`llms.txt`)

Стандартизированные текстовые точки входа для LLM, краулеров и автономных агентов:

| URL | Содержимое |
|---|---|
| `https://career.artanovskaya.com/llms.txt` | Индекс API, MCP и страниц живой платформы |
| `https://labourlens.artanovskaya.com/llms.txt` | Карта портала документации |
| `https://labourlens.artanovskaya.com/llms-full.txt` | Расширенная сводка документации для загрузки в контекст LLM |

---

## Рекомендации по эффективности

Соблюдайте эти правила, чтобы интеграции работали быстро и бережно к инфраструктуре:

1. **Включите сжатие:** всегда передавайте заголовок `Accept-Encoding: gzip, br`, чтобы уменьшить размер ответов Markdown, JSON и RSS.
2. **Используйте условные запросы (`ETag` / `If-None-Match`):** сохраняйте `ETag` из ответа и отправляйте его в `If-None-Match` при следующем опросе. Если данные не изменились, сервер вернёт **`304 Not Modified`** с пустым телом.
3. **Соблюдайте частоту опроса:** ориентируйтесь на заголовок `Cache-Control` каждого эндпоинта:
   - Живые JSON/Markdown списки (`/api/v1/items`, `/api/v1/hot-topics`, `/api/v1/agent/latest`): **раз в 1–5 минут** (`max-age=60`).
   - RSS-ленты и снимки (`/feed*.xml`, `/api/v1/selected/snapshot`, `/api/v1/agent`): **раз в 5 минут или реже** (`max-age=300`).
   - Еженедельные/ежемесячные архивы и OG PNG-карточки: **раз в 15–60 минут** или по запросу.

```bash
# Пример: условный опрос с ETag и сжатием
curl -i \
  -H "Accept-Encoding: gzip, br" \
  -H 'If-None-Match: "<previous-etag>"' \
  "https://career.artanovskaya.com/feed.xml"
```

Нужен аутентифицированный доступ с квотами к нормализованным сигналам, индексам и странам? Смотрите [Справочник Data API](/ru/developers/data-api).

:::note[Дорожная карта совместимости (`OLMSP-3`)]
Эти публичные RSS-, Markdown- и OpenAPI JSON-ленты служат базой синдикации для запланированных профилей обмена [`OLMSP`](/ru/guide/olmsp-standard) (*Open Labour Market Signals Protocol*) v0.1 (`OLMSP-3`), совместимых со стандартами `Schema.org JobPosting`, `JEDx`, `HR Open Standards TCP` и `OTP/OJP` (*Open Talent / Job Protocol*).
:::
