---
title: What Is LabourLens?
description: "What LabourLens by Artanovskaya is: a free, community-governed
  AI-era career, profession, and industry navigator powered by 150+ vetted
  feeds, macro anchors, MCP, and API."
---

**LabourLens** ([career.artanovskaya.com](https://career.artanovskaya.com/)) is **Reference Implementation #1** of **`OLMSP` (*Open Labour Market Signals Protocol*)** — a free, **community-governed market intelligence and career/hiring navigation platform** created by **Daria Artanovskaya** and steered by the **ARTANOVSKAYA Community** ([community.artanovskaya.com](https://community.artanovskaya.com)).

> *Three distinct layers: **OLMSP** (neutral open standard) → **LabourLens** (Reference Implementation #1) → **ARTANOVSKAYA** (mindset retraining, reskilling & ventures).*

It continuously gathers curated public workforce publications across 14 jurisdictions, scores and deduplicates them against transparent standards, organizes them into directional market indices and structured dossiers, and synthesizes citation-verified weekly reports.

---

## 1. What Is LabourLens?

LabourLens is an open, evidence-backed **profession and industry compass for the AI-agent era** — built for specialists across junior, mid, senior, and executive levels, as well as HR leaders, founders, and researchers.

Instead of applying blindly based on yesterday's resume or stitching together scattered news alerts and delayed PDFs, LabourLens brings verifiable signals into one structured workspace where every score, trend, and report traces back to primary public sources (`[C#]`).

---

## 2. Why Does It Exist?

In the era of AI agents, **traditional job search operates in the rearview mirror**:

- **Job boards and legacy ATS pipelines reinforce the past:** Major job boards (`Indeed`, `LinkedIn`, `Glassdoor`, `StepStone`, `Seek`, `Naukri`, `Bayt`) and ATS filters (`Workday`, `Greenhouse`, `Lever`, `Ashby`) match *previous titles and past resumes* — while ghost jobs and AI auto-apply floods erode trust for both candidates and employers.
- **Official statistics lag:** Releases from agencies like BLS, Eurostat, and ILO are authoritative, but they arrive weeks or months after shifts begin on the ground.
- **News creates hype without proof:** Headlines amplify isolated announcements without deduplicating syndicated repeats, grading source quality, or measuring baseline volume.

LabourLens bridges that gap on top of **`OLMSP`** so people, HR/ATS teams, and AI agents see where roles are **contracting**, **transforming**, or **expanding** *before* investing months into dead-end applications — paired with mindset retraining, coaching, venture building, and personal-brand growth at [ARTANOVSKAYA](https://www.artanovskaya.com/) and peer alliances at [ARTANOVSKAYA Community](https://community.artanovskaya.com).

---

## 3. What Is LabourLens NOT?

Understanding the boundaries of the platform helps you use its signals responsibly:

- **Not a job board or ATS replacement** — LabourLens does not host job applications or replace applicant-tracking pipelines; **`OLMSP`** provides the verifiable signals layer *above* them.
- **Not a candidate screener** — It never evaluates, scores, or ranks individual job applicants.
- **Not worker surveillance** — It tracks public macro, company, sector, and policy signals, never private employee activity.
- **Not legal, tax, or immigration advice** — Regulatory summaries are informational only; consult qualified counsel for employment, tax, or visa decisions.
- **Not a guaranteed salary predictor** — Compensation signals reflect directional reporting in tracked sources, not binding pay benchmarks or offers.
- **Not a paywalled SaaS** — Core intelligence, reports, indices, and public feeds are not locked behind paid subscriptions.

---

## 4. Community Governance & Why It Is 100% Free

LabourLens operates as a **Community-Governed Public Good** (see the [Community Constitution & Governance](/guide/governance)): free public access with no subscriptions, paywalls, or paid API tiers. Technical rate limits exist only to protect availability and fair use for everyone.

Sustainable stewardship comes from three transparent pillars:

1. **ARTANOVSKAYA Community Governance ([community.artanovskaya.com](https://community.artanovskaya.com)):** Global community members nominate and audit sources, vote on roadmap priorities, and build peer alliances.
2. **ARTANOVSKAYA Stewardship ([www.artanovskaya.com](https://www.artanovskaya.com/)):** Core engineering, infrastructure, and editorial verification — paired with optional education, coaching, and personal-brand programs strictly separated from LabourLens data.
3. **Optional transparent promotional placements & future research grants:** Clearly labeled placements governed by our [Advertising & Editorial Independence Policy](/guide/advertising-policy).

We **never** sell personal user data and **never** allow sponsors or advertisers to influence source scores, market indices, company trackers, or editorial conclusions.

---

## 5. Two Layers on One Evidence Base

LabourLens intentionally serves two audiences on top of the same verified dataset:

| Layer | Built For | What It Emphasizes |
| --- | --- | --- |
| **Accessible Layer** | Specialists, candidates, HR leaders, executives, educators, creators | Clear visual pulse (`IntelligenceHero`), plain-language **Editorial Briefings**, **Workforce Trend Cloud**, **Research Reports**, and 1-click **Universal Share Kit**. |
| **Professional Layer** | Analysts, researchers, developers, AI builders | Rolling `0–100` index scores with `delta_7d` and `sample_size`, SHA-256 `inputs_hash` snapshots, clickable `[C#]` citations, **Data API** (`/api/data/v1/*`), public **MCP** (`/api/mcp`), and JSON/Markdown/RSS exports. |

---

## Public Intelligence Surfaces

All public intelligence surfaces are open without signing in:

| Route | Surface | Purpose |
| --- | --- | --- |
| `/` | Intelligence Homepage | Interactive `IntelligenceHero` with live 4-index pulse, sticky `TopHeader` (`Search Ctrl+K`, theme toggle, `EN / RU / 中文`, optional `Sign in`), and the `/more` hub. |
| `/hot` | Workforce Trend Cloud | Zero-LLM deterministic keyword/term cloud over `7d` and `30d` windows grouped by Skills & AI, Roles, Companies, and Policy. |
| `/indices` | Market Indices | Hourly rolling `0–100` directional indicators (`hiring-momentum`, `layoff-pressure`, `remote-rto-friction`, `ai-skills-shift`) with `7d` deltas and sample sizes. |
| `/countries` | Country Intelligence | Hiring, policy, compensation, and layoff signal dossiers across 14 jurisdictions (`US`, `GB`, `EU`, `DE`, `FR`, `CA`, `AU`, `JP`, `IN`, `SG`, `EG`, `AE`, `SA`, `GLOBAL`). |
| `/industries` | Industry Intelligence | Sector-level hiring, layoff, and compensation signal dashboards. |
| `/companies` | Company Tracker | Deterministic employer leaderboard tracking **Hiring**, **Layoffs**, **RTO**, and **Skills** signals. |
| `/professions` | Profession Intelligence | Role-level signal dossiers covering AI adoption, skill shifts, and workforce demand. |
| `/reports` | Research Reports | Grounded weekly analytical briefs with clickable `[C#]` citations, methodology, limitations, 1200×630 Open Graph cards, and the **Universal Share Kit**. |
| `/items/:id` | Item & Editorial Briefing | Individual curated source view paired with structured **Editorial Briefings** and cross-platform sharing controls. |
| `/developers` *(under `/more → Tools`)* | Data API & Developer Portal | Documentation and access overview for JSON endpoints (`/api/data/v1/*`) with RPM sliding windows and fair-use monthly UTC quotas. |

---

## Public Access, Community Governance & Support

- **No login required:** All public intelligence surfaces on [career.artanovskaya.com](https://career.artanovskaya.com/) are open to everyone.
- **Optional sign-in (`OIDC`):** Unlocks personal saved/read synchronization across desktop and mobile devices.
- **Open governance & alliances:** Propose sources, vote on roadmap priorities, and join peers on [community.artanovskaya.com](https://community.artanovskaya.com).
- **Quick corrections & support:** Report bugs via [`/feedback`](https://career.artanovskaya.com/feedback), follow updates on [LinkedIn](https://www.linkedin.com/in/artanovskaya/), or contact [support.artanovskaya.com](https://support.artanovskaya.com/).

:::tip[Next steps]
- Read the full open-standard architecture in [OLMSP Open Protocol](/guide/olmsp-standard).
- Walk through all core views in [Getting Started in 5 Minutes](/guide/getting-started).
- Read the [Community Constitution & Governance](/guide/governance) and [Public Roadmap](/guide/roadmap).
:::

**Related Guides:** [Why Choose LabourLens?](/guide/why-labourlens) · [Who It Helps (Playbooks)](/guide/use-cases)
