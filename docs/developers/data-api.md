# Data API Reference

The **LabourLens Data API** (`/api/data/v1/*`) provides normalized labour-market signals, indices, and country intelligence over authenticated JSON endpoints.

---

## Authentication

Pass an active Bearer token (issued in `/admin/data-api` with the `data:read` scope and bound to an active plan) on every authenticated request:

```http
Authorization: Bearer <your_service_token>
```

All authenticated responses return `Cache-Control: no-store`.

---

## Endpoints

### `GET /api/data/v1/plans` *(Public)*
Lists available Data API plans (`community`: 60 RPM / 50,000 req/month; `enterprise`: 600 RPM / 2,000,000 req/month). Cached for 300s (`Cache-Control: public, max-age=300`).

### `GET /api/data/v1/signals` *(Authenticated, Quota-Metered)*
Returns recent curated labour-market publications.
- **Query parameters:**
  - `limit` (integer `1..100`, default `25`)
  - `category` (optional category slug, e.g. `hiring`)
- **Response:** `{ "count": 25, "signals": [...] }`

### `GET /api/data/v1/indices` *(Authenticated, Quota-Metered)*
Returns latest LabourLens Market Indices snapshots.
- **Response:** `{ "indices": [...] }`

### `GET /api/data/v1/countries` *(Authenticated, Quota-Metered)*
Returns country-grouped labour-market summaries.
- **Response:** `{ "countries": [...] }`

### `GET /api/data/v1/usage` *(Authenticated, Free — Does Not Consume Quota)*
Returns current plan limits, UTC month start, used/remaining monthly quota, and per-endpoint request/error counts.
- **Response:**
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
      { "endpoint": "/api/data/v1/signals", "requests": 120, "errors": 0 }
    ]
  }
  ```

---

## Rate Limits, Quotas & Headers

Every authenticated response includes:
- `X-RateLimit-Limit` — allowed requests per 60-second sliding window
- `X-RateLimit-Remaining` — remaining requests in the current 60s window
- `X-RateLimit-Reset` — seconds until the window resets
- `X-RateLimit-Monthly-Limit` — monthly UTC quota for the bound plan *(omitted on `/usage`)*
- `X-RateLimit-Monthly-Remaining` — remaining requests in the current UTC month *(omitted on `/usage`)*

When a limit is exceeded, the API returns **`HTTP 429`** with `Retry-After`:

| Status | `error` Code | Cause |
|---|---|---|
| `401` | `unauthorized` | Missing, expired, or revoked Bearer token |
| `403` | `forbidden` | Missing `data:read` scope, paused/unbound `data_api_keys` row, or endpoint disallowed by plan |
| `429` | `rate_limit_exceeded` | Per-minute RPM limit exceeded (`retryAfterSeconds` + `Retry-After`) |
| `429` | `quota_exceeded` | Monthly UTC quota exceeded (`used`, `limit`, `retryAfterSeconds` + `Retry-After`) |

---

## Quick Examples

```bash
curl -H "Authorization: Bearer $LABOURLENS_TOKEN" \
  "https://career.artanovskaya.com/api/data/v1/signals?limit=10&category=hiring"
```

```typescript
const res = await fetch("https://career.artanovskaya.com/api/data/v1/usage", {
  headers: { Authorization: `Bearer ${process.env.LABOURLENS_TOKEN}` },
});
const usage = await res.json();
```
