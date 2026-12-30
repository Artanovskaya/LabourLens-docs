---
title: Glossary & FAQ
description: Plain-language LabourLens Glossary and FAQ explaining Media Signal
  Indices, BLS JOLTS, Eurostat anchors, [C#] citations, inputs_hash, and
  attribution rules.
---

Welcome to the plain-language **Glossary & FAQ** for LabourLens. Whether you are reading your first weekly brief, comparing hiring momentum across countries, or citing a Research Report in a board deck, this guide defines every key labour-market and platform concept without jargon.

---

## Core Platform & Labour-Market Glossary

| Term | Plain-Language Definition | Where You See It |
| :--- | :--- | :--- |
| **Media Signal Index** | A rolling `0–100` directional indicator recomputed hourly from curated public publications. It tracks how intensely a topic is covered—not raw payroll counts. | [Market Indices](/guide/indices) (`/indices`) |
| **Hiring Momentum** | The Media Signal Index tracking expansion, new openings, active recruiting, and talent-demand coverage (`hiring-momentum`). | `/indices` |
| **Layoff Pressure** | The Media Signal Index tracking layoffs, redundancies, restructuring, and hiring freezes (`layoff-pressure`). | `/indices` |
| **RTO Friction** | The **Remote & RTO Friction** index tracking return-to-office mandates, hybrid-policy shifts, and remote-work tension (`remote-rto-friction`). | `/indices` |
| **BLS JOLTS** | The U.S. Bureau of Labor Statistics *Job Openings and Labor Turnover Survey*—an official macroeconomic benchmark cached for 6 hours as context beside LabourLens indices. | `/indices` (`GET /api/indices/macro-anchors`) |
| **Eurostat Vacancy Rate** | The official seasonally adjusted EU27 job vacancy rate (`jvs_q_nace2`) published by Eurostat, cached for 6 hours alongside media indices. | `/indices` (`GET /api/indices/macro-anchors`) |
| **O\*NET-SOC 2019** | The official U.S. Department of Labor occupation classification standard. LabourLens maps **24** core roles (e.g., Software Developer `15-1252.00`) to track role-level news consistently. | [Profession Intelligence](/guide/professions) (`/professions`) |
| **Net Momentum** | An employer-level directional metric comparing Hiring signals against Layoffs signals over a chosen lookback window (`days`). Always read alongside `totalSignals`. | [Company Tracker](/guide/companies) (`/companies`) |
| **Grounded Citations `[C#]`** | Numbered inline evidence markers (`[C1]`, `[C2]`, ...) linking each takeaway in a Research Report directly to a verified public source publication. | [Research Reports](/guide/research-reports) (`/reports`) |
| **`inputs_hash`** | A cryptographic `SHA-256` fingerprint of the exact indices, country cohorts, and up to 25 publications used to generate a Research Report—ensuring reproducibility. | `/reports/:slug` |
| **`deterministic` vs `llm_grounded`** | **`deterministic`** outputs rely 100% on explicit rules and templates with zero LLM calls. **`llm_grounded`** uses an LLM to enrich narrative prose *only* when every `[C#]` citation passes strict validation; otherwise it rolls back to **`llm_fallback`** (the safe deterministic baseline). | `/reports`, `/items/:id` |
| **OLMSP (*Open Labour Market Signals Protocol*)** | Neutral, open two-sided standard (*sole preliminary finalist*, US alias *Open Labor Market Signals Protocol*) uniting macro reality, hiring-trust verification, task-and-skills graphs, and AI-agent contracts across all job boards and ATS. Spec repo: [`OLMSP/OLMSP`](https://github.com/OLMSP/OLMSP) · Docs portal: [olmsp.artanovskaya.com](https://olmsp.artanovskaya.com/). | [OLMSP Open Protocol](/guide/olmsp-standard) |
| **Reference Implementation #1 (`LabourLens`)** | The live, community-governed product ([career.artanovskaya.com](https://career.artanovskaya.com/)) implementing OLMSP while keeping its proprietary core and protected Source Registry closed. | [What Is LabourLens?](/guide/overview) |
| **Ghost Job Signal (`OLMSP-1`)** | Observable freshness & provenance flags on a `Job Entity` (direct ATS/company origin vs. aggregator, posting age, cross-board duplicates, `fresh` / `aging` / `stale_suspect`) separating active demand from stale listings. | [OLMSP Open Protocol](/guide/olmsp-standard) |
| **Skills-First Crosswalk (`O*NET ↔ ESCO`, `OLMSP-2`)** | Planned deterministic bridge mapping U.S. `O*NET-SOC 2019` occupations to EU `ESCO` IDs, task clusters, and transferable skills — moving search beyond legacy job titles. | [Product Roadmap](/guide/roadmap) |
| **Job Entity Verification** | Separating job postings from media articles (`CON-2`) and tracking source provenance, publication date, deduplication, and active status across boards and ATS (`Workday`, `Greenhouse`, `Lever`, `Ashby`, `Indeed`, `LinkedIn`, `Glassdoor`, `StepStone`, `Seek`, `Naukri`, `Bayt`). | [Core Engine & Connectors](/guide/ingestion-architecture) |
| **Interoperability Layer (`Schema.org` · `JEDx` · `HR Open TCP` · `OTP/OJP`)** | Existing open schemas for individual jobs and candidate profiles; OLMSP sits *above* them as the macro-evidence, verification, and trajectory layer (`OLMSP-3`). | [OLMSP Open Protocol](/guide/olmsp-standard) |
| **Universal Share Kit (`STD-2`)** | Channel-agnostic visual and copy kit (`1200×630` + `1080×1350`) with automatic `[C#]` citations and canonical links for LinkedIn, X, Telegram, Slack, newsletters, blogs, and HR decks. | [Product Roadmap](/guide/roadmap) |
| **North Star Gate** | The mandatory Article I governance filter every feature, source, category, or AI-agent task must pass: it must advance `OLMSP` or LabourLens for people, HR/ATS teams, and AI agents. | [Constitution & Governance](/guide/governance) |
| **Source Challenge** | A public, evidence-backed community request on [community.artanovskaya.com](https://community.artanovskaya.com) to audit, demote, or pause a noisy, biased, or broken active feed. | [Source Intake Rubric](/guide/source-rubric) |
| **Role Lifecycle Trajectory (`NAV-1`)** | Planned deterministic profession/industry indicator (`Contracting Pressure`, `Transforming / Pivot Window`, `Stable`, `Expanding / Emerging`) computed from directional signals, `ai-skills-shift`, and macro anchors with `sample_size` and `[C#]`. | [Product Roadmap](/guide/roadmap) |
| **AI Agent Manifest (`/agent-manifest.json`)** | Auto-generated machine-readable JSON contract giving autonomous AI agents (Discourse MCP, core engineering, career/hiring & OLMSP MCP) instant access to `open_standard_spec`, the North Star, 5 official URLs, Discourse blueprint, and roadmap order. | [AI Agent Protocol](/guide/agent-protocol) |
| **Two-Dimensional Phased Delivery** | Mandatory anti-big-bang execution rule pairing vertical echelon priority (`A → B → C → D → E`) with thin horizontal feature slices (`S1 → S2 → S3 → S4 → S5`) built on existing core data/auth with zero extra AI cost before expanding scope. | [Product Roadmap](/guide/roadmap) |
| **Personal Intelligence Workspace (`MY-1..MY-4`)** | Planned authenticated tier reusing existing account sign-in (`OIDC`) so users save private deterministic filters and custom cross-country charts with zero extra LLM load, evolving the public `STD-3` comparator. | [Product Roadmap](/guide/roadmap) |
| **Mode 1 vs. Mode 2 Publishing** | Two ways users share personal LabourLens charts: **Mode 1 (Snapshot)** exports `PNG`/`PDF`/`CSV` + ready copy for manual cross-platform sharing; **Mode 2 (Research Page)** publishes a unique LabourLens URL with interactive chart, takeaways, and preserved source/date/methodology. | [Product Roadmap](/guide/roadmap) |
| **Idea-to-Shipped Pipeline (`L0–L6`)** | 7-stage lifecycle moving daily ideas from `L0 idea-inbox` through evidence (`L1`), local-agent core audit (`L2`), conditional voting (`L3`), Docs-First spec (`L4`), thin-slice build (`L5`), and verified release (`L6`). | [Product Roadmap](/guide/roadmap) |
| **Core Reuse Audit (`core_reuse_pct`)** | Local-agent check at `L2` measuring what `%` (`0–100%`) of an idea already exists in the live database, API, auth (`OIDC`), UI, or MCP. Ideas at **`>= 60%`** + Score `>= 75` qualify for **`fast-track`**. | [AI Agent Protocol](/guide/agent-protocol) |
| **Idea Rubric `v1.0`** | Versioned 100-point weighted model scoring **product ideas & RFC slices** (distinct from the 100-pt Source Rubric for feeds), recalibrated quarterly against real post-ship outcomes. | [Product Roadmap](/guide/roadmap) |

:::note[Two Complementary Lenses]
Think of **Media Signal Indices** as a fast *weather radar* showing where labour-market conversations are intensifying today, and official anchors like **BLS JOLTS** or **Eurostat** as calibrated *climate records* published on slower statistical schedules.
:::

---

## Frequently Asked Questions

### Is LabourLens a job board?

**No.** LabourLens does not host job applications, collect candidate resumes, or act as a recruiting agency. It is a **free, community-governed AI-era career, profession, and industry navigator** built by Daria Artanovskaya and steered by the ARTANOVSKAYA Community so professionals across all levels (junior to executive), founders, HR leaders, and researchers can see *where* demand is contracting, transforming, or expanding before deciding their next move.

### Is LabourLens free to use?

**Yes.** Public feeds, Market Indices, Country/Industry/Company/Profession dossiers, Editorial Briefings, Research Reports, public MCP (13 tools), and this Community Documentation Portal are free to read, query, and share.

### Why do LabourLens signal counts differ from government statistics?

Government releases (such as BLS JOLTS, Eurostat, ONS, StatCan, or CAPMAS) survey employers directly and publish authoritative counts weeks or months after the fact. LabourLens measures **real-time public media and policy signals** across tracked sources. They measure *different things on different clocks*:
- Use **LabourLens** for early directional shifts, emerging skills, company announcements, and regulatory context.
- Use **official statistical agencies** for audited employment totals, unemployment rates, and wage baselines.

### How do I cite LabourLens in a deck, article, newsletter, or social post?

Include three simple details so readers can verify your claim:
1. **Source & page name:** e.g., *LabourLens Hiring Momentum Index* or *LabourLens Research Report*.
2. **Date / window:** the snapshot date or lookback window (e.g., *7-day delta* or *30d window*).
3. **Canonical link:** link directly to the page (`/indices`, `/reports/:slug`, or `/items/:id`) and keep `[C#]` citation context intact. Using the built-in **Universal Share Kit** preserves canonical links automatically.

:::caution[Disclaimer]
LabourLens content is informational analysis based on tracked public sources. It does not constitute legal, employment-law, financial, or investment advice.
:::

---

## Continue Exploring

- [OLMSP Open Protocol](/guide/olmsp-standard) — neutral two-sided standard, existing standards map, and 7-Day Career & Hiring Triage Protocol
- [AI Agent Protocol & Discourse Blueprint](/guide/agent-protocol) — machine-executable specification for autonomous agents
- [Market Indices Methodology](/guide/indices) — deep dive into the four hourly `0–100` indicators
- [Community & Participation](/guide/community) — nominate sources, file Source Challenges, and join peer alliances
