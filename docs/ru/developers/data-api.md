# Справочник Data API

Передавайте активный токен с правом `data:read`:
```http
Authorization: Bearer <token>
```

## Эндпоинты
- `GET /api/data/v1/plans` — тарифы (`community`: 60 RPM / 50 000 в мес.; `enterprise`: 600 RPM / 2 000 000 в мес.).
- `GET /api/data/v1/signals?limit=25&category=hiring` — последние сигналы.
- `GET /api/data/v1/indices` — рыночные индексы.
- `GET /api/data/v1/countries` — страновая аналитика.
- `GET /api/data/v1/usage` — остаток квоты и статистика ошибок (не списывает квоту).

При превышении RPM или месячной квоты возвращается `HTTP 429` с заголовком `Retry-After`.
