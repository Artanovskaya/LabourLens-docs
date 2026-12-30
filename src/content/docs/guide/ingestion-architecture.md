---
title: Core Engine & Universal Data Connectors
description: "How LabourLens core ingestion works: 12 live methods, 8 universal
  connector families, 78-method roadmap, 3 data classes, and the protected
  Source Registry URL check."
---

> **WHY THIS PAGE MATTERS (FOR HUMANS & AI AGENTS):** Community members and autonomous AI agents cannot nominate the right sources or design valid proposals if they think LabourLens only reads RSS feeds. LabourLens already has a **multi-format universal ingestion core** — and its architecture is designed around **8 universal connector families** (not dozens of fragile one-off scrapers) backed by a **protected Source Registry**.

---

## 1. Core Architectural Principle: 4-Layer Universal Ingestion

Instead of writing a separate collector for every website or agency, LabourLens separates **source metadata**, **reusable connector families**, **common normalization**, and **intelligence models**:

```text
┌───────────────────────────────────────────────────────────────────────────┐
│  1. PROTECTED SOURCE REGISTRY (Non-Downloadable, Metadata-Driven)         │
│     Connector family · Format/schema · Geography & language · Sector      │
│     Schedule & health · Access/license · Primary vs. intermediary · Tier  │
└───────────────────────────────────┬───────────────────────────────────────┘
                                    ▼
┌───────────────────────────────────────────────────────────────────────────┐
│  2. EIGHT UNIVERSAL CONNECTOR FAMILIES                                    │
│     [1] Feed        [2] Web         [3] API         [4] Statistics (SDMX) │
│     [5] Document    [6] Social      [7] Job / ATS   [8] File & Partner    │
└───────────────────────────────────┬───────────────────────────────────────┘
                                    ▼
┌───────────────────────────────────────────────────────────────────────────┐
│  3. COMMON INGESTION & NORMALIZATION PIPELINE                             │
│     Conditional HTTP caching · Custom headers & locale · Pagination       │
│     Main-content extraction · Deduplication · Provenance & quality gates  │
│     STRICT SEPARATION: Publications ≠ Statistical Measurements ≠ Jobs     │
└───────────────────────────────────┬───────────────────────────────────────┘
                                    ▼
┌───────────────────────────────────────────────────────────────────────────┐
│  4. LABOURLENS KNOWLEDGE & INTELLIGENCE                                   │
│     Professions (O*NET-SOC) · Skills · Companies · Wages · Industries     │
│     Countries · Market Indices · Grounded Weekly Reports ([C#]) · MCP     │
└───────────────────────────────────────────────────────────────────────────┘
```

### Three Distinct Data Classes (Why News Alone Is Never Enough)

LabourLens delivers true career and industry navigation — not a passive news reader — by combining **three separate data classes** that are **never mixed into the same schema**:

| Data Class | Examples | Role in LabourLens |
| :--- | :--- | :--- |
| **1. Factual Measurements** | Official statistics (`SDMX`, `BLS`, `Eurostat`, `Census`), employment/unemployment time series, vacancy rates, wage benchmarks, official `CSV`/`XLSX` datasets | Calibrated ground-truth macroeconomic & occupation baselines |
| **2. Market Signals** | Job postings (`Job APIs`, `ATS`, public career pages), hiring/layoff announcements, public `WARN` / layoff notices, RTO mandates, corporate filings | Fast directional indicators of where demand is contracting or expanding |
| **3. Context & Analysis** | Institutional reports (`PDF`/`DOCX`), labour legislation, academic research, industry publications, and carefully verified early social/community signals | Explains *why* shifts happen and links every claim to `[C#]` primary evidence |

:::caution[Strict Entity Separation Rule]
A news article mentioning "unemployment" (**Publication**) and an official national unemployment time series (**Measurement**) — or an individual employer opening (**Job Entity** with employer, occupation, skills, geography, compensation, and active status) — belong to **separate data models**. Sharing a keyword never merges them into one table.
:::

---

## 2. What the Core Engine Supports Today (12 Confirmed Methods)

The live LabourLens ingestion engine already implements **12 multi-format data acquisition capabilities** across syndication feeds, web pages, structured APIs, social providers, and external pipelines:

| # | Method | What It Extracts | Core Status |
| :---: | :--- | :--- | :---: |
| 1 | **RSS 2.0** | New publications, titles, publish dates, canonical links, summaries, media | **Live** |
| 2 | **Atom** | Publications and updates via Atom XML feeds | **Live** |
| 3 | **RDF / RSS 1.0** | Publications from institutional RDF feeds | **Live** |
| 4 | **HTML Listing / Scraping** | Links, titles, and dates from structured web listing pages | **Live** |
| 5 | **HTML with CSS Selectors** | Targeted extraction from specific DOM elements on web pages | **Live** |
| 6 | **JSON API** | Structured lists, events, cards, and metrics over HTTP JSON endpoints | **Live** |
| 7 | **JSON Embedded in HTML** | Extracting structured JSON payloads embedded inside page `<script>` blocks | **Live** |
| 8 | **X Search** | Topic, company, and event posts via configured search provider | **Live** |
| 9 | **X Account Monitoring** | Posts from vetted institutional, company, or research accounts | **Live** |
| 10 | **Markdown / Jina Reader** | Clean page-to-Markdown conversion for structured web reading | **Live** |
| 11 | **External Ingestion API** | Accepting pre-normalized records from approved external integrations | **Live** |
| 12 | **Media / Enclosures** | Image, audio, and video metadata links attached to supported items | **Live** |

### Built-In Technical Resilience (Already in Core)
- **Conditional HTTP fetching** (HTTP validators to avoid re-downloading unchanged pages);
- **Configurable HTTP headers and request language**;
- **Publish-date extraction** across heterogeneous layouts;
- **Pagination handling and configurable JSON-path extraction**;
- **Main-content body extraction** and **separation of listing metadata vs. full-text fetching**;
- **Automated retries and per-source health monitoring**.

:::note[Honest Engineering Caveat]
"Live" means the connector mechanism exists in the platform core. It does **not** guarantee that every third-party host permits automated access, stays free of paywalls, or remains online indefinitely — every candidate source still passes our [100-Point Source Intake Rubric](/guide/source-rubric) and publisher copyright standards.
:::

---

## 3. Target 78-Method Capability Catalog (Groups A–I)

This catalog maps the complete target surface across **9 domains** so community members and AI agents know what to nominate today and what adapters belong in upcoming roadmap waves (`CON-1`..`CON-4`).

### A. Web & Publication Sources (`#1–12`)
| # | Method | What It Captures | Priority | Core Status |
| :---: | :--- | :--- | :---: | :---: |
| 1 | RSS | News, press releases, institutional updates | **P0** | Live |
| 2 | Atom | Structured syndication updates | **P0** | Live |
| 3 | RDF | Institutional RDF/RSS 1.0 feeds | P1 | Live |
| 4 | Sitemap XML | Site page catalog & new-URL discovery | P1 | Wave 1 (`CON-1`) |
| 5 | HTML Scraping | Structured web directory & newsroom elements | **P0** | Live |
| 6 | CSS / XPath Extraction | Titles, dates, links, tables, and key figures | **P0** | Live (CSS) / Wave 1 |
| 7 | Structured Data / Schema.org | JSON-LD, Microdata, Open Graph metadata | P1 | Wave 1 (`CON-1`) |
| 8 | Markdown Reader | Clean web-to-Markdown text extraction | **P0** | Live |
| 9 | Full-Page Extraction | Full article/document text where permitted | **P0** | Live |
| 10 | Changelog / Release Pages | Regulatory, policy, and platform change logs | P1 | Wave 1 (`CON-1`) |
| 11 | HTML Tables | Statistical and workforce tables on web pages | **P0** | Wave 1 (`CON-1`) |
| 12 | PDF Discovery | Discovering newly published PDF reports via sites/sitemaps | **P0** | Wave 1 (`CON-1`) |

### B. APIs & Structured Data (`#13–22`)
| # | Method | What It Captures | Priority | Core Status |
| :---: | :--- | :--- | :---: | :---: |
| 13 | REST API | Structured records, time series, and entities | **P0** | Live (JSON) / Wave 1 |
| 14 | GraphQL API | Field-selected queries on modern data APIs | P1 | Wave 2 (`CON-2`) |
| 15 | JSON API | Lists, cards, events, and indicators | **P0** | Live |
| 16 | XML API | Institutional XML documents and registries | P1 | Wave 1 (`CON-1`) |
| 17 | OData | Filterable institutional tabular APIs | P1 | Wave 2 (`CON-2`) |
| 18 | SOAP API | Legacy government & corporate web services | P2 | Wave 4 (`CON-4`) |
| 19 | OpenAPI-Based Connectors | Schema-driven automated API adapters | P1 | Wave 2 (`CON-2`) |
| 20 | Webhooks | Real-time push events from approved sources | **P0** | Wave 1 (`CON-1`) |
| 21 | Server-Sent Events (SSE) | Streaming event feeds | P2 | Wave 4 (`CON-4`) |
| 22 | WebSocket | Real-time streaming market feeds | P2 | Wave 4 (`CON-4`) |

### C. Government & Official Statistics (`#23–31`)
| # | Method | What It Captures | Priority | Core Status |
| :---: | :--- | :--- | :---: | :---: |
| 23 | **SDMX (Universal Priority)** | Standardized international & national statistical time series | **P0** | Wave 2 (`CON-2`) |
| 24 | Official Statistics API | Employment, unemployment, wages, vacancies | **P0** | Partial (BLS/Eurostat) → Wave 2 |
| 25 | Census API | Demographics, labour force, population baselines | **P0** | Wave 2 (`CON-2`) |
| 26 | Labour Force Survey Feeds/API | Official workforce participation & employment | **P0** | Wave 2 (`CON-2`) |
| 27 | Government Open Data API | National open-data portal datasets | **P0** | Wave 2 (`CON-2`) |
| 28 | Open Data CSV | Official tabular exports | **P0** | Wave 1 (`CON-1`) |
| 29 | Open Data XLSX | Official statistical workbooks | **P0** | Wave 1 (`CON-1`) |
| 30 | Bulk Data Downloads | Periodic full-dataset statistical releases | **P0** | Wave 2 (`CON-2`) |
| 31 | WFS / WMS / GeoJSON | Regional & geospatial workforce indicators | P2 | Wave 4 (`CON-4`) |

### D. Documents & Research Materials (`#32–40`)
| # | Method | What It Captures | Priority | Core Status |
| :---: | :--- | :--- | :---: | :---: |
| 32 | PDF Extraction | Report text, tables, and metadata | **P0** | Wave 1 (`CON-1`) |
| 33 | DOCX Extraction | Policy briefs and research papers | P1 | Wave 1 (`CON-1`) |
| 34 | XLSX Extraction | Statistical models and tables | **P0** | Wave 1 (`CON-1`) |
| 35 | CSV Import | Structured tabular datasets | **P0** | Wave 1 (`CON-1`) |
| 36 | HTML Report Extraction | Long-form interactive online research reports | **P0** | Live / Wave 1 |
| 37 | Presentation Extraction (PPTX) | Slide-deck research & briefings | P2 | Wave 3 (`CON-3`) |
| 38 | OCR for Scanned Documents | Text from scanned PDFs (isolated, on-demand only) | P2 | Wave 3 (`CON-3`) |
| 39 | Academic Repositories APIs | Research papers & preprints (e.g., labour economics) | P1 | Wave 3 (`CON-3`) |
| 40 | Bibliographic APIs | Authors, citations, and research graphs | P1 | Wave 3 (`CON-3`) |

### E. Social Platforms & Professional Communities (`#41–48`)
*Important methodological rule: social signals serve as **early qualitative signals and context** — they are NEVER treated as representative labour-market statistics without institutional corroboration.*

| # | Method | What It Captures | Priority | Core Status |
| :---: | :--- | :--- | :---: | :---: |
| 41 | X Search API / Provider | Topic, company, and layoff/hiring discussions | P1 | Live |
| 42 | X Account Monitoring | Vetted institutional and company accounts | P1 | Live |
| 43 | Reddit API | Profession, skill, and compensation community trends | P1 | Wave 3 (`CON-3`) |
| 44 | YouTube Data API | Video channels, titles, and metadata | P2 | Wave 3 (`CON-3`) |
| 45 | YouTube Captions / Transcripts | Text transcripts of verified talks & briefings | P2 | Wave 3 (`CON-3`) |
| 46 | Public Telegram Channels | Public channel updates via permitted interfaces | P2 | Wave 3 (`CON-3`) |
| 47 | Public Forum APIs | Professional community discussions (including Discourse) | P2 | Wave 3 (`CON-3`) |
| 48 | Community Feeds | Public RSS/Atom feeds from practitioner communities | P1 | Live |

### F. Jobs & Labour-Demand Data (`#49–56`)
*Jobs are modeled as a **first-class entity** (employer, standardized occupation, skills, geography, employment type, salary range, posted date, active status) — never lumped into news articles.*

| # | Method | What It Captures | Priority | Core Status |
| :---: | :--- | :--- | :---: | :---: |
| 49 | Job Board API | Structured vacancy cards and demand counts | **P0** | Wave 2 (`CON-2`) |
| 50 | ATS API | Direct employer openings from Applicant Tracking Systems | P1 | Wave 2 (`CON-2`) |
| 51 | Job Listing Scraping | Public job directory pages (where permitted) | P1 | Wave 2 (`CON-2`) |
| 52 | Job Search API | Cross-role, skill, and regional demand queries | **P0** | Wave 2 (`CON-2`) |
| 53 | Company Careers Pages | Direct corporate hiring pages | P1 | Wave 2 (`CON-2`) |
| 54 | Labour Demand Datasets | Official and institutional vacancy demand series | **P0** | Wave 2 (`CON-2`) |
| 55 | Job Posting Bulk Feeds | High-volume structured vacancy feeds | P1 | Wave 2 (`CON-2`) |
| 56 | Public Employment Service APIs | National public job-center vacancy APIs | **P0** | Wave 2 (`CON-2`) |

*Representative global peers & interoperable open standards (non-exhaustive, no single-platform lock-in):*
- **Global boards & regional hubs:** `Indeed`, `LinkedIn`, `Glassdoor`, `StepStone` (EU), `Seek` (APAC), `Naukri` (India), `Bayt` (MENA), and national Public Employment Services (PES).
- **Direct employer ATS platforms:** `Workday`, `Greenhouse`, `Lever`, `Ashby`, and public corporate careers portals.
- **Open standards alignment:** Designed to interoperate with [`OLMSP`](/guide/olmsp-standard) (*Open Labour Market Signals Protocol*), `Schema.org JobPosting`, `JEDx`, `HR Open Standards TCP`, `OTP/OJP` (*Open Talent / Job Protocol*), and `O*NET-SOC 2019 ↔ ESCO` skills crosswalks.

*Terms-of-service & copyright compliance:* Automated collection applies **strictly** to official APIs, licensed/partner feeds, public open-data portals, or public pages whose Terms of Service and `robots.txt` permit indexing. LabourLens does **not** bypass paywalls, login walls, or platform scraping prohibitions.

### G. Companies & Workforce Events (`#57–64`)
| # | Method | What It Captures | Priority | Core Status |
| :---: | :--- | :--- | :---: | :---: |
| 57 | Company Registry API | Official legal entity and corporate metadata | P1 | Wave 2 (`CON-2`) |
| 58 | Company Filings API | Mandatory public disclosures and annual reports | P1 | Wave 2 (`CON-2`) |
| 59 | Investor Relations Feeds | Earnings, headcount, and restructuring announcements | P1 | Live (RSS/Web) / Wave 2 |
| 60 | Regulatory Filings | Statutory workforce and governance filings | P1 | Wave 2 (`CON-2`) |
| 61 | Corporate Press Releases | Official hiring, layoffs, expansions, and RTO updates | **P0** | Live / Wave 1 |
| 62 | Public Layoff Notices (e.g., WARN) | Mandatory government advance-layoff registers | **P0** | Wave 2 (`CON-2` / `Q-2`) |
| 63 | Bankruptcy / Insolvency Registers | Corporate distress and workforce risk alerts | P2 | Wave 3 (`CON-3`) |
| 64 | Company Change Monitoring | Structural changes on public careers & policy pages | P1 | Wave 2 (`CON-2`) |

### H. Audio, Video & Live Events (`#65–69`)
| # | Method | What It Captures | Priority | Core Status |
| :---: | :--- | :--- | :---: | :---: |
| 65 | Podcast RSS | Episode metadata and audio enclosures | P1 | Live (RSS/Media) / Wave 3 |
| 66 | Audio Transcription | Transcripts of vetted workforce/economic podcasts | P2 | Wave 3 (`CON-3`) |
| 67 | Video Metadata APIs | Titles, descriptions, and publication timestamps | P2 | Wave 3 (`CON-3`) |
| 68 | Webinar Feeds | Event announcements and research sessions | P2 | Wave 3 (`CON-3`) |
| 69 | Public Event Streams | Public conferences and labour-policy broadcasts | P2 | Wave 3 (`CON-3`) |

### I. Direct Data Pipelines & Partner Feeds (`#70–78`)
| # | Method | What It Captures | Priority | Core Status |
| :---: | :--- | :--- | :---: | :---: |
| 70 | External Ingestion API | Approved external data pipelines | **P0** | Live |
| 71 | Webhook Ingestion | Push-based event delivery from partner systems | **P0** | Wave 1 (`CON-1`) |
| 72 | CSV Upload | Vetted tabular datasets submitted by curators/partners | **P0** | Wave 1 (`CON-1`) |
| 73 | Excel (XLSX) Upload | Statistical workbooks & structured tables | **P0** | Wave 1 (`CON-1`) |
| 74 | SFTP | Scheduled institutional batch deliveries | P1 | Wave 4 (`CON-4`) |
| 75 | Object Storage Import (S3) | Bulk files from S3-compatible buckets | P1 | Wave 4 (`CON-4`) |
| 76 | Database Connectors | Read-only PostgreSQL / MySQL institutional mirrors | P2 | Wave 4 (`CON-4`) |
| 77 | Partner Data Feeds | Recurring institutional partner streams | P1 | Wave 4 (`CON-4`) |
| 78 | Manual Research Submission | Structured curator/community submission of studies & URLs | **P0** | Live (`/feedback` + Discourse) → `SRC-1` |

---

## 4. Protected Source Registry & Instant URL Check (`SRC-1`)

### Why the Raw Source Database Is Protected (No Bulk Download)
LabourLens is transparent about **methodology**, **connector capabilities**, and **every primary `[C#]` citation** behind every published report and dossier. At the same time, the full internal **Source Registry configuration** (feed lists, schedules, selector configs, and quality scores) is **kept hidden without bulk export or download** to protect the community's curated intelligence asset from copycat scraping and abuse.

### How Community Members & AI Agents Check or Propose a Source (`SRC-1`)
To let anyone verify coverage instantly **without exposing the private database**, LabourLens specifies a dedicated **Public Source Check & Intake Queue** (`SRC-1` in the [Product Roadmap](/guide/roadmap)):

```text
User or AI Agent pastes any candidate URL (RSS, HTML, JSON, SDMX, CSV/XLSX, PDF, X, Careers page)
        │
        ▼
1. Canonicalize & Validate URL (strip tracking params, block private/internal IPs, rate-limit)
        │
        ▼
2. Lookup Normalized Hash Against Hidden Source Registry (Zero Bulk Exposure)
        │
        ├──► MATCH: Active in Registry
        │      Instant Answer: "Already tracked in LabourLens."
        │
        ├──► MATCH: Already Queued / Under Review
        │      Instant Answer: "Already in the evaluation queue."
        │
        └──► NOT IN REGISTRY
               Instant Answer: "Not yet in our registry — submitted to the
               importance & 100-point rubric evaluation queue."
               (Enqueues URL for automated connector detection + Curator/Community review)
```

### Mandatory Source Registry Metadata Schema
Every accepted source in the registry carries standardized metadata — never just a bare URL:
- `connector_family` (1 of 8 universal families) & `data_class` (`measurement` | `market_signal` | `context_publication`)
- `format_schema`, `country_region`, `language`, `industry_sector`, `topic_categories`
- `refresh_schedule`, `last_successful_fetch`, `retry_and_retention_rules`
- `access_terms_and_license`, `usage_restrictions`
- `origin_type` (`primary` vs. `intermediary`), `trust_tier` (`T1` / `T1_5` / `T2`), `quality_and_completeness_score`

---

## 5. Phased Expansion Order (`CON-1` → `CON-4`)

To avoid architectural chaos, core engineering agents MUST build universal connectors in four strict waves (tracked in [Product Roadmap](/guide/roadmap)):

1. **Wave 1 (`CON-1`) — Universal Core Capture:** Consolidate live `RSS/Atom/HTML/Markdown/JSON` + ship `CSV/XLSX`, `PDF/DOCX extraction`, `Sitemap XML`, `Webhooks`, and `External Ingestion API` on top of the metadata-driven Source Registry.
2. **Wave 2 (`CON-2`) — Statistical & Job Infrastructure:** Ship universal **`SDMX`**, `Census / Official Statistics APIs`, the first-class **Job Entity** model (`Job APIs`, `ATS`, `Public Employment Services`), `Company Registries`, and `Regulatory / WARN Filings`.
3. **Wave 3 (`CON-3`) — Research & Early Social Signals:** Add `Academic / Bibliographic APIs`, `Reddit`, `YouTube metadata/captions`, `Podcast RSS`, and community forum APIs (strictly separated as qualitative context).
4. **Wave 4 (`CON-4`) — Enterprise & Bulk Pipelines:** Add `SFTP`, `S3 / Object Storage`, `Database Connectors`, partner feeds, and streaming protocols (`SSE` / `WebSocket`).

---

## Related Guides

- [Source Intake Rubric](/guide/source-rubric) — 100-point quality gate & Source Challenges
- [How Our Data & Sources Work](/guide/how-data-works) — live evidence classes, cadence, and limitations
- [Product Roadmap](/guide/roadmap) — Track IDs `SRC-1` and `CON-1`..`CON-4` with engineering DoD
- [AI Agent Protocol & Discourse Blueprint](/guide/agent-protocol) — machine-executable templates & `/agent-manifest.json`
