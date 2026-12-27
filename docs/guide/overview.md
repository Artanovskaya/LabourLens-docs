---
description: "Learn what LabourLens by Artanovskaya is, how it curates global labour-market intelligence across 150+ feeds, and how readers, teams, and AI builders use it."
---

# What Is LabourLens?

**LabourLens** is the Global Labour Market Intelligence Platform by **Artanovskaya**.

> *Understand the world of work. Discover what comes next.*

It continuously gathers curated public workforce publications across 14 jurisdictions, scores and deduplicates them against transparent standards, organizes them into directional market indices and structured dossiers, and synthesizes citation-verified weekly reports.

---

## 1. What Is LabourLens?

LabourLens is an open, evidence-backed intelligence layer for everyone who makes decisions about careers, hiring, teams, policy, or workforce research.

Instead of forcing you to stitch together scattered news alerts, delayed government PDFs, and anecdotal social feeds, LabourLens brings those signals into one structured workspace where every score, trend, and report traces back to verifiable public sources.

---

## 2. Why Does It Exist?

Labour-market information is **not scarce** — it is **fragmented, incompatible, and uncontextualized**:

- **Official statistics lag:** Releases from agencies like BLS, Eurostat, and ILO are authoritative, but they arrive weeks or months after shifts begin on the ground.
- **News creates hype without proof:** Headlines amplify isolated announcements without deduplicating syndicated repeats, grading source quality, or measuring baseline volume.
- **Job boards do not show macro direction:** Open listings show active demand *today*, not the policy changes, RTO mandates, layoff pressures, or skill shifts that determine whether those roles will exist next quarter.

LabourLens bridges that gap by turning daily public signals into comparable, reproducible indicators and concise briefings.

---

## 3. What Is LabourLens NOT?

Understanding the boundaries of the platform helps you use its signals responsibly:

- **Not a job board** — LabourLens does not host job applications or operate as a recruiting marketplace.
- **Not an ATS or candidate screener** — It never evaluates, scores, or ranks individual job applicants.
- **Not worker surveillance** — It tracks public macro, company, sector, and policy signals, never private employee activity.
- **Not legal, tax, or immigration advice** — Regulatory summaries are informational only; consult qualified counsel for employment, tax, or visa decisions.
- **Not a guaranteed salary predictor** — Compensation signals reflect directional reporting in tracked sources, not binding pay benchmarks or offers.
- **Not a paywalled SaaS** — Core intelligence, reports, indices, and public feeds are not locked behind paid subscriptions.

---

## 4. Why Is It 100% Free — and How Is It Funded?

LabourLens provides **free public access** without subscriptions, paywalls, or paid API tiers. Technical rate limits exist only to protect infrastructure availability and fair use for everyone.

Sustainable funding comes from three transparent channels:

1. **Artanovskaya** — Core product engineering, infrastructure, and editorial stewardship.
2. **Optional transparent promotional placements** — Clearly labeled placements governed by strict editorial independence (see the [Advertising & Editorial Independence Policy](/guide/advertising-policy)).
3. **Future grants and research partnerships** — Institutional collaborations that strengthen open labour-market data.

We **never** sell personal user data and **never** allow sponsors or advertisers to influence source scores, market indices, company trackers, or editorial conclusions.

---

## 5. Two Layers on One Evidence Base

LabourLens intentionally serves two audiences on top of the same verified dataset:

| Layer | Built For | What It Emphasizes |
| --- | --- | --- |
| **Accessible Layer** | Specialists, job seekers, HR leaders, executives, LinkedIn community | Clear visual pulse (`IntelligenceHero`), plain-language **Editorial Briefings**, **Workforce Trend Cloud**, **Research Reports**, and 1-click **LinkedIn Share Kit**. |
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
| `/reports` | Research Reports | Grounded weekly analytical briefs with clickable `[C#]` citations, methodology, limitations, 1200×630 Open Graph cards, and the **LinkedIn Share Kit**. |
| `/items/:id` | Item & Editorial Briefing | Individual curated source view paired with structured **Editorial Briefings** and LinkedIn sharing controls. |
| `/developers` *(under `/more → Tools`)* | Data API & Developer Portal | Documentation and access overview for JSON endpoints (`/api/data/v1/*`) with RPM sliding windows and fair-use monthly UTC quotas. |

---

## Public Access vs Optional Personalization

- **No login required:** All public intelligence surfaces, reports, and methodology pages are open to everyone.
- **Optional sign-in (`Logto OIDC`):** Unlocks personal saved/read synchronization across desktop and mobile devices.
- **Community input (`/feedback`):** Readers and contributors can propose high-signal sources or report data corrections directly via `/feedback`.

::: tip Next steps
- New to the platform? Walk through the key views in [Getting Started in 5 Minutes](/guide/getting-started).
- Comparing tools? See [Why Choose LabourLens?](/guide/why-labourlens).
- Looking for practical workflows? Explore [Role Playbooks & Use Cases](/guide/use-cases).
:::
