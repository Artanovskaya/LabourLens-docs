# LabourLens Overview

**LabourLens** by Artanovskaya is an evidence-backed labour-market intelligence platform designed for HR leaders, recruiters, executives, analysts, and the LinkedIn community.

It aggregates curated public workforce publications, organizes them into directional market indices and structured dossiers, and synthesizes citation-verified weekly reports.

---

## What LabourLens Is — and Is Not

Understanding the scope of the platform helps you use its signals responsibly.

**What LabourLens IS:**
- A **directional intelligence layer** built on curated, scored public sources across 14 jurisdictions.
- A **citation-first research workspace** where indices, company trackers, and weekly reports link back to verifiable public items.
- An **open public resource** with free browsing, shareable LinkedIn briefings, and structured API/MCP access.

**What LabourLens is NOT:**
- **Not a job board** — LabourLens does not host individual job applications or act as a recruiting marketplace.
- **Not legal or HR compliance advice** — Regulatory summaries are informational only; always consult qualified counsel for employment law decisions.
- **Not a guaranteed salary prediction engine** — Compensation signals reflect directional reporting in tracked sources, not binding pay benchmarks.
- **Not a replacement for official government statistics** — Media-signal indices complement, rather than replace, releases from agencies such as BLS, Eurostat, and ONS.

---

## The Two-Layer Approach

LabourLens intentionally serves two audiences on top of the same verified evidence base:

| Layer | Built For | What It Emphasizes |
| --- | --- | --- |
| **Accessible Layer** | Readers, HR leaders, executives, LinkedIn community | Clear visual pulse (`IntelligenceHero`), plain-language **Editorial Briefings**, **Workforce Trend Cloud**, **Research Reports**, and 1-click **LinkedIn Share Kit**. |
| **Professional Layer** | Analysts, researchers, developers, AI builders | Rolling `0–100` index scores with `delta_7d` and `sample_size`, SHA-256 `inputs_hash` snapshots, clickable `[C#]` citations, authenticated **Data API** (`/api/data/v1/*`), public **MCP** (`/api/mcp`), and JSON/Markdown/RSS exports. |

---

## Public Surfaces

All public intelligence surfaces are accessible without logging in:

| Route | Surface | Purpose |
| --- | --- | --- |
| `/` | Intelligence Homepage | Interactive `IntelligenceHero` with live 4-index pulse, sticky `TopHeader` (`Search Ctrl+K`, theme toggle, `EN / RU / 中文`, optional `Sign in`), and the `/more` hub. |
| `/hot` | Workforce Trend Cloud | Zero-LLM deterministic keyword/term cloud over `7d` and `30d` windows grouped by Skills & AI, Roles, Companies, and Policy. |
| `/indices` | Market Indices | Hourly rolling `0–100` directional indicators (`hiring-momentum`, `layoff-pressure`, `remote-rto-friction`, `ai-skills-shift`) with `7d` deltas and sample sizes. |
| `/countries` | Country Intelligence | Hiring, policy, compensation, and layoff signal dossiers across 14 jurisdictions (`US`, `GB`, `EU`, `DE`, `FR`, `CA`, `AU`, `JP`, `IN`, `SG`, `EG`, `AE`, `SA`, `GLOBAL`). |
| `/industries` | Industry Intelligence | Sector-level hiring, layoff, and compensation signal dashboards. |
| `/companies` | Company Tracker | Deterministic employer leaderboard tracking **Hiring**, **Layoffs**, **RTO**, and **Skills** signals. |
| `/professions` | Profession Intelligence | Role-level signal dossiers covering AI adoption, skill shifts, and workforce demand. |
| `/reports` | Research Reports | Grounded weekly analytical briefs with clickable `[C#]` citations, methodology, limitations, 1200×630 Open Graph cards, and the **LinkedIn Share Kit**. |
| `/items/:id` | Item & Editorial Briefing | Individual curated source view paired with structured **Editorial Briefings** and LinkedIn sharing controls. |
| `/developers` *(under `/more → Tools`)* | Data API & Developer Portal | Documentation and access overview for authenticated JSON endpoints (`/api/data/v1/*`) with RPM sliding windows and atomic monthly UTC quotas. |

---

## Public Access vs Optional Personalization

- **No login required:** All public intelligence surfaces, reports, and methodology pages are open to everyone.
- **Optional sign-in (`Logto OIDC`):** Unlocks personal saved/read synchronization across desktop and mobile devices.
- **Community input (`/feedback`):** Readers and contributors can propose high-signal sources or report data corrections directly via `/feedback`.

::: tip First time here?
Walk through all key views step by step in [Getting Started in 5 Minutes](/guide/getting-started).
:::
