---
title: Source Intake Rubric & Two-Stage Approval
description: Public 100-point Source Intake Rubric and two-stage verification
  workflow governing how institutional and media feeds enter and remain in
  LabourLens.
---

LabourLens uses a **two-stage source intake funnel** so low-quality or noisy feeds never enter live tracking without review. *(This rubric scores **data sources only** — product features and daily ideas are evaluated separately with the **100-point Idea Rubric `v1.0`** in the [Product Roadmap](/guide/roadmap).)*

---

## Stage 1 — Community Candidates & Protected Source Registry

This documentation portal holds the **public candidate scoring rules** and **[Core Engine & Universal Connector Architecture](/guide/ingestion-architecture)**. The active **Source Registry** itself is protected (no bulk download or raw feed export), while planned **`SRC-1`** adds an instant public URL-check input that answers immediately whether a URL is already tracked or queues it for evaluation.

**Not limited to RSS:** LabourLens already supports **12 live acquisition methods** (`RSS 2.0`, `Atom`, `RDF`, `HTML listings`, `CSS selectors`, `JSON API`, `Embedded JSON in HTML`, `X Search/Accounts`, `Markdown Reader`, `External Ingestion`, `Media/Enclosures`) and is expanding across **8 universal connector families** (`SDMX`, `CSV/XLSX`, `PDF/DOCX`, `Sitemap`, `Job/ATS APIs`, `Webhooks`). Candidates come from:
- Community members and Domain Curators on [community.artanovskaya.com](https://community.artanovskaya.com) (*Source Nominations & Audits*)
- Readers submitting quick leads via [`/feedback`](https://career.artanovskaya.com/feedback) (and future instant URL check `SRC-1`)
- Independent researchers and AI agents auditing coverage gaps via `/agent-manifest.json`, `/llms.txt`, and public `/api/mcp`

### Scoring Rubric (100 points total)

| Criterion | Weight | High Score | Low Score |
|---|---:|---|---|
| **Institutional Authority** | 30 | Official statistics / research (BLS, Eurostat, OECD, ILO, NBER) | Unverified blog / aggregator |
| **Labour-Market Relevance** | 25 | Direct hiring, layoffs, wages, skills, labour policy, RTO | General tech/consumer news |
| **Signal-to-Noise Ratio** | 20 | Most items are actionable labour-market events | High volume of off-topic posts |
| **Extractability & Format Fit** | 15 | Clean RSS/Atom, JSON/REST/SDMX API, HTML listing, CSV/XLSX, or open PDF matching a supported connector family | Hard paywall / broken markup / unparseable |
| **Cadence & Coverage Gap** | 10 | Regular updates filling an under-covered country, sector, or profession | Duplicate of existing source |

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

## Worked Scoring Examples

These two examples show how editors score real nominations against the 100-point rubric.

### Example 1: Strong `T1` institutional feed — Accepted

**Candidate:** An official national statistics office RSS feed publishing monthly labour-force, unemployment, wage-growth, and job-vacancy releases (e.g., an under-covered EU or APAC statistical agency).

| Criterion | Score | Rationale |
|---|---:|---|
| **Institutional Authority** | 28 / 30 | Primary government statistical agency with documented methodology and revision calendar. |
| **Labour-Market Relevance** | 25 / 25 | Every release directly covers employment, wages, hours worked, or vacancies. |
| **Signal-to-Noise Ratio** | 19 / 20 | Nearly all feed entries are scheduled labour-market bulletins; minimal unrelated announcements. |
| **Extractability & Format Fit** | 14 / 15 | Clean, valid English RSS XML with stable canonical URLs, timestamps, and structured summaries. |
| **Cadence & Coverage Gap** | 8 / 10 | Predictable monthly/quarterly schedule filling a country gap not yet covered at `T1` depth. |
| **Total** | **94 / 100** | **`T1` — Accepted (`editorial`)** |

### Example 2: Generic tech aggregator — Rejected

**Candidate:** A broad consumer-tech news aggregator republishing startup launches, gadget reviews, product changelogs, and occasional layoff headlines from other sites.

| Criterion | Score | Rationale |
|---|---:|---|
| **Institutional Authority** | 10 / 30 | Secondary re-aggregator; rarely produces original reporting or primary data. |
| **Labour-Market Relevance** | 8 / 25 | Only a small fraction of headlines touch hiring, layoffs, or skills policy. |
| **Signal-to-Noise Ratio** | 5 / 20 | Heavy daily volume of off-topic gadget, gaming, and funding stories drowns out labour signals. |
| **Extractability & Format Fit** | 12 / 15 | Valid English RSS, though summaries are truncated blurbs pointing to third-party links. |
| **Cadence & Coverage Gap** | 2 / 10 | High frequency, but any real labour event it links is already covered directly by existing sources. |
| **Total** | **37 / 100** | **Reject (`< 50`)** — Reason recorded: *low signal-to-noise; secondary aggregator duplicating existing coverage.* |

---

## Stage 2 — Editorial Verification & Activation

Candidates that pass **Community Review** undergo editorial verification before entering live tracking:
1. Normalized URL hash duplicate check against the protected Source Registry (same check powering planned instant lookup **`SRC-1`**).
2. Verification of connector family (`Feed`, `Web`, `API`, `Statistics`, `Document`, `Social`, `Job`, `File/Partner`), data class (**Measurement** vs. **Market Signal** vs. **Publication** — never mixed), and 3–5 recent items or records.
3. Assignment of source `tier` (`T1`, `T1_5`, `T2`, or `long_tail`), `participation_mode`, refresh schedule, and license/access metadata.
4. One-sentence rationale naming the geographic, sectoral, or occupation gap it fills.

See [Core Engine & Universal Data Connectors](/guide/ingestion-architecture) for the full 12-live / 78-target connector map and phased waves (`CON-1`..`CON-4`).

### Additional Quality Gate for Job Boards & ATS Sources (`OLMSP-1` / `OLMSP-3`)
When nominating or auditing a **Job / ATS** feed (e.g., global boards like Indeed, LinkedIn, Glassdoor, StepStone, Seek, Naukri, Bayt, ATS platforms like Workday, Greenhouse, Lever, Ashby, or national PES portals), reviewers apply four extra signal-integrity checks aligned with the open [OLMSP Protocol](/guide/olmsp-standard):
- **Direct employer vs. intermediary aggregator:** Prefer direct corporate ATS/careers feeds (`primary`) over reposting aggregators (`intermediary`) to prevent double-counting.
- **Publish, refresh, and expiry timestamps:** Sources exposing clear `posted_at`, `updated_at`, and `closed_at` / active-status fields score higher than undated listings.
- **Cross-board deduplication readiness:** Stable canonical job URLs or employer+location+role identifiers enable deduplicating identical roles syndicated across multiple boards.
- **Ghost-job & spam risk transparency:** Evergreen reposts with no hire signal, missing employer identity, or undisclosed staffing-agency listings are flagged rather than treated as real net demand.

---

## 30-Day Quality Review & Community Source Challenges

Live source usefulness is reviewed every 30 days (`fetched / selected / rejected`). Sources with **0% selected items** or **persistent off-topic noise** are demoted or paused.

In addition, under the [Community Constitution](/guide/governance), any member may open a **Source Challenge** on [community.artanovskaya.com](https://community.artanovskaya.com) citing concrete examples of off-topic pollution, repeated false-positive company/role matches, or undisclosed PR. Validated challenges trigger immediate tier demotion or pause.

---

## Priority Coverage Bounties (Where Nominations Help Most)

High-scoring (`T1` / `T1_5`) nominations in these areas receive priority review:

| Priority Area | What Is Needed Most |
| :--- | :--- |
| **Official Layoff & Regulatory Filings** | US WARN Act notices, EU Pay Transparency & AI Act workplace guidance, UK Acas / GOV.UK, MOHRE UAE |
| **Under-Represented Global Hubs** | Primary national statistics & specialist workforce feeds for `NL`, `CH`, `IE`, `PL`, `ES`, `SE`, `IL`, `BR`, `MX`, `KR`, `EG`, `SA`, `JP`, `SG`, `FR` |
| **Low-Signal Profession Families** | Specialist feeds covering Sales, Customer Success, L&D, Project Management, Nursing/Healthcare, UX/Product Design, and emerging AI-native roles |
| **Institutional Research Bodies** | Clean feeds from OECD, ILO, WEF, NBER Labor Studies, IZA, SHRM, CIPD, and non-paywalled labour-economics institutes |
