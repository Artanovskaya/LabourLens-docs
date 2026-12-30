---
title: Public Exports & Feeds
description: "Anonymous public LabourLens exports: Markdown downloads, Agent
  Markdown API, JSON v1 REST, RSS feeds, 1200x630 Open Graph PNG cards, and
  llms.txt discovery."
---

LabourLens exposes five official public export formats for readers, RSS aggregators, downstream apps, and AI agents. All endpoints in this guide are **anonymous and read-only** — no API key required.

Base URL for live exports:

```text
https://career.artanovskaya.com
```

---

## 1. Markdown Exports

Use Markdown when feeding articles or briefings directly into LLM context windows, note-taking tools, or static pipelines.

### Single-Article Download

| Endpoint | Description |
|---|---|
| `GET /items/{id}/markdown` | Downloads the article as a `.md` file (`Content-Type: text/markdown; charset=utf-8`, `Content-Disposition: attachment`) |

Each response includes a `Link: <canonical-url>; rel="canonical"` header and `X-Robots-Tag: noindex`. Returns `404` when an article is unavailable for export.

### Agent Markdown API (`/api/v1/agent`)

| Endpoint | Key Query Params | Description |
|---|---|---|
| `GET /api/v1/agent` | `lang` | Machine-readable Markdown guide listing all agent abilities |
| `GET /api/v1/agent/latest` | `window` (`24h` \| `7d`), `mode` (`selected` \| `all`), `category`, `limit`, `lang` | Latest news briefing in Markdown |
| `GET /api/v1/agent/hot` | `limit` (1–10), `lang` | Top trending stories in Markdown |
| `GET /api/v1/agent/daily` | `lang` | Latest daily briefing (`GET /api/v1/agent/daily/{YYYY-MM-DD}` for an archive issue) |
| `GET /api/v1/agent/weekly` | `lang` | Latest weekly briefing (`GET /api/v1/agent/weekly/{YYYY-Www}` for an archive issue) |
| `GET /api/v1/agent/monthly` | `lang` | Latest monthly briefing (`GET /api/v1/agent/monthly/{YYYY-MM}` for an archive issue) |
| `GET /api/v1/agent/search` | `q` (2–200 chars), `window`, `category`, `limit`, `lang` | Full-text search returning Markdown results |
| `GET /api/v1/agent/stories/{publicId}` | `limit` (1–50), `lang` | Multi-source story timeline in Markdown |

```bash
curl -H "Accept-Encoding: gzip, br" \
  "https://career.artanovskaya.com/api/v1/agent/latest?window=24h&mode=selected&limit=10"
```

---

## 2. Public JSON REST API (`v1`)

Structured, long-term public JSON endpoints described by an OpenAPI schema. Use `lang=en` where supported to request English editions.

| Endpoint | Description |
|---|---|
| `GET /openapi-v1.json` | OpenAPI specification for the public `v1` JSON API |
| `GET /api/v1/items` | Paginated items list (`mode`, `category`, `window`, `by`, `q`, `limit`, `cursor`, `lang`) |
| `GET /api/v1/hot-topics` | Current trending stories leaderboard |
| `GET /api/v1/stories/{publicId}` | Detailed story timeline and linked reports |
| `GET /api/v1/dailies/latest` | Latest edited daily briefing in JSON |
| `GET /api/v1/selected/snapshot` | Initial snapshot for incremental syncing of curated items (`fields`, `limit`, `page`) |
| `GET /api/v1/selected/changes` | Incremental change feed using the cursor from `/snapshot` (`cursor`, `limit`) |

:::tip[Incremental Sync]
When mirroring curated items, start with `GET /api/v1/selected/snapshot` to obtain a valid cursor, then poll `GET /api/v1/selected/changes?cursor=...`. Calling `/changes` with a missing or invalid cursor returns `409 snapshot_required`.
:::

---

## 3. RSS Feeds

Standard `application/rss+xml; charset=utf-8` feeds compatible with any RSS reader or automation trigger.

| Feed Path | Contents |
|---|---|
| `/feed.xml` | Top Picks (curated editorial selection) |
| `/feed/full.xml` | Top Picks with full article body |
| `/feed/all.xml` | All public items |
| `/feed/daily.xml` | Daily briefings |
| `/feed/weekly.xml` | Weekly briefings |
| `/feed/monthly.xml` | Monthly briefings |
| `/feed/category/{slug}.xml` | Top Picks filtered to a single category slug |
| `/feed/full/category/{slug}.xml` | Full-body Top Picks filtered to a single category slug |

All feeds include `ETag` headers and cache for 5 minutes (`Cache-Control: public, max-age=300, s-maxage=300, must-revalidate`).

---

## 4. Visual Cards (OG PNG 1200×630)

Dynamic Open Graph PNG cards (1200×630) ready for embedding in newsletters, Slack/Discord alerts, reports, and social previews.

| Endpoint | Description |
|---|---|
| `GET /og/research/{slug}.png` | Share card for a published research report (English variant: `/og/en/research/{slug}.png`) |
| `GET /og/indices.png` | Overview card for LabourLens Market Indices |
| `GET /og/indices/{slug}.png` | Share card for a specific market index |

---

## 5. AI Discovery (`llms.txt`)

Standardized plain-text entry points for LLMs, crawlers, and autonomous agents:

| URL | Contents |
|---|---|
| `https://career.artanovskaya.com/llms.txt` | Live platform API, MCP, and page discovery index |
| `https://labourlens.artanovskaya.com/llms.txt` | Documentation portal map |
| `https://labourlens.artanovskaya.com/llms-full.txt` | Extended documentation summary for LLM context loading |

---

## Efficiency Best Practices

Follow these practices to keep integrations fast, reliable, and polite:

1. **Enable compression:** Always send `Accept-Encoding: gzip, br` to reduce payload size on Markdown, JSON, and RSS responses.
2. **Use conditional requests (`ETag` / `If-None-Match`):** Store the `ETag` header from each response and send it back in `If-None-Match` on the next poll. Unchanged resources return **`304 Not Modified`** with an empty body.
3. **Respect polling cadence:** Match your polling schedule to each endpoint's `Cache-Control` header instead of tight loops:
   - Live JSON / Markdown lists (`/api/v1/items`, `/api/v1/hot-topics`, `/api/v1/agent/latest`): **every 1–5 minutes** (`max-age=60`).
   - RSS feeds & snapshots (`/feed*.xml`, `/api/v1/selected/snapshot`, `/api/v1/agent`): **every 5 minutes or slower** (`max-age=300`).
   - Weekly/monthly archives & OG PNG cards: **every 15–60 minutes** or on demand.

```bash
# Example: conditional polling with ETag and compression
curl -i \
  -H "Accept-Encoding: gzip, br" \
  -H 'If-None-Match: "<previous-etag>"' \
  "https://career.artanovskaya.com/feed.xml"
```

Need quota-metered programmatic access to normalized signals, indices, and country counts? See the [Data API Reference](/developers/data-api).

:::note[Interoperability Roadmap (`OLMSP-3`)]
These public RSS, Markdown, and OpenAPI JSON feeds form the syndication foundation for the planned [`OLMSP`](/guide/olmsp-standard) (*Open Labour Market Signals Protocol*) v0.1 interchange profiles (`OLMSP-3`), designed to sit cleanly alongside `Schema.org JobPosting`, `JEDx`, `HR Open Standards TCP`, and `OTP/OJP` (*Open Talent / Job Protocol*).
:::
