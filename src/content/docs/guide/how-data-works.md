---
title: How Our Data & Sources Work
description: See how LabourLens separates media signal indices, official
  BLS/Eurostat statistics, and grounded AI synthesis, plus refresh cadences and
  honest limitations.
---

Trust starts with transparency. This guide explains what **LabourLens** tracks today, how we separate media signals from official statistics and AI-assisted synthesis, how often data refreshes, and where our current coverage has known limits.

---

## 1. Live Coverage & Multi-Format Core Snapshot

LabourLens monitors **150+ vetted multi-format institutional and media sources** selected under our public [Source Intake Rubric](/guide/source-rubric) (100-point scoring scale). The core engine is **not limited to RSS** — it already supports **12 live acquisition methods** (`RSS/Atom/RDF`, `HTML listings & CSS selectors`, `JSON API`, `embedded JSON`, `Markdown reader`, `X search/accounts`, `external ingestion`, `media enclosures`) and expands via **8 universal connector families** documented in [Core Engine & Universal Data Connectors](/guide/ingestion-architecture).

| Coverage Dimension | Current Scope |
| :--- | :--- |
| **Vetted Sources** | **150+ active sources** (`T1`, `T1_5`, `T2`) stored in a **protected, non-downloadable Source Registry** |
| **Live Ingestion Methods** | **12 implemented methods** across Feed, Web, API, Social, and External Ingestion connectors |
| **Jurisdictions (14)** | `US`, `GB`, `EU`, `DE`, `FR`, `CA`, `AU`, `JP`, `IN`, `SG`, `EG`, `AE`, `SA`, `GLOBAL` |
| **Industry Sectors** | **8 tracked sectors** connecting employer, policy, and hiring signals |
| **Occupation Profiles** | **24 O\*NET-SOC 2019** role profiles for standardized career and skills tracking |

:::note[Protected Registry & Two-Stage Intake Funnel]
Every candidate source passes duplicate checks, connector/format verification, tier assignment, and ongoing 30-day quality reviews. The raw registry is hidden from bulk download to protect the community asset, while planned **`SRC-1`** adds an instant public URL check & triage queue. Readers can nominate sources anytime via [Community & Contributing](/guide/community).
:::

---

## 2. Strict Separation of Evidence Classes

LabourLens never blends rumors, official statistics, and generated text into a single opaque score. Every metric and paragraph belongs to one of **three clearly separated evidence classes**:

| Evidence Class | Examples on LabourLens | What It Represents | How It Is Built |
| :--- | :--- | :--- | :--- |
| **(a) Observed Media & Event Signals** | Rolling **`0–100` Media Signal Indices** (`/indices`), `/hot` Workforce Trend Cloud, employer **Net Momentum** (`/companies`) | Direction and intensity of public labour-market coverage—always shown with `sample_size` and lookback window | Deterministic aggregation over non-suppressed, publicly visible publications |
| **(b) Official Macro Statistics** | **BLS JOLTS** (U.S. job openings & turnover), **Eurostat Vacancy Rate** (`EU27`, `jvs_q_nace2`) | Authoritative, seasonally adjusted survey benchmarks published by government statistical agencies | Fetched from official endpoints and cached cleanly beside media indices |
| **(c) AI-Assisted Synthesis** | **Research Reports** (`/reports/:slug`) and structured briefings | Readable narratives connecting up to 25 verified public publications and index readings | **`llm_grounded`** mode *only* when every `[C#]` citation passes strict validation; otherwise automatic **`deterministic`** fallback (`llm_fallback`) |

:::tip[Why We Separate These Three Layers]
Think of **Media Signal Indices** as a fast *radar* showing what is intensifying right now, **Official Macro Statistics** as calibrated *climate records*, and **AI-Assisted Synthesis** as a *briefing memo* where every claim must carry a clickable `[C#]` receipt.
:::

---

## 3. Update Cadence & Freshness

Different data layers refresh on different clocks matching their upstream reality:

| Layer | Refresh Cadence | Notes |
| :--- | :--- | :--- |
| **Market Indices (`0–100`)** | **Hourly** | Rolling snapshots recompute every hour as verified public publications arrive; empty windows return `0` safely |
| **Official Macro Anchors** | **6-hour cache** | Keeps **BLS JOLTS** and **Eurostat Vacancy Rate** current without unnecessary upstream load |
| **Editorial Briefings** | **Daily / Weekly / Monthly** | Synthesizes key multi-source developments across geographies, sectors, and roles |
| **Research Reports** | **Weekly (editorial gate)** | Automated runs create private drafts with a `SHA-256` `inputs_hash`; public release requires human editorial approval |
| **Source Quality Pruning** | **Every 30 days** | Tracks `fetched / selected / rejected` utility; feeds with `0%` selected items or chronic off-topic noise are demoted or paused |

---

## 4. Honest Limitations

We believe useful intelligence clearly states what it **cannot** tell you:

- **English-heavy source mix today:** Most vetted feeds currently publish in English. Regional signals—especially outside `US`, `GB`, `EU`, `CA`, and `AU`—are steadily expanding, so non-English local announcements may be under-represented relative to English-language international coverage.
- **Media coverage ≠ total headcount:** A high **Hiring Momentum** or **Layoff Pressure** score reflects the *volume and intensity of tracked coverage*, not exact payroll totals, unemployment rates, or unpublished company HR plans. Always inspect `sample_size` alongside every score.
- **No black-box predictions:** LabourLens does **not** run opaque forecasting models, hidden sentiment weights, or automated legal/investment recommendations. All indices are deterministic, and every report exposes its `generation_mode` and `SHA-256` `inputs_hash`.
- **Not a replacement for primary agencies:** For audited macroeconomic figures, statutory compliance, or compensation benchmarks, always confirm directly with national statistical agencies (e.g., BLS, Eurostat, ONS, StatCan, CAPMAS).

---

## Deep-Dive Guides

- [Core Engine & Universal Data Connectors](/guide/ingestion-architecture) — 12 live methods, 8 connector families, 78-method catalog, 3 data classes, and protected Source Registry (`SRC-1`)
- [Source Intake Rubric](/guide/source-rubric) — 100-point scoring rules and worked acceptance/rejection examples
- [Market Indices Methodology](/guide/indices) — exact definitions of the four rolling `0–100` indicators
- [Research Reports Methodology](/guide/research-reports) — `inputs_hash`, `[C#]` citations, and `deterministic` fallback
- [Glossary & FAQ](/guide/glossary) — plain-language reference for key terms and attribution
