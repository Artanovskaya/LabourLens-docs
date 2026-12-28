---
description: "Справочник бесплатного авторизованного LabourLens Data API (/api/data/v1/*): планы, сигналы, индексы, страны, квоты, заголовки и примеры кода."
---

# Справочник Data API

**LabourLens Data API** (`/api/data/v1/*`) предоставляет нормализованные сигналы рынка труда, рыночные индексы и страновую аналитику через аутентифицированные JSON-эндпоинты для исследований, дашбордов и внутренних аналитических пайплайнов.

::: tip Бесплатный аутентифицированный доступ
Доступ к LabourLens Data API бесплатен по активному Bearer-токену с правом `data:read`, привязанному к тарифному плану Data API. Если вам нужен публичный доступ без токена для чтения материалов, лент или ИИ-агентов, используйте [Публичные экспорты и ленты](/ru/developers/exports) или [Руководство по публичному MCP](/ru/developers/mcp-guide).
:::

---

## Базовый URL и аутентификация

Все эндпоинты доступны по адресу:

```text
https://career.artanovskaya.com
```

Передавайте активный Bearer-токен в заголовке `Authorization` при каждом аутентифицированном запросе:

```http
Authorization: Bearer <your_token>
```

- Требуемое право (scope): `data:read`
- Все аутентифицированные ответы содержат заголовок `Cache-Control: no-store`, чтобы промежуточные прокси не кэшировали данные токена и заголовки квоты.
- Эндпоинт `/api/data/v1/plans` является **публичным** и кэшируется на 5 минут (`Cache-Control: public, max-age=300`).

---

## Обзор эндпоинтов

| Метод и путь | Аутентификация | Списывает квоту | Описание |
|---|---|---|---|
| `GET /api/data/v1/plans` | Публичный | Нет | Список доступных планов Data API, лимитов RPM и месячных квот |
| `GET /api/data/v1/signals` | Bearer (`data:read`) | Да | Последние публичные сигналы рынка труда с фильтром по категории |
| `GET /api/data/v1/indices` | Bearer (`data:read`) | Да | Актуальные значения рыночных индексов LabourLens и изменение за 7 дней |
| `GET /api/data/v1/countries` | Bearer (`data:read`) | Да | Сводка по активным странам и количеству отслеживаемых сигналов |
| `GET /api/data/v1/usage` | Bearer (`data:read`) | Нет | Лимиты плана, расход месячной квоты (UTC) и статистика по эндпоинтам |

---

## Описание эндпоинтов

### `GET /api/data/v1/plans` *(Публичный)*

Возвращает список доступных планов Data API и разрешённых эндпоинтов. Кэшируется с `Cache-Control: public, max-age=300`.

**Пример ответа (`200 OK`):**

```json
{
  "plans": [
    {
      "slug": "community",
      "name": "Community / Research",
      "rate_limit_rpm": 60,
      "monthly_quota": 50000,
      "allowed_endpoints": [
        "/api/data/v1/signals",
        "/api/data/v1/indices",
        "/api/data/v1/countries"
      ]
    },
    {
      "slug": "enterprise",
      "name": "Enterprise Data Feed",
      "rate_limit_rpm": 600,
      "monthly_quota": 2000000,
      "allowed_endpoints": [
        "/api/data/v1/signals",
        "/api/data/v1/indices",
        "/api/data/v1/countries"
      ]
    }
  ]
}
```

### `GET /api/data/v1/signals` *(Аутентифицированный, учитывается в квоте)*

Возвращает последние отобранные публикации рынка труда, отсортированные по убыванию `timeline_at`.

**Параметры запроса:**

| Параметр | Тип | По умолчанию | Описание |
|---|---|---|---|
| `limit` | целое число (`1`–`100`) | `25` | Максимальное количество сигналов в ответе |
| `category` | строка (необязательно) | — | Фильтр по слагу категории (например, `hiring`) |

**Пример ответа (`200 OK`):**

```json
{
  "count": 1,
  "signals": [
    {
      "article_id": "ll-2026-12-27-001",
      "title": "European tech employers expand AI engineering hiring",
      "summary": "Survey data indicates renewed demand for applied ML and platform roles across major EU hubs.",
      "category": "hiring",
      "tags": ["ai-skills", "eu", "engineering"],
      "score": 84,
      "timeline_at": "2026-12-27T10:15:00.000Z"
    }
  ]
}
```

### `GET /api/data/v1/indices` *(Аутентифицированный, учитывается в квоте)*

Возвращает актуальный снимок каждого рыночного индекса LabourLens вместе с изменением за 7 дней (`delta_7d`).

**Пример ответа (`200 OK`):**

```json
{
  "indices": [
    {
      "slug": "hiring-momentum",
      "name": "Hiring Momentum Index",
      "unit": "score_0_100",
      "period_date": "2026-12-27",
      "value": 62.4,
      "delta_7d": 1.8
    },
    {
      "slug": "layoff-pressure",
      "name": "Layoff Pressure Index",
      "unit": "score_0_100",
      "period_date": "2026-12-27",
      "value": 38.1,
      "delta_7d": -2.3
    }
  ]
}
```

### `GET /api/data/v1/countries` *(Аутентифицированный, учитывается в квоте)*

Возвращает активные страны, отсортированные по убыванию количества отслеживаемых сигналов, затем по коду страны.

**Пример ответа (`200 OK`):**

```json
{
  "countries": [
    {
      "code": "US",
      "name": "United States",
      "region": "North America",
      "currency": "USD",
      "signal_count": 412
    },
    {
      "code": "GB",
      "name": "United Kingdom",
      "region": "Europe",
      "currency": "GBP",
      "signal_count": 185
    }
  ]
}
```

### `GET /api/data/v1/usage` *(Аутентифицированный, бесплатный — не списывает квоту)*

Возвращает привязанный к токену план, лимит запросов в минуту, расход месячной квоты (UTC) и статистику запросов и ошибок по каждому эндпоинту. Вызов этого метода **не** увеличивает `usedMonth`.

**Пример ответа (`200 OK`):**

```json
{
  "plan": "community",
  "orgName": "Acme Research",
  "rateLimitRpm": 60,
  "monthlyQuota": 50000,
  "usedMonth": 142,
  "remainingMonth": 49858,
  "monthStartUtc": "2026-12-01",
  "byEndpoint": [
    {
      "endpoint": "/api/data/v1/signals",
      "requests": 120,
      "errors": 0
    },
    {
      "endpoint": "/api/data/v1/indices",
      "requests": 22,
      "errors": 0
    }
  ]
}
```

---

## Примеры кода

::: code-group

```bash [curl]
export LABOURLENS_TOKEN="<your_token>"

# Публичный список планов (токен не требуется)
curl "https://career.artanovskaya.com/api/data/v1/plans"

# Последние сигналы найма
curl -i \
  -H "Authorization: Bearer $LABOURLENS_TOKEN" \
  "https://career.artanovskaya.com/api/data/v1/signals?limit=10&category=hiring"

# Актуальные рыночные индексы
curl \
  -H "Authorization: Bearer $LABOURLENS_TOKEN" \
  "https://career.artanovskaya.com/api/data/v1/indices"

# Проверка остатка месячной квоты (не списывает квоту)
curl \
  -H "Authorization: Bearer $LABOURLENS_TOKEN" \
  "https://career.artanovskaya.com/api/data/v1/usage"
```

```js [JavaScript (fetch)]
const BASE_URL = "https://career.artanovskaya.com";
const TOKEN = process.env.LABOURLENS_TOKEN;

async function fetchSignals({ limit = 10, category = "hiring" } = {}) {
  const url = new URL("/api/data/v1/signals", BASE_URL);
  url.searchParams.set("limit", String(limit));
  if (category) url.searchParams.set("category", category);

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Accept-Encoding": "gzip, br",
    },
  });

  if (res.status === 429) {
    const retryAfter = Number(res.headers.get("retry-after") ?? "60");
    throw new Error(`Превышен лимит запросов или квота. Повторите через ${retryAfter} с.`);
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(`HTTP ${res.status}: ${err.detail ?? res.statusText}`);
  }

  console.log("Осталось (60 с):", res.headers.get("x-ratelimit-remaining"));
  console.log("Осталось (месяц):", res.headers.get("x-ratelimit-monthly-remaining"));
  return res.json();
}

const data = await fetchSignals({ limit: 10, category: "hiring" });
console.log(data.count, data.signals);
```

```python [Python (requests)]
import os
import time
import requests

BASE_URL = "https://career.artanovskaya.com"
TOKEN = os.environ["LABOURLENS_TOKEN"]

def get_signals(limit: int = 10, category: str | None = "hiring") -> dict:
    params = {"limit": limit}
    if category:
        params["category"] = category

    headers = {
        "Authorization": f"Bearer {TOKEN}",
        "Accept-Encoding": "gzip, br",
    }

    res = requests.get(f"{BASE_URL}/api/data/v1/signals", params=params, headers=headers, timeout=15)
    if res.status_code == 429:
        retry_after = int(res.headers.get("Retry-After", "60"))
        print(f"Превышен лимит или квота; ожидание {retry_after} с")
        time.sleep(min(retry_after, 60))
        res = requests.get(f"{BASE_URL}/api/data/v1/signals", params=params, headers=headers, timeout=15)

    res.raise_for_status()
    return res.json()

payload = get_signals(limit=10, category="hiring")
print(f"Загружено сигналов: {payload['count']}")
```

:::

---

## Лимиты, квоты и заголовки

Каждый аутентифицированный ответ содержит заголовки скользящего 60-секундного лимита. Эндпоинты, учитываемые в квоте, дополнительно возвращают заголовки месячной квоты (UTC):

| Заголовок | Описание | Присутствует в `/usage` |
|---|---|---|
| `X-RateLimit-Limit` | Максимум запросов за 60-секундное скользящее окно | Да |
| `X-RateLimit-Remaining` | Оставшиеся запросы в текущем 60-секундном окне | Да |
| `X-RateLimit-Reset` | Секунды до сброса текущего окна | Да |
| `X-RateLimit-Monthly-Limit` | Месячная квота UTC для привязанного плана | Нет |
| `X-RateLimit-Monthly-Remaining` | Оставшиеся запросы в текущем месяце UTC | Нет |
| `Retry-After` | Секунды ожидания перед повтором (при `HTTP 429`) | При `429` |

---

## Справочник ошибок

| HTTP-статус | Код `error` | Причина |
|---|---|---|
| `401` | `unauthorized` | Отсутствует, повреждён, истёк или отозван Bearer-токен |
| `403` | `forbidden` | У токена нет права `data:read`, отсутствует/приостановлена привязка к плану Data API или план не разрешает запрошенный эндпоинт |
| `429` | `rate_limit_exceeded` | Превышен минутный лимит RPM (возвращаются `retryAfterSeconds` и заголовок `Retry-After`) |
| `429` | `quota_exceeded` | Исчерпана месячная квота UTC (возвращаются `used`, `limit`, `retryAfterSeconds` и заголовок `Retry-After`) |

---

## Устранение неполадок

### `401 unauthorized`
- Проверьте формат заголовка: строго `Authorization: Bearer <token>` без лишних кавычек и пробелов в конце.
- Убедитесь, что переменная окружения (например, `LABOURLENS_TOKEN`) передаётся в процесс, выполняющий запрос.
- Если токен истёк или был отозван, запросите новый.

### `403 forbidden`
- Проверьте поле `detail` в теле JSON-ответа:
  - `"Token lacks required 'data:read' scope."` — токен выпущен без права `data:read`. Нужен токен с правом `data:read`.
  - `"Token is not bound to an active Data API plan."` — токен существует, но не привязан к активному тарифу Data API или привязка приостановлена.
  - `"Plan '<slug>' does not allow <endpoint>."` — план ограничивает доступ к эндпоинтам; проверьте `allowed_endpoints` в `GET /api/data/v1/plans`.

### `429 rate_limit_exceeded` или `quota_exceeded`
- Перед повторным запросом всегда читайте заголовок `Retry-After` (в секундах).
- При **`rate_limit_exceeded`** подождите минимум `Retry-After` секунд (до 60 с), снизьте параллелизм запросов и кэшируйте ответы на своей стороне.
- При **`quota_exceeded`** проверьте `GET /api/data/v1/usage` (`usedMonth`, `monthlyQuota`, `byEndpoint`). Квота автоматически сбрасывается в `00:00 UTC` первого числа следующего месяца (`monthStartUtc`).

---

## Запланированная совместимость с открытым протоколом (`OLMSP-3`)

Контракт `/api/data/v1/*` выступает эталонным интерфейсом LabourLens для будущей спецификации [`OLMSP`](/ru/guide/olmsp-standard) (*Open Labour Market Signals Protocol*) v0.1 (`OLMSP-3`). Дополнительные схемы стандартизируют три совместимые сущности без поломки текущих эндпоинтов:

- **`Job Entity`:** нормализованная карточка вакансии (`direct employer` vs `intermediary`, `posted_at` / `closed_at`, ключ дедупликации, стандартная профессия и регион).
- **`Skills Crosswalk`:** двусторонние соответствия на базе `O*NET-SOC 2019 ↔ ESCO` (с поддержкой `Open Skills Network` / `CTDL`).
- **`Verification Signals`:** проверяемое происхождение, ссылки на первоисточники `[C#]` и индикаторы устаревания / риска ghost-вакансий.
