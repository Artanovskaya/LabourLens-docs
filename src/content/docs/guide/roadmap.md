---
title: Product Roadmap
description: "LabourLens Product Roadmap: 7-stage Idea-to-Shipped lifecycle
  (L0-L6), versioned 100-pt Idea Scoring Model, Core Reuse Fast-Track, 2D slice
  delivery, Q-1..Q-4, NAV-1..NAV-4, and MY-1..MY-4."
---

`Synced App Commit: 9471f54` · Governance: [Constitution & Governance](/guide/governance) · Vote & Propose: [ARTANOVSKAYA Community](https://community.artanovskaya.com)

**LabourLens** ([career.artanovskaya.com](https://career.artanovskaya.com/)) is a community-governed public labour-market intelligence project steered by the **ARTANOVSKAYA Community** on a **Docs-First** model: specifications and priorities are documented here first, validated by the community, and then executed in the core platform without drift.

:::note[Agent & Engineering Execution Contract (Anti-Drift Directive)]
1. **Product North Star:** LabourLens is **Reference Implementation #1** of **`OLMSP`** (*Open Labour Market Signals Protocol*) — a neutral open two-sided standard for **people/candidates, HR/employers/ATS teams, and autonomous AI agents**. Every new module or open-spec RFC must distinguish **contracting**, **transforming**, and **expanding** roles, skills, industries, and employers across the global market.
2. **Preserve Track Continuity (Pre-Launch Clean Replacement):** Legacy single-platform `LI-*` IDs are replaced cleanly by **`STD-1..STD-4`** and dedicated open-protocol tracks **`OLMSP-1..OLMSP-4`**. Execute tracks in strict priority order: **Echelon A (Data Trust `Q-1..Q-4`) → Echelon B (AI-Era Navigator & `OLMSP` Core `NAV-1..NAV-4`, `OLMSP-1`, `OLMSP-2`) → Echelon C (`OLMSP` Ecosystem, Employer Trust & Personal Workspace `STD-1..STD-4`, `OLMSP-3`, `OLMSP-4`, `SRC-1`, `MY-1..MY-4`) → Echelon D (Global Coverage, Connectors & Extensions `CON-1..CON-4`, `D-*`) → Echelon E (Vision)**.
3. **Honest Evidence Gate:** Never ship opaque black-box predictions or unverifiable "job expiration countdowns." Every indicator must expose deterministic rules or verified `[C#]` primary sources, `sample_size`, and explicit limitations.
4. **Two-Dimensional Phased Delivery (Vertical Echelons × Horizontal Slices):** Agents MUST NOT build an entire mega-feature end-to-end in a single release. **Vertical axis** sets *what* comes first (`Echelon A → B → C → D → E`). **Horizontal axis** sets *how* each feature ships in thin, verified slices reusing existing core data and auth first (**zero extra AI/LLM load**): **`S1`** public deterministic view on live data → **`S2`** authenticated saved filters/charts reusing existing account sign-in (`OIDC`) → **`S3`** shareable snapshot & published research page → **`S4`** opt-in email/RSS/webhook digest alerts → **`S5`** official wage/job-demand datasets (`ILOSTAT`, `OECD`, `Eurostat`, `ATS`). Verify each slice live before starting the next.
5. **No Idea Jumps Straight to Code (`L0 → L6`):** Every new daily idea enters the **Idea-to-Shipped State Machine** below. A local agent runs the **Core Reuse Audit (`L2`)** to measure real `%` already built in the live core; only ideas passing `L1–L4` (with `fast-track` lane for **`>= 60%` core reuse + Score `>= 75`**) enter active engineering (`L5`).
:::

---

## 1. Live Today (`DONE`)

### Intelligence Dossiers
| Capability | What It Delivers for Readers | Status | Learn More |
|---|---|---|---|
| **Country Briefings** | Live coverage across **14 jurisdictions** (including MENA: Egypt, UAE, Saudi Arabia), highlighting regional policy, hiring, and workforce trends. | `DONE` | [Country Intelligence](/guide/countries) |
| **Industry Dossiers** | Sector views across **8 core industries** tracking 7-day signal velocity plus Hiring, Layoffs, and RTO shifts. | `DONE` | [Industry Intelligence](/guide/industries) |
| **Profession Briefings** | Role-level intelligence mapped to **24 official O\*NET-SOC 2019 occupations** with shareable briefing pages. | `DONE` | [Profession Intelligence](/guide/professions) |
| **Company Tracker** | Signal monitoring across tracked employers for Hiring, Layoffs, Return-to-Office changes, and emerging skill demand. | `DONE` | [Company Tracker](/guide/companies) |
| **Related Dossiers** | Automatic cross-linking between stories, reports, and relevant country, industry, profession, and company dossiers. | `DONE` | [Overview](/guide/overview) |

### Market Indices & Macro Anchors
| Capability | What It Delivers for Readers | Status | Learn More |
|---|---|---|---|
| **Composite Labour Indices** | Hourly **0–100 indices** summarizing hiring momentum, layoff pressure, and market shifts on `/indices`. | `DONE` | [Market Indices](/guide/indices) |
| **Official Macro Anchors** | Contextual reference data from **BLS JOLTS** and **Eurostat vacancy rates** cached alongside live news-derived indices. | `DONE` | [Glossary & FAQ](/guide/glossary) |
| **Shareable Index Cards** | High-resolution **1200×630 Open Graph preview cards** for `/indices` and individual index pages. | `DONE` | [Exports](/developers/exports) |

### Grounded Briefings & Research Reports
| Capability | What It Delivers for Readers | Status | Learn More |
|---|---|---|---|
| **Executive Briefings** | Structured sidecar briefings on stories (*Executive Brief, Key Takeaways, Deep Dive, Impact Analysis, Action Checklist*) grounded in source text. | `DONE` | [Briefings & Trends](/guide/briefings) |
| **Research Reports** | Multi-source synthesis reports with clickable **`[C#]` primary-source citations**, **1200×630 OG cards**, and a **Universal Share Kit**. | `DONE` | [Research Reports](/guide/research-reports) |
| **Workforce Trend Cloud** | Live topic momentum view on `/hot` helping readers spot rising workforce themes at a glance. | `DONE` | [Briefings & Trends](/guide/briefings) |
| **Verified Source Network** | **150+ verified RSS/Atom feeds** spanning official institutions, research bodies, and quality news publications. | `DONE` | [Source Rubric](/guide/source-rubric) |

### Public API, 13-Tool MCP & Exports
| Capability | What It Delivers for Readers | Status | Learn More |
|---|---|---|---|
| **Read-Only MCP Server** | Public MCP endpoint exposing **13 read-only tools** so AI assistants can search signals, read briefings, and query dossiers directly. | `DONE` | [MCP Server Guide](/developers/mcp-guide) |
| **Structured Data API** | Public `GET /api/v1/*` and authenticated `/api/data/v1/*` JSON endpoints for researchers, dashboards, and automation workflows. | `DONE` | [Data API](/developers/data-api) |
| **Open Exports & AI Discovery** | Clean **Markdown** exports, **RSS feeds** (`/feed.xml` and `/feed/*.xml`), expanded **`sitemap.xml`**, and auto-synced **`llms.txt` / `llms-full.txt`**. | `DONE` | [Exports](/developers/exports) |

### Unified Design, Optional Sync & Community Governance
| Capability | What It Delivers for Readers | Status | Learn More |
|---|---|---|---|
| **Optional Reader Sync** | Optional **account sign-in (`OIDC`)** to sync starred and read stories across devices — browsing remains 100% open without an account. | `DONE` | [Getting Started](/guide/getting-started) |
| **Unified LabourDocs Palette & Multilingual UI** | Cohesive Inter typography and aligned Light/Dark palette across the live app and docs portal (`EN`, `RU`, `中文`). | `DONE` | [Overview](/guide/overview) |
| **Editorial Firewall & WCAG Promo Slots** | Single optional sidebar promo card (up to 5 slots, 7 accessible themes, **10-second rotation**, disabled by default) strictly separated from scores and citations. | `DONE` | [Advertising Policy](/guide/advertising-policy) |
| **Community Governance & Docs-First Portal** | Public `/changelog`, [`/feedback`](https://career.artanovskaya.com/feedback), [Community Constitution](/guide/governance), [Community Rules](/guide/community-rules), [OLMSP Open Protocol](/guide/olmsp-standard), and automated EN/RU quality gates. | `DONE` | [Governance](/guide/governance) |

---

## 2. Idea-to-Shipped Pipeline (`L0 → L6`) & Weighted Scoring Model (`v1.0`)

*Every daily idea is a **hypothesis**, not a promise. To turn high-volume ideas into disciplined horizontal roadmaps — and let a **local AI agent** triage, verify, and fast-track slices automatically — every proposal moves through **7 explicit gates**:*

### 2.1. Canonical 7-Stage State Machine (Aligns Docs + Discourse Tags)

| Level | Stage | Canonical Tag | Legacy / Table Label | Required Exit Gate | Owner |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **`L0`** | **Raw Idea Inbox** | `idea-inbox` | `INBOX` | Posted daily in [community.artanovskaya.com](https://community.artanovskaya.com) or `/feedback`. Zero build commitment. | Members / Founder / Agents |
| **`L1`** | **North Star & Evidence Check** | `evidence-check` | `TRIAGE` | Passes **North Star Gate**, names concrete user pain, and attaches `>= 1` proof (user thread, data audit, or `[C#]` source). Missing proof → `needs-evidence`. | Local Triage Agent + Curators |
| **`L2`** | **Core Reuse & Slice Audit** | `core-audit` | `AUDITED` | Local agent inspects the live codebase/APIs, outputs **`core_reuse_pct` (`0–100%`)**, checks duplicate tracks, estimates AI/LLM cost, and decomposes the idea into **horizontal slices (`S1 → S2 → ...`)**. | **Local Engineering Agent** |
| **`L3`** | **Conditional Community Voting** | `voting` | `VOTING` | **Required** for subjective priorities, new countries/professions, UX shifts, or `core_reuse < 60%`. **Waived** only for verified `Q-*` data bugs, security/legal fixes, or `>= 70%` reuse slices inside an already-approved track. | Community (`Topic Voting`) |
| **`L4`** | **Scored & Spec-Approved** | `spec-approved` | `PLANNED` | Scored with **Idea Rubric `v1.0` (`>= 60 pts`)**. Docs portal updated **FIRST (Docs-First)** with Track ID, Slice `S1`, deterministic DoD, and `Synced App Commit`. | Stewards + Local Agent |
| **`L5`** | **Active Horizontal Slice Build** | `in-progress` *(or `fast-track`)* | `IN_PROGRESS` / `PARTIAL` | Ships **one thin slice at a time** (reusing core data/auth; zero big-bang builds). Ideas with **Score `>= 75` + `core_reuse >= 60%`** enter the **`fast-track`** lane. | Core Engineering Agent |
| **`L6`** | **Audit-Verified & Shipped** | `shipped` | `DONE` | Passes all 5 checks in the **Independent Skeptic Audit Gate**, updates `/changelog`, and feeds outcome metrics back into quarterly weight calibration. | Stewards + Audit Gate |

**Terminal / Parked States:** `needs-evidence` (missing verifiable proof), `deferred` (**`Echelon E`** — valid vision, not active), `declined` (failed North Star Gate or duplicate — rationale stored so it is not re-debated).

### 2.2. Weighted Idea & Slice Scoring Model (`Idea Rubric v1.0` — 100 Points)

*Separate from the [100-Point Source Intake Rubric](/guide/source-rubric) (which scores **data feeds**). This versioned model scores **product ideas & RFC slices** and is recalibrated quarterly:*

| Criterion | Weight (`v1.0`) | High Score | Low Score |
| :--- | :---: | :--- | :--- |
| **North Star & Two-Sided Standard Impact** | **25** | Directly advances `OLMSP` open two-sided standard (**candidates + HR/ATS + AI agents**) to navigate contracting/transforming/expanding roles, skills, or verified hiring | Generic news clutter, single-platform lock-in, or vanity UI |
| **Evidence & Demand Proof** | **20** | Verified audit gap, repeated user demand, `[C#]` backing, and/or strong `L3` vote signal | Single opinion with zero supporting proof |
| **Core Reuse Leverage (`core_reuse_pct`)** | **20** | **`60–100%` already built** in live DB/API/Auth/UI/MCP (fast thin slice!) | `< 20%` built; requires heavy greenfield stack |
| **Signal Trust & Zero-AI Cost Fit** | **15** | Deterministic math, separated data classes, **zero extra LLM cost** | Heavy recurring LLM spend or mixes media with official stats |
| **Sliceability & Risk Control** | **10** | Clean independent `S1` usable in days; low auth/legal/copyright risk | Coupled big-bang change with high legal/security exposure |
| **Ecosystem & Attribution Loop** | **10** | Drives verified backlinks (`Mode 2`), community feedback, or MCP/API reuse | Dead-end feature with zero sharing or reuse |

**Deterministic Routing Thresholds (`v1.0`):**
- **Score `>= 75` + `core_reuse >= 60%` + low risk** → **`FAST-TRACK SLICE`** (local agent picks up right after `L4` Docs-First spec; `L3` vote waived if aligned with an approved track).
- **Score `60–74`** → **`QUEUE & VOTE (L3)`** (enters next horizontal wave ordered by vertical echelon `A → B → C → D` and score).
- **Score `45–59`** → **`RE-SLICE / DEFER`** (narrow scope into a smaller `S1` to raise reuse/sliceability, or park in `Echelon E`).
- **Score `< 45`** → **`DECLINE`** (record rationale in Discourse).
- **Hard Echelon Override:** Even a `95/100` idea cannot bypass **`Echelon A (Q-1..Q-4)`** if it amplifies misleading or uncalibrated metrics.

**Versioned Weight Calibration Loop (Self-Improving Weights):**
- Current baseline: **`Idea Rubric v1.0`**. Weights are **never silently edited**.
- Every quarter (alongside the Quarterly Barometer), Stewards + Local Agent compare *predicted score* vs. *actual post-ship outcomes* (usage, regression rate, maintenance load, actual LLM cost). Any weight change **`> 5 pts`** triggers a **14-day community review** in `roadmap-voting` before bumping to `v1.1`.

### 2.3. Canonical Drift Reconciliation (Resolved Overlaps)
- **`T-3` → folded into `STD-2`:** `STD-2` extends `T-3` (`1200×630` country/industry OG cards are **`S1`** of `STD-2`; `1080×1350` cross-platform portrait cards are **`S2`**). Do not build both separately.
- **`MY-4` → canonical `S4` spec of `D-SUB`:** `D-SUB` retains its historic Track ID; `MY-4` defines its Personal Workspace alert slice.
- **`D-WAGE` + `CON-2` → canonical `S5` data layer:** Official wage/vacancy APIs (`ILOSTAT`, `OECD`, `Eurostat`, `ATS`) are built **once** in `CON-2` and displayed in `D-WAGE`.
- **Unverified Core Reuse Estimates:** Exact `core_reuse_pct` values MUST be verified by the local agent directly against the live codebase at **`L2 core-audit`** — never guessed in docs.

---

## 3. Echelon A — Data Integrity & Signal Trust (Execute First)

*Audit-backed accuracy fixes required before scaling community traffic. **Lifecycle:** `L4 spec-approved` (`Vote: Waived — Data Integrity`) pending `L2` local-repo confirmation where noted. Every track carries an explicit Definition of Done (DoD).*

| Track | Feature / Fix | Target User Outcome & Acceptance Criteria (DoD) | Status |
|---|---|---|---|
| **`Q-1`** | **Index Baseline Calibration (90-Day Normalization)** | Calibrate the 4 `0–100` indices against a rolling 90-day baseline (median = `50`) and exclude non-labour noise from the denominator so indices reflect genuine momentum instead of compressing into `1–10/100`. *DoD: active indices move cleanly across the 0–100 range; API exposes `baseline_window` and `sample_size`.* | `PLANNED` |
| **`Q-2`** | **Eurostat Repair & Global Macro Anchors** | Repair the Eurostat `eu-vacancy-rate` feed (currently returning `null`) and add authoritative global benchmarks: **ONS UK Vacancies**, **OECD Labour Force**, **StatCan**, and **US WARN Act** official layoff notices. *DoD: zero `null` values on live anchors; cache freshness and source URL verified in API.* | `PLANNED` |
| **`Q-3`** | **Company & Profession Matcher Precision (Anti-False-Positive)** | Eliminate lexical false positives (e.g., `"Meta-review"` matching Meta; general startup/energy headlines polluting Educator/Engineer dossiers) using strict token boundaries and negative-match rules; require a minimum directional threshold (`>= 3` signals) before labeling an employer `Hiring` or `Layoffs` (otherwise `Mixed`/`Neutral`). *DoD: regression test suite passes on false-positive fixtures; zero spurious layoff badges on neutral coverage.* | `PLANNED` |
| **`Q-4`** *(extends **Wave 3**)* | **Labour Relevance Gate, Zero-Signal Role Coverage & Weekly Pulse Cadence** | Strengthen deterministic relevance filtering so sector dossiers (such as `finance` and `tech`) surface true Hiring/Layoffs/RTO/Skills events instead of generic market news; expand vocabularies and feeds for low-signal professions (`sales-executive`, `customer-success`, `learning-development`, `project-manager`, `registered-nurse`); guarantee a scheduled Monday `EN` Weekly Pulse publication. *DoD: zero professions stuck at `0` signals over 30d; verifiable weekly publish cadence.* | `PARTIAL` |

---

## 4. Echelon B — AI-Era Navigator & `OLMSP` Core (North Star Modules)

*The signature product and open-protocol core separating **OLMSP** open schemas (`OLMSP-1`, `OLMSP-2`) from LabourLens Reference Implementation #1 modules (`NAV-1..NAV-4`).*

| Track | Module | Target User Outcome & Acceptance Criteria (DoD) | Status |
|---|---|---|---|
| **`NAV-1`** | **Role & Industry Lifecycle Signal** | Display a transparent, deterministic trajectory badge on every `/professions/:slug` and `/industries/:slug` page — `Contracting Pressure`, `Transforming / Pivot Window`, `Stable`, or `Expanding / Emerging` — derived from Hiring vs. Layoffs balance, AI-skills velocity, 90d trend, and macro anchors. *DoD: deterministic formula documented in methodology, `sample_size` shown beside every badge, non-predictive caveat included.* | `PLANNED` |
| **`NAV-2`** | **AI-Agent Impact & Skill-Pivot Panel** | Inside each O\*NET-SOC profession dossier, highlight which routine workflows show rising automation/AI-agent coverage and which complementary skills are accelerating in demand. *DoD: every listed task/skill links to verified `[C#]` public publications across all tracked professions.* | `PLANNED` |
| **`NAV-3`** | **Adjacent Career Pivot Pathways (`From → To`)** | Help specialists in high-contraction roles discover **adjacent expanding roles and sectors** that reuse existing domain experience, paired with transparent next-step links to mindset retraining and reskilling at [ARTANOVSKAYA](https://www.artanovskaya.com/) and peer pivot groups at [community.artanovskaya.com](https://community.artanovskaya.com). *DoD: mapped across O\*NET-SOC families using live `NAV-1` signals without fabricated employment guarantees.* | `PLANNED` |
| **`NAV-4`** | **Emerging Roles & Venture Opportunity Radar** | Dedicated discovery view highlighting newly emerging AI-native roles, fast-growing skill clusters, and expanding sectors suitable for independent specialists, consulting, and new business launches. *DoD: deterministic 30d/90d acceleration detection integrated into `/hot` and `/professions` with `[C#]` evidence.* | `PLANNED` |
| **`OLMSP-1`** *(Open Spec)* | **Job & Hiring Signal Verification Schema** | Anti-ghost-job & cross-platform deduplication schema layered on `Job Entity` (`CON-2`): posting date, direct ATS/company origin vs. aggregator, posting age, duplicates, and freshness status (`fresh` / `aging` / `stale_suspect`). *DoD: transparent JSON Schema published in [`OLMSP/OLMSP`](https://github.com/OLMSP/OLMSP) & [olmsp.artanovskaya.com](https://olmsp.artanovskaya.com/); zero unverified accusations without observable thresholds and `[C#]`/dates.* | `PLANNED` |
| **`OLMSP-2`** *(Open Spec)* | **Task & Skills Graph (`O*NET-SOC 2019` ↔ `ESCO` Crosswalk)** | Move search from past job titles to **tasks & transferable skills**. Deterministic mapping table for all 24 tracked roles (`O*NET-SOC 2019` ↔ `ESCO` ID + task clusters & adjacent skills) feeding `NAV-2`/`NAV-3` and HR briefs. *DoD: 100% of 24 roles mapped with `>= 1` verifiable adjacent pathway; public read via API/MCP.* | `PLANNED` |

---

## 5. Echelon C — `OLMSP` Ecosystem, Employer Trust & Personal Workspace

*Features turning **LabourLens** into Reference Implementation #1 of **`OLMSP`** across all platforms and connecting live intelligence directly to [community.artanovskaya.com](https://community.artanovskaya.com).*

| Track | Feature | User Outcome | Status |
|---|---|---|---|
| **`Platform`** | **Production readiness & standalone hosting** | Streamlined standalone deployment and repository hygiene for long-term independent maintenance. | `IN_PROGRESS` |
| **`STD-1`** | **Employer Dossier Pages (`/companies/:slug`) & 100+ Global Employers** | Dedicated employer briefing pages expanding beyond 26 tracked companies to 100+ global leaders with 90-day Hiring / Layoffs / RTO / Skills history for pre-application and partnership checks across *all* boards and ATS. | `PLANNED` |
| **`STD-2`** *(absorbs **T-3**)* | **Universal Cross-Platform Visual Share Kit (`1200×630` + `1080×1350`)** | **`S1` (`T-3`):** unified `1200×630` OG previews on every country/industry/profession dossier. **`S2`:** one-click `1080×1350` portrait cards with `[C#]` attribution for *any* channel (LinkedIn, X, Telegram, newsletters, Slack, HR decks, blogs). | `PLANNED` |
| **`STD-3`** | **Side-by-Side Market, Role & Employer Comparator (`/compare`)** | Compare 2–5 countries, professions, or employers across demand momentum, RTO friction, AI-skills pressure, and official macro anchors for relocation, pivot, or hiring planning (evolved via **`MY-1..MY-4`** below). | `PLANNED` |
| **`STD-4`** | **Discourse Community Bridge & Standard Curators Ledger** | Contextual *"Discuss, Find Allies & Vote"* links from reports, dossiers, and roadmap items directly into [community.artanovskaya.com](https://community.artanovskaya.com) plus public recognition for **`OLMSP`** and LabourLens curators. | `PLANNED` |
| **`OLMSP-3`** *(Open Spec)* | **`OLMSP v0.1 → v1.0` Protocol Spec & Interop Bridge (`OLMSP/OLMSP`)** | Dedicated repo [**`github.com/OLMSP/OLMSP`**](https://github.com/OLMSP/OLMSP) and Docusaurus portal [**`olmsp.artanovskaya.com`**](https://olmsp.artanovskaya.com/) initialized (scaffold live; `v0.1` spec authoring underway). Bridges **`Schema.org JobPosting`**, **`JEDx`**, **`HR Open TCP`**, **`OTP/OJP`**, and **`LERs`** (`Apache-2.0` / `CC-BY-4.0`) without LabourLens closed core. *DoD: versioned JSON Schema + OpenAPI/MCP read-only spec + test fixtures for candidate & HR/ATS flows + public GitHub visibility before `v0.1` launch.* | `IN_PROGRESS` |
| **`OLMSP-4`** *(Open Spec)* | **Symmetric Hiring Integrity & Anti-Spam Charter** | Open ethics charter against ghost jobs, opaque AI rejections, mass auto-apply spam, and fake identities (referencing `NYC Local Law 144` / `Colorado SB 26-189` principles). *DoD: published manifesto + two-sided self-audit checklists aligned with Community Rules and 14-day review window.* | `PLANNED` |
| **`SRC-1`** | **Protected Source Registry Lookup & Instant URL Check Queue** | Keep the full Source Registry **hidden and non-downloadable**, while adding a public URL-check input box: paste any candidate link (RSS, HTML, JSON, SDMX, CSV/XLSX, PDF, Careers/ATS/X) for an **instant existence check** (`Already Tracked` / `In Review Queue` / `Not in Registry → Queued for Importance & 100-Point Rubric Review`). *DoD: canonical URL hash lookup, zero bulk registry exposure, anti-enumeration rate limits, SSRF validation, automated connector-family detection.* | `PLANNED` |
| **`T-3`** | **Shareable OG cards for Countries & Industries** *(folded into **`STD-2 S1`**)* | Canonical historic ID preserved for traceability; execute once as Slice `S1` of **`STD-2`** (see Section 2.3). | `PLANNED` |
| **`T-4`** | **Automated cross-platform distribution feeds** | Lightweight webhook/feed output for published summaries so external teams, newsletters, and tools can share updates automatically. | `PLANNED` |

### Two-Tier Product Slice Matrix — Global Career Intelligence & Personal Workspace (`MY-1..MY-4`, evolving `STD-3`)

*Reference implementation of the **Horizontal Slice Rule**: evolve from an anonymous public comparison into a private, deterministic workspace and shareable research engine — reusing existing account sign-in (`OIDC`) with **zero extra AI/LLM load**.*

- **Public Tier — Global Career Intelligence (free & anonymous):** Homepage/comparison view comparing **1 profession across 2–5 countries** (`3/6/12/24m` window), demand trend dynamics, tracked skills, and (once `Slice 5` lands) contextual compensation bands.
- **Authenticated Tier — Personal Intelligence Workspace (`OIDC` sign-in):** Private dashboard where signed-in users save custom deterministic filter presets (`country`, `profession`, `industry`, `metrics`, `timeframe`, `chart type`) generating personal charts visible only to that account.

| Slice | Track | Scope & Zero-Extra-AI Design | Acceptance Criteria (DoD) | Status |
|---|---|---|---|---|
| **`S1`** | **`MY-1`** *(extends `STD-3`)* | **Public Cross-Country Comparison on Existing Data** | Compare 1 profession across 2–5 countries (`3/6/12/24m`) using live deterministic series and top tracked skills; zero extra LLM calls; displays explicit data-scope labels. | `PLANNED` |
| **`S2`** | **`MY-2`** *(reuses `OIDC`)* | **Authenticated Personal Workspace & Saved Filters** | Signed-in users store private filter presets and custom charts (`country`, `profession`, `industry`, `metrics`, `timeframe`, `chart type`) scoped strictly to their account; deterministic SQL/API queries only (**zero extra AI load**). | `PLANNED` |
| **`S3`** | **`MY-3`** *(extends `STD-2`/`T-3`)* | **Two Publishing Modes (Snapshot + Research Page)** | **Mode 1 — Chart Snapshot Share:** downloadable `PNG`/`PDF`/`CSV` + ready-to-post copy for manual sharing across *any* platform (LinkedIn, X, Telegram, newsletters, Slack, HR decks). **Mode 2 — Published LabourLens Research Page (strategic priority):** unique public shareable URL with interactive chart + user takeaways + **mandatory preserved data source, observation date & methodology**, turning every shared chart into verified backlinks to LabourLens. | `PLANNED` |
| **`S4`** | **`MY-4`** *(extends `D-SUB`)* | **Opt-In Digest Subscriptions & Alerts** | Users subscribe to scheduled changes matching a saved filter/study via **email**, **RSS**, or **webhook** — shipped *only after* `MY-2` saved filters prove active usage. | `PLANNED` |
| **`S5`** | **`D-WAGE` + `CON-2`** | **Official Salary & Vacancy Datasets** | Layer real occupation compensation and demand datasets (`ILOSTAT` API/SDMX/bulk, `OECD Employment Database`, `Eurostat` REST/SDMX, national stats APIs, `Job Board APIs`, `ATS`/corporate postings). Every salary comparison MUST show **median, range, currency, cost-of-living context, and observation date**. | `PLANNED` |

:::caution[Honest Existing-vs-Target Data Gap Caveat]
- **Today's `Skills Tracker`** counts **mentions in tracked publications** — it is *not* true employer vacancy demand.
- **Today's `Country Intelligence`** aggregates **media and policy signals** — it is *not* full occupation-level salary or vacancy statistics.
- **Salary Comparison Rule:** Never display bare raw wage numbers across countries without **median**, **range**, **currency**, **cost-of-living context**, and **observation date** (delivered in `Slice 5` via `D-WAGE` + `CON-2`).
:::

---

## 6. Echelon D — Community-Regulated Global Coverage & Extensions

*Prioritized via **Topic Voting** on [community.artanovskaya.com](https://community.artanovskaya.com). New countries activate once at least 2 vetted sources (`>= 65 pts`) pass the [Source Intake Rubric](/guide/source-rubric).*

### Community-Voted Coverage Candidates
- **Global Markets (`+10` candidates):** Netherlands (`NL`), Switzerland (`CH`), Ireland (`IE`), Poland (`PL`), Spain (`ES`), Sweden (`SE`), Israel (`IL`), Brazil (`BR`), Mexico (`MX`), South Korea (`KR`).
- **O\*NET-SOC Professions (`+10` candidates):** Product & UX Designer, AI Product Manager / Solutions Architect, HRBP & People Partner, People Analytics Specialist, Revenue Operations (`RevOps`), Platform / DevSecOps Engineer, Executive / Chief of Staff, Fractional / Independent Consultant, QA & Test Automation Engineer, Biotech & Pharma Specialist.
- **Industry Sectors (`+4` candidates):** HR Tech & Staffing, Telecom & Media, Aviation / Travel & Hospitality, Public Sector & GovTech.

### Universal Connector Waves (8 Families — See [Core Engine & Universal Connectors](/guide/ingestion-architecture))
*Build reusable connector families on top of the metadata-driven Source Registry rather than one-off scrapers, keeping **Publications**, **Statistical Measurements**, and **Job Entities** in separate schemas.*

| Track | Connector Wave | Capabilities & Acceptance Scope | Status |
|---|---|---|---|
| **`CON-1`** | **Wave 1 — Universal Core Capture** | Consolidate live `RSS/Atom/HTML/Markdown/JSON` + add `CSV/XLSX`, `PDF/DOCX extraction`, `Sitemap XML`, `HTML Tables`, `Webhooks`, and `External Ingestion API` backed by full Source Registry metadata (license, schedule, health, origin type). | `PLANNED` |
| **`CON-2`** | **Wave 2 — Official Statistics & Job Infrastructure** | Ship universal **`SDMX`** connector, `Census / Official Statistics APIs`, dedicated **Job Entity** model (`Job APIs`, `ATS APIs`, `Public Employment Services`, careers pages), `Company Registries`, and `Regulatory / WARN Layoff Notices`. | `PLANNED` |
| **`CON-3`** | **Wave 3 — Research & Early Social Signals** | Add `Academic & Bibliographic APIs`, `Reddit`, `YouTube metadata/captions`, `Podcast RSS`, `OCR` (isolated on-demand), and community forum APIs — strictly tagged as qualitative context, never mixed into official stats. | `PLANNED` |
| **`CON-4`** | **Wave 4 — Enterprise & Bulk Pipelines** | Add `SFTP`, `S3 / Object Storage`, read-only `Database Connectors`, partner data feeds, and streaming protocols (`SSE` / `WebSocket`). | `PLANNED` |

### Functional Platform Extensions
| Track | Feature | User Outcome | Status |
|---|---|---|---|
| **`D-EXP`** | **Tabular `CSV / Excel / PDF` exports** | One-click spreadsheet and PDF downloads for reports and indices with embedded methodology and data-version notes. | `PLANNED` |
| **`D-WAGE`** | **Compensation & salary bands (`Slice 5`)** | Structured pay ranges (`ILOSTAT`, `OECD`, `Eurostat`, national stats, `ATS`/job APIs) layered onto profession dossiers with mandatory median, range, currency, cost-of-living context, and observation date. | `PLANNED` |
| **`D-SUB`** | **Change alerts & saved comparisons (`Slice 4`, extends `MY-4`)** | Opt-in email, RSS, or webhook digests by country, profession, company, skill, or saved Personal Workspace filter set. | `PLANNED` |
| **`D-ASK`** | **Public web AI researcher UI** | Natural-language Q&A experience directly on the site, powered by the live **13-tool read-only MCP server** with mandatory `[C#]` citations. | `PLANNED` |
| **`D-LANG`** | **Arabic (`AR`) + `ES / DE / FR` expansion** | Broader global UI support (starting with Arabic for MENA) plus multilingual feed normalization. | `PLANNED` |
| **`D-LAW`** | **Country labour-law reference cards** | Concise statutory-norm vs. practice cards inside country dossiers with effective dates and non-legal disclaimers. | `PLANNED` |

---

## 7. Echelon E — Long-Term Vision (`DEFERRED`)

| Track | Vision Item | Why It Matters | Status |
|---|---|---|---|
| **`D-SPACE`** | **Collaborative spaces** | Dedicated *Business*, *Research*, and *Education & Policy* workspaces for teams and community alliances curating briefings together. | `DEFERRED` |
| **`D-AI-MATRIX`** | **Task-level AI impact matrix** | Deep task-by-task mapping of automation vs. augmentation vs. growing demand, paired with a multi-factor country hiring comparator. | `DEFERRED` |
| **`Coverage`** | **Broader non-tech sector coverage** | Deeper signal coverage across healthcare, manufacturing, logistics, hospitality, skilled trades, and public-sector workforces. | `DEFERRED` |

---

## 8. Independent Skeptic & Audit Acceptance Gate

Before any track above moves to `DONE`, it must pass five independent checks:

1. **North Star Audit:** Clearly improves career/industry/role navigation in the AI-agent era (zero drift into generic news clutter).
2. **Skeptical Practitioner Audit:** Transparent `sample_size`, clickable `[C#]` primary sources, and zero false-positive entity tags.
3. **Methodology Audit:** Deterministic math documented in `/guide/*` before launch; official statistics separated from media signals.
4. **Editorial & Legal Audit:** Respects publisher copyrights (metadata & attributed synthesis only), zero commercial bias, clear non-legal/non-guarantee boundaries.
5. **Public-Boundary & Parity Audit:** Zero internal/private leaks, 100% EN/RU documentation sync, and passing automated verification gates.

---

## 9. How to Shape the Roadmap

LabourLens evolves around real community needs through our **Docs-First** workflow:
- **Vote on upcoming tracks & propose RFCs** on [community.artanovskaya.com](https://community.artanovskaya.com).
- **Nominate or challenge a source** using the [Source Intake Rubric](/guide/source-rubric) and [Community Rules](/guide/community-rules).
- **Follow weekly market commentary** on [LinkedIn](https://www.linkedin.com/in/artanovskaya/) or contact [support.artanovskaya.com](https://support.artanovskaya.com/) for technical help.
