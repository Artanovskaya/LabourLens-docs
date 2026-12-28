---
description: "Reference for the free authenticated LabourLens Data API (/api/data/v1/*): plans, signals, indices, countries, usage quotas, headers, and code examples."
---

# Data API Reference

The **LabourLens Data API** (`/api/data/v1/*`) provides normalized labour-market signals, market indices, and country-level intelligence over authenticated JSON endpoints for research, dashboards, and internal analytics pipelines.

::: tip Free Authenticated Access
The LabourLens Data API is free to use with an active Bearer service token carrying the `data:read` scope and bound to a Data API plan. If you want zero-auth public access for reading articles, feeds, or AI agents, use the [Public Exports & Feeds](/developers/exports) or the [Public MCP Guide](/developers/mcp-guide).
:::

---

## Base URL & Authentication

All endpoints are served from:

```text
https://career.artanovskaya.com
```

Pass your active Bearer token in the `Authorization` header on every authenticated request:

```http
Authorization: Bearer <your_token>
```

- Required scope: `data:read`
- All authenticated responses return `Cache-Control: no-store` so downstream proxies never cache token-scoped data or quota headers.
- The `/api/data/v1/plans` endpoint is **public** and cached for 5 minutes (`Cache-Control: public, max-age=300`).

---

## Endpoints Overview

| Method & Path | Auth | Consumes Quota | Description |
|---|---|---|---|
| `GET /api/data/v1/plans` | Public | No | Lists available Data API plans, RPM limits, and monthly quotas |
| `GET /api/data/v1/signals` | Bearer (`data:read`) | Yes | Returns recent public labour-market signals with optional category filter |
| `GET /api/data/v1/indices` | Bearer (`data:read`) | Yes | Returns latest LabourLens Market Indices snapshots and 7-day deltas |
| `GET /api/data/v1/countries` | Bearer (`data:read`) | Yes | Returns active country summaries with tracked signal counts |
| `GET /api/data/v1/usage` | Bearer (`data:read`) | No | Returns current plan limits, UTC monthly usage, and per-endpoint stats |

---

## Endpoint Reference

### `GET /api/data/v1/plans` *(Public)*

Lists available Data API plans and their allowed endpoints. Cached with `Cache-Control: public, max-age=300`.

**Sample response (`200 OK`):**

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

### `GET /api/data/v1/signals` *(Authenticated, Quota-Metered)*

Returns recent curated labour-market publications ordered by `timeline_at` descending.

**Query parameters:**

| Parameter | Type | Default | Description |
|---|---|---|---|
| `limit` | integer (`1`–`100`) | `25` | Maximum number of signals to return |
| `category` | string (optional) | — | Filter by category slug (for example, `hiring`) |

**Sample response (`200 OK`):**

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

### `GET /api/data/v1/indices` *(Authenticated, Quota-Metered)*

Returns the latest snapshot for each LabourLens Market Index, including its 7-day change (`delta_7d`).

**Sample response (`200 OK`):**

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

### `GET /api/data/v1/countries` *(Authenticated, Quota-Metered)*

Returns active country profiles ordered by tracked signal count descending, then country code ascending.

**Sample response (`200 OK`):**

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

### `GET /api/data/v1/usage` *(Authenticated, Free — Does Not Consume Quota)*

Returns your token's bound plan, rate limit, monthly UTC quota consumption, and per-endpoint request and error counts. Calling this endpoint does **not** increment `usedMonth`.

**Sample response (`200 OK`):**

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

## Code Examples

::: code-group

```bash [curl]
export LABOURLENS_TOKEN="<your_token>"

# Public plans (no token required)
curl "https://career.artanovskaya.com/api/data/v1/plans"

# Recent hiring signals
curl -i \
  -H "Authorization: Bearer $LABOURLENS_TOKEN" \
  "https://career.artanovskaya.com/api/data/v1/signals?limit=10&category=hiring"

# Latest indices
curl \
  -H "Authorization: Bearer $LABOURLENS_TOKEN" \
  "https://career.artanovskaya.com/api/data/v1/indices"

# Check monthly quota usage (free)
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
    throw new Error(`Rate limit or quota exceeded. Retry in ${retryAfter}s.`);
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(`HTTP ${res.status}: ${err.detail ?? res.statusText}`);
  }

  console.log("Remaining (60s):", res.headers.get("x-ratelimit-remaining"));
  console.log("Remaining (month):", res.headers.get("x-ratelimit-monthly-remaining"));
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
        print(f"Rate limit or quota exceeded; waiting {retry_after}s")
        time.sleep(min(retry_after, 60))
        res = requests.get(f"{BASE_URL}/api/data/v1/signals", params=params, headers=headers, timeout=15)

    res.raise_for_status()
    return res.json()

payload = get_signals(limit=10, category="hiring")
print(f"Loaded {payload['count']} signals")
```

:::

---

## Rate Limits, Quotas & Headers

Every authenticated response includes sliding-window rate-limit headers. Quota-metered endpoints also include monthly UTC quota headers:

| Header | Description | Included on `/usage` |
|---|---|---|
| `X-RateLimit-Limit` | Allowed requests per 60-second sliding window | Yes |
| `X-RateLimit-Remaining` | Remaining requests in the current 60-second window | Yes |
| `X-RateLimit-Reset` | Seconds until the current window resets | Yes |
| `X-RateLimit-Monthly-Limit` | Monthly UTC quota for the bound plan | No |
| `X-RateLimit-Monthly-Remaining` | Remaining requests in the current UTC month | No |
| `Retry-After` | Seconds to wait before retrying (sent on `HTTP 429`) | On `429` |

---

## Error Reference

| HTTP Status | `error` Code | Cause |
|---|---|---|
| `401` | `unauthorized` | Missing, malformed, expired, or revoked Bearer token |
| `403` | `forbidden` | Token lacks the `data:read` scope, is not bound to an active Data API plan, or the plan does not allow the requested endpoint |
| `429` | `rate_limit_exceeded` | Per-minute RPM limit exceeded (includes `retryAfterSeconds` and `Retry-After` header) |
| `429` | `quota_exceeded` | Monthly UTC quota exceeded (includes `used`, `limit`, `retryAfterSeconds`, and `Retry-After` header) |

---

## Troubleshooting

### `401 unauthorized`
- Confirm the header is formatted exactly as `Authorization: Bearer <token>` with no extra quotes or trailing whitespace.
- Verify the environment variable (for example, `LABOURLENS_TOKEN`) is loaded in the process making the request.
- If the token expired or was revoked, request a replacement token.

### `403 forbidden`
- Check the `detail` field in the JSON response body:
  - `"Token lacks required 'data:read' scope."` — The token was issued without `data:read`. Request a token that includes the `data:read` scope.
  - `"Token is not bound to an active Data API plan."` — The token exists, but its Data API plan binding is missing or paused.
  - `"Plan '<slug>' does not allow <endpoint>."` — The bound plan restricts access to specific endpoints; check `allowed_endpoints` in `GET /api/data/v1/plans`.

### `429 rate_limit_exceeded` or `quota_exceeded`
- Always read the `Retry-After` response header (in seconds) before retrying.
- For **`rate_limit_exceeded`**, wait at least `Retry-After` seconds (up to 60s), reduce request concurrency, and cache responses on your side.
- For **`quota_exceeded`**, check `GET /api/data/v1/usage` to inspect `usedMonth`, `monthlyQuota`, and `byEndpoint`. Your quota resets automatically at `00:00 UTC` on the first day of the next month (`monthStartUtc`).

---

## Planned Open-Protocol Alignment (`OLMSP-3`)

The authenticated `/api/data/v1/*` contract serves as LabourLens's reference surface for the upcoming [`OLMSP`](/guide/olmsp-standard) (*Open Labour Market Signals Protocol*) v0.1 specification (`OLMSP-3`). Future additive schemas will standardize three interoperable payloads without breaking existing endpoints:

- **`Job Entity`:** Normalized vacancy record (`direct employer` vs. `intermediary`, `posted_at` / `closed_at`, deduplication key, standardized occupation & geography).
- **`Skills Crosswalk`:** Bidirectional mappings anchored to `O*NET-SOC 2019 ↔ ESCO` (with room for `Open Skills Network` / `CTDL`).
- **`Verification Signals`:** Auditable provenance, primary-source `[C#]` links, and ghost-job / staleness risk indicators.
