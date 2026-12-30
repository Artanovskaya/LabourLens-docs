---
title: OLMSP — Open Labour Market Signals Protocol
description: "OLMSP (Open Labour Market Signals Protocol): neutral open
  two-sided standard for candidates, HR, ATS, and AI agents — with LabourLens as
  Reference Implementation #1."
---

> **Preliminary Finalist Notice:** **`OLMSP`** (**Open Labour Market Signals Protocol**; US spelling alias *Open Labor Market Signals Protocol*) is the **sole preliminary finalist** name for this neutral open standard. No public standards, GitHub specifications, or conflicting protocols were found under this name; a formal EU/US/UK trademark clearance is scheduled prior to the `v1.0` public release.

The global hiring and job-search system is broken — not on one platform, but across **every layer connecting job boards, resumes, ATS filters, AI screening, and interviews**.

**OLMSP** separates the **neutral open standard** from any single commercial product or platform:

1. **Open Standard — `OLMSP` ([olmsp.artanovskaya.com](https://olmsp.artanovskaya.com/) · [GitHub `OLMSP/OLMSP`](https://github.com/OLMSP/OLMSP)):** Neutral, Apache-2.0 / CC-BY-4.0 protocol for verifiable labour market signals, hiring integrity, task-and-skills graphs, and machine-readable AI-agent contracts. *(Repository & Docusaurus portal initialized; `v0.1` spec authoring underway.)*
2. **Product / Reference Implementation #1 — `LabourLens` ([career.artanovskaya.com](https://career.artanovskaya.com/)):** Free, evidence-backed intelligence platform built on OLMSP with a closed core and protected Source Registry.
3. **Education & Mindset Steward — `ARTANOVSKAYA` ([www.artanovskaya.com](https://www.artanovskaya.com/)):** Retrains people to think differently in the AI-agent era — shifting from legacy job-title applications to skills, ventures, projects, and strategic alliances.

---

## 1. Evidence: Why the Entire Search & Hiring System Is Failing (2025–2026)

This crisis is systemic across job boards, social recruiting networks, aggregators, and employer ATS pipelines alike:

| Systemic Failure | Documented Evidence (2025–2026) | What OLMSP Solves |
| :--- | :--- | :--- |
| **Ghost Jobs & Hiring Gap** | The gap between open job postings (BLS JOLTS) and actual hires persists near **~2–2.2M per month**. Greenhouse estimates **18–22% (~1 in 5)** postings match ghost-job patterns; employer surveys (Clarify Capital / MyPerfectResume) report up to **68%** leave ads open without immediate hiring intent. | Raw posting counts cannot be treated as clean demand. OLMSP separates **confirmed macro demand**, **verified active postings**, and **stale/ghost-suspect noise** (`OLMSP-1`). |
| **AI Auto-Apply Spam Flood** | **70–77%** of applicants use generative AI and auto-apply tools (Greenhouse, Handshake), multiplying applications per open role. | Keyword-matched resumes have collapsed as a signal; strong candidates drown in identical generated submissions. |
| **Opaque ATS Screening & Trust Collapse** | Up to **87%** of employers (~99% of Fortune 500) run automated resume screening. Gartner / Greenhouse report only **26% of candidates** believe AI evaluates them fairly. | People, HR teams, and agents need an **explainable, auditable standard** of tasks, skills, and market evidence — not a black box. |
| **Two-Sided Authenticity Crisis** | Checkr and hiring-market reports cite **31%** of hiring managers encountering fake identities, **35%** facing proxy interviewees, and **38.5%** of technical candidates flagging AI cheating. | Hiring integrity must be **symmetric**: verifying real employer demand *and* verifiable human capability. |
| **Structural Role Churn (WEF 2025)** | *WEF Future of Jobs Report 2025* (1,000+ employers, 14M+ workers, 55 economies, to 2030): **22%** of jobs face structural disruption (**170M** created, **92M** displaced, **+78M** net). **~40% (39%)** of core skills shift by 2030; **63%** of employers cite skills gaps as their top barrier. | Static resumes optimize for yesterday's job title. People need continuous **role-trajectory navigation** and mindset retraining. |
| **Skills-First Transition (OECD / ILO)** | Roughly **70%** of employers declare a shift toward skills-first hiring; degree requirements in AI postings fell **15–23%**. OECD (*A Skills-First Labour Market*) recommends modular task-based signals; ILO finds **~1 in 4 workers** face high GenAI exposure, where **outcomes depend on task redesign**, not exposure headlines alone. | The protocol centers on **Tasks ↔ Skills ↔ Roles (`O*NET-SOC` ↔ `ESCO`) ↔ Market Trajectories** (`OLMSP-2`). |

---

## 2. Existing Global Standards & OLMSP's White Space

OLMSP **never reinvents existing taxonomies or competes with open job-posting schemas**. It connects them by filling the missing **market-signals & verification layer**:

| Existing Layer / Initiative | What It Already Covers | What It Lacks (OLMSP's White Space) |
| :--- | :--- | :--- |
| **`O*NET-SOC`, `ESCO`, `Open Skills Network (OSN)`, `Credential Engine (CTDL)`** | Static taxonomies of occupations, skills, degrees, and credentials. | Live demand/contraction signals, posting freshness, and role trajectories. |
| **`HR Open Standards (TCP / LER-RS)`, `JSON Resume`, `T3 Innovation Network`, `Velocity Network`** | Candidate profiles, resumes, Open Badges v3, and W3C Verifiable Credentials. | Real-time employer hiring reality, sector stress, and macro evidence. |
| **`Schema.org JobPosting`, `JEDx`** | Structured markup and API schemas for individual job postings. | Cross-platform deduplication, ghost-job risk flags, and industry context. |
| **`Open Talent Protocol (OTP)` + `Open Job Protocol (OJP)`** | Emerging open JSON schemas for candidate (`OTP`) and job (`OJP`) objects. | Macro anchors (`BLS`/`Eurostat`/`OECD`/`WARN`), role trajectories, and independent employer momentum. |
| **`Open Career Index`** (GitHub / Hugging Face) | Open aggregation of **1.26M+** direct ATS postings (`Greenhouse`, `Lever`, `Ashby`, `Workday`). | Unified trust protocol, `[C#]`-cited analysis, `O*NET ↔ ESCO` crosswalk, and community governance. |
| **AI Hiring Audits & Compliance Kits** (`NYC Local Law 144`, `Colorado SB 26-189`) | Point scripts for bias audits and ghost-job checks. | A single interoperable contract connecting candidates, HR/ATS, and AI agents. |

OLMSP unites **four elements** inside one neutral contract:

1. **Macro reality & role trajectories** (`BLS`, `Eurostat`, `OECD`, `ILOSTAT`, `WARN` → contracting / transforming / expanding with `sample_size` and `inputs_hash`).
2. **Symmetric hiring-trust verification** (source provenance, posting age, deduplication, and `fresh` / `aging` / `stale_suspect` flags).
3. **Task-and-skills bridge above job titles** (`O*NET-SOC 2019 ↔ ESCO` crosswalk + AI task exposure).
4. **Machine-readable AI-agent contract** (`JSON Schema` + `OpenAPI` + `MCP`) layered cleanly *on top of* `Schema.org`, `JEDx`, `HR Open TCP`, and `OTP/OJP`.

---

## 3. Why OLMSP ≠ LabourLens (and the 3-Repository Architecture)

Open standards succeed when they stay **neutral** — just as **MCP** outlived single chat clients, **OpenAPI** stayed broader than any vendor, **Schema.org** united competing search engines, and **OAuth/OIDC** remained vendor-independent. Job boards, ATS vendors, universities, and AI agents adopt a neutral protocol, not a competitor's product name.

- **OLMSP** is the neutral standard.
- **LabourLens** ([career.artanovskaya.com](https://career.artanovskaya.com/)) is **Reference Implementation #1** — keeping its proprietary core and protected Source Registry closed while publishing open interoperability contracts.
- **ARTANOVSKAYA** ([www.artanovskaya.com](https://www.artanovskaya.com/)) is the educational steward helping humans retrain their thinking, build ventures, and form alliances for the new market.

### Open-Standard / Closed-Core GitHub Architecture

```text
1. OPEN STANDARD SPEC REPO (github.com/OLMSP/OLMSP · docs: olmsp.artanovskaya.com)
   • Docusaurus docs portal live; Apache-2.0 / CC-BY-4.0 v0.1 spec authoring
   • JSON Schemas, OpenAPI/MCP contracts, conformance tests & RFC process
   • Interoperability maps: Schema.org, JEDx, HR Open TCP, OTP/OJP, O*NET <-> ESCO
   • Symmetric anti-ghost-job & anti-spam checklists (zero closed product code)
                              │
        ┌─────────────────────┴─────────────────────┐
        ▼                                           ▼
2. PUBLIC LABOURLENS DOCS & GOVERNANCE      3. CLOSED CORE PRODUCT REPO (private)
   (this repo: labourlens.artanovskaya.com)           (career.artanovskaya.com)
   • Docs-First SSoT for LabourLens            • Protected Source Registry
   • AI Agent Protocol & Discourse rules       • Universal connector pipelines (CON-*)
   • Public Roadmap & EN/RU parity             • Scoring, deduplication, OIDC auth
                              │
                              ▼ (optional Phase 2)
4. LIGHTWEIGHT OPEN VALIDATOR / SDK REPO (MIT / Apache-2.0)
   • CLI/TS/Python OLMSP conformance checker for HR, ATS & AI agents
```

The independent **`OLMSP/OLMSP`** repository and **`https://olmsp.artanovskaya.com/`** Docusaurus site are now initialized to author **`OLMSP v0.1`** specs separately from LabourLens product documentation. *(Note: ensure the GitHub repository visibility is switched to Public before the `v0.1` open-community announcement.)*

---

## 4. Global Platforms Map (LinkedIn Is One Peer, Never the Whole Market)

OLMSP and LabourLens operate **above** individual platforms. Execution happens across the global hiring ecosystem:

- **Global Job Boards & Professional Networks:** `Indeed`, `LinkedIn`, `Glassdoor`, `StepStone` (Europe/DACH/Benelux), `Seek` (APAC), `Naukri` (India/South Asia), `Bayt` (MENA), and national **Public Employment Services (PES)**.
- **Employer ATS & Direct Career Sites:** `Workday`, `Greenhouse`, `Lever`, `Ashby`, and direct corporate career portals (always respecting platform Terms of Service and access permissions).
- **Compatibility Taxonomies & Schemas:** `O*NET-SOC 2019`, `ESCO`, `Open Skills Network`, `Credential Engine (CTDL)`, `Schema.org JobPosting`, `JEDx`, `HR Open Standards (TCP)`, `OTP/OJP`, and `LERs`.

---

## 5. Two-Sided Architecture: People, HR/ATS & AI Agents

| Audience | What Old Keyword Search Forces | What OLMSP + LabourLens Enables |
| :--- | :--- | :--- |
| **People & Professionals** *(Junior to C-Level)* | Mass-applying with yesterday's resume into saturated or contracting titles. | Check sector/role trajectory *first*, map transferable tasks (`O*NET ↔ ESCO`), verify employer momentum & freshness, then apply selectively, reskill, or launch a venture via [ARTANOVSKAYA](https://www.artanovskaya.com/). |
| **HR, Employers, Universities & ATS Teams** | Filtering AI-generated resume floods and losing candidate trust via opaque screens and stale ads. | Anchor workforce plans to official macro signals (`BLS`, `Eurostat`, `OECD`), publish verified task-first roles, eliminate ghost-job drift, and prepare transparent AI governance aligned with `NYC Local Law 144` / `Colorado SB 26-189`. |
| **Autonomous AI Agents (MCP / API)** | Hallucinating market trends from undated blog posts and scraping fragile HTML. | Read `/agent-manifest.json` + `/llms.txt`, query 13 read-only MCP tools with `[C#]` citations, verify employer/role signals deterministically, and support Discourse governance idempotently. |

---

## 6. Two-Sided 7-Day Career & Hiring Triage Protocol

Whether you are **planning a personal pivot** or **calibrating an employer hiring plan**:

- **Day 1 — Macro Reality Check:** Open [Market Indices](/guide/indices) and [Country Intelligence](/guide/countries). Check whether your target market is contracting, transforming, or expanding across 30/90/365-day windows.
- **Day 2 — Sector Stress vs Expansion:** Inspect [Industry Intelligence](/guide/industries) and the latest [Weekly Research Reports](/guide/research-reports) for `[C#]`-cited policy, investment, and AI-automation shifts.
- **Day 3 — Role & Task Audit:** Review [Profession Intelligence](/guide/professions) (`O*NET-SOC 2019`). Separate shrinking routine tasks from resilient human/agentic tasks (preparing for the `O*NET ↔ ESCO` crosswalk in `OLMSP-2`).
- **Day 4 — Employer Verification:** Check target companies in the [Company Tracker](/guide/companies) for hiring, layoff, and RTO signals before committing weeks to applications or agency retainers.
- **Day 5 — Cross-Platform Reality Scan:** Compare **direct ATS career portals** (`Workday`, `Greenhouse`, `Lever`, `Ashby`) against major boards (`Indeed`, `LinkedIn`, `Glassdoor`, `StepStone`, `Seek`, `Naukri`, `Bayt`, national PES) to spot stale duplicates vs fresh direct roles.
- **Day 6 — Mindset, Reskill or Venture Move:** Align your next 90-day experiment with [ARTANOVSKAYA](https://www.artanovskaya.com/) (capability shift, project portfolio, independent venture) or HR skills-first role redesign.
- **Day 7 — Share Proof & Form Alliances:** Share `[C#]`-cited takeaways across any channel (newsletters, Slack, X, Telegram, LinkedIn, research memos) and join peer alliances, RFCs, or source audits on [ARTANOVSKAYA Community](https://community.artanovskaya.com).

---

## Related Specifications & Tracks

- **OLMSP Official Home:** [olmsp.artanovskaya.com](https://olmsp.artanovskaya.com/) · [github.com/OLMSP/OLMSP](https://github.com/OLMSP/OLMSP) *(independent spec repo & Docusaurus portal)*
- **Roadmap Tracks:** `OLMSP-1` (Hiring Signal Verification) · `OLMSP-2` (`O*NET ↔ ESCO` Crosswalk) · `OLMSP-3` (`OLMSP/OLMSP` & Interop Bridge) · `OLMSP-4` (Symmetric Hiring Integrity Charter) · `STD-1..STD-4` — see [Public Roadmap](/guide/roadmap).
- **For AI Agents & Developers:** [AI Agent Protocol & Discourse Blueprint](/guide/agent-protocol) · [Public MCP Guide](/developers/mcp-guide) · [Data API](/developers/data-api) · [RSS, Markdown & Exports](/developers/exports).
- **Methodology & Governance:** [Constitution & Governance](/guide/governance) · [How Our Data Works](/guide/how-data-works) · [Source Intake Rubric](/guide/source-rubric) · [Core Engine & Connectors](/guide/ingestion-architecture).
