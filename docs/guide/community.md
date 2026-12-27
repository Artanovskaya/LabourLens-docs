# Community & Contributing

**LabourLens** is a 100% free public labour-market intelligence platform. Community members, researchers, and AI builders can read, cite, export, and help improve source coverage without paywalls or mandatory registration.

---

## 1. Nominating Sources

Help expand coverage across countries, industries, and occupations:
1. Check our [Source Intake Rubric](/guide/source-rubric) (100-point scale covering authority, labour-market relevance, signal-to-noise ratio, extractability, and coverage gap).
2. Submit candidate RSS/Atom feeds or official statistical portals via `/feedback` with the feed URL and one sentence explaining which geographic or sectoral gap it fills.

---

## 2. Citing LabourLens & Using Exports

- **Canonical URLs & Citations:** Link directly to `/reports/:slug`, `/indices/:slug`, `/countries/:code`, `/industries/:slug`, `/professions/:slug`, or `/items/:id`.
- **Official Public Exports:**
  - **Markdown:** `GET /items/:id/markdown` and `/agent/*.md`
  - **JSON:** `GET /api/v1/*` and authenticated `/api/data/v1/*` (see [Data API Reference](/developers/data-api))
  - **RSS & Visuals:** `GET /rss` and `1200×630` Open Graph cards (`/og/reports/*`, `/og/indices/*`)
- **Independence:** Promotional placements follow our [Advertising & Promo Policy](/guide/advertising-policy) and never influence editorial scores, indices, or research citations.

---

## 3. Public Read-Only MCP (`POST /api/mcp`)

AI assistants and research tools can connect to the public read-only MCP endpoint (`https://career.artanovskaya.com/api/mcp`) to query latest stories, search signals, and read daily/weekly/monthly briefings.
