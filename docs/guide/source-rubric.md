# Source Intake Rubric & Two-Stage Approval

LabourLens uses a **two-stage source intake funnel** so low-quality or noisy feeds never enter the live PostgreSQL `sources` database without review.

---

## Stage 1 — Community Candidates (`labourlens.pages.dev`)

This documentation portal holds the **pre-production candidate rules** (not the live `sources` database). Candidates come from:
- Readers via `/feedback`
- Editors and researchers
- Independent AI agents auditing coverage gaps via `/llms.txt` and `/admin/mcp` (`sources.list`)

### Scoring Rubric (100 points total)

| Criterion | Weight | High Score | Low Score |
|---|---:|---|---|
| **Institutional Authority** | 30 | Official statistics / research (BLS, Eurostat, OECD, ILO, NBER) | Unverified blog / aggregator |
| **Labour-Market Relevance** | 25 | Direct hiring, layoffs, wages, skills, labour policy, RTO | General tech/consumer news |
| **Signal-to-Noise Ratio** | 20 | Most items are actionable labour-market events | High volume of off-topic posts |
| **Language & Extractability** | 15 | Native English RSS/Atom with clean titles & summaries | Paywalled / CJK / broken XML |
| **Cadence & Coverage Gap** | 10 | Regular updates filling an under-covered country/sector | Duplicate of existing feed |

### Classification Rules

- **≥ 80 pts → `T1`** (core institutional or primary labour-market source)
- **65–79 pts → `T1_5`** (strong specialist / regional / economic outlet)
- **50–64 pts → `T2`** (secondary industry commentary)
- **< 50 pts → Reject** (record reason so it is not re-nominated)

**`participation_mode`:**
- `editorial` — curated into reports, briefings, and main feed
- `hot_signal` — high-frequency feeds used to detect multi-source trending clusters on `/hot`
- `isolated` — tracked without affecting public feed or hot ranking

---

## Stage 2 — Admin Review & Bulk Import → Live `sources` (PostgreSQL)

Candidates that pass **Community Approval** enter `/admin/sources` either via:
- **Bulk Import (`POST /api/admin/sources/import` or `/admin/sources` UI):** supports **CSV, TSV, semicolon-delimited, OPML, and JSON** with UTF-8 BOM stripping, automatic delimiter detection, `dry-run` preview, invalid-row diagnostics, `long_tail` tiering, and country/industry tagging.
- **Admin MCP (`sources.create`):** creates a draft (`enabled: false`) or L2-gated active source with:
  1. Clickable normalized `feedUrl` (checked for duplicates against existing `sources`).
  2. 3–5 sample recent headlines from the live feed.
  3. Rubric score, assigned `tier`, and `participation_mode`.
  4. One-sentence rationale naming the gap it fills.

A human administrator reviews the evidence and activates the source in `/admin/sources` (or approves the L2 `apr_<id>` request).

---

## 30-Day Pruning Rule

Review live source usefulness every 30 days in `/admin/sources` (`fetched / selected / rejected`). Any source with **0% selected items** or **persistent off-topic noise** is flagged for demotion or disabling (`enabled: false`).
