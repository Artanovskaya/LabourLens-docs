# LabourLens Overview

**LabourLens** by Artanovskaya is an evidence-backed labour-market intelligence platform designed for HR leaders, recruiters, executives, analysts, and the LinkedIn community.

---

## Core Intelligence Surfaces

- **Intelligence Homepage (`/`) & Top Bar:** Interactive `IntelligenceHero` with live 4-index pulse, sticky `TopHeader` (`Search Ctrl+K`, theme toggle, `EN / RU / 中文` switcher, and optional Logto `Sign in`), and clean 4-group `/more` hub.
- **News, Trends & Briefings (`/`, `/hot`, `/all`, `/topics`, `/items/:id`):** Curated workforce, hiring, layoff, compensation, and regulatory updates clustered into stories, paired with the zero-LLM **Workforce Trend Cloud** (`/hot`), **Editorial Briefings** (`/items/:id`), and **LinkedIn Share Kit**.
- **Market Indices (`/indices`):** Hourly rolling 0–100 directional indicators computed from tracked labour-market publications.
- **Country Intelligence (`/countries`):** Hiring, policy, compensation, and layoff signal dossiers across 14 tracked jurisdictions (`US`, `GB`, `EU`, `DE`, `FR`, `CA`, `AU`, `JP`, `IN`, `SG`, `EG`, `AE`, `SA`, `GLOBAL`).
- **Industry Intelligence (`/industries`):** Sector-level hiring, layoff, and compensation signal dashboards.
- **Company Tracker (`/companies`):** Deterministic employer leaderboard tracking **Hiring**, **Layoffs**, **RTO**, and **Skills** signals.
- **Research Reports (`/reports`):** Grounded weekly analytical briefs with clickable `[C#]` citations, methodology, limitations, dynamic 1200×630 Open Graph cards, and the **LinkedIn Share Kit**.
- **Data API (`/developers`, linked under `/more → Tools`):** Authenticated JSON endpoints (`/api/data/v1/*`) with RPM sliding windows and atomic monthly UTC quotas.

---

## Public Access vs Personalization

- All public intelligence surfaces, reports, and methodology pages require no login.
- Optional sign-in (`Logto OIDC`) unlocks personal saved/read synchronization across devices.
- Community members can propose sources or report data corrections via `/feedback`.
