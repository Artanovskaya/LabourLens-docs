---
title: Industry Intelligence
description: Industry Intelligence across 8 core economic sectors tracking 7-day
  signal velocity, hiring momentum, layoffs, compensation news, and RTO shifts.
---

**Industry Intelligence** (`/industries` and `/industries/:slug`) aggregates labour-market signals across **8 core economic sectors**. It helps operators, analysts, recruiters, and HR leaders compare where hiring demand is accelerating, where layoffs cluster, and where return-to-office mandates are reshaping talent markets.

---

## The Eight Tracked Sectors

| Slug | Sector Name | Sector Group | What It Covers |
| :--- | :--- | :--- | :--- |
| `tech` | Technology & AI | Digital | Software, AI engineering, cloud, cybersecurity, semiconductors, and big-tech workforce shifts |
| `finance` | Finance & Banking | Financial | Banking, fintech, asset management, insurance, and capital-markets hiring and restructuring |
| `healthcare` | Healthcare & Biotech | Life Sciences | Hospitals, pharma, biotech, clinical staffing, and medtech workforce trends |
| `manufacturing` | Manufacturing & Supply Chain | Industrial | Industrial automation, robotics, automotive, aerospace, and logistics employment signals |
| `retail` | Retail & E-Commerce | Consumer | Retail, e-commerce, hospitality, warehouse, and frontline workforce dynamics |
| `energy` | Energy & Climate | Industrial | Renewables, utilities, oil & gas, grid infrastructure, and climate-tech hiring |
| `education` | Education & EdTech | Public & Social | Higher education, schools, academic hiring, reskilling, and edtech platforms |
| `consulting` | Consulting & Professional Services | Business Services | Management consulting, legal, accounting, and professional services headcount trends |

---

## How Signals & Breakdowns Work

Every publicly visible, non-suppressed publication is matched **deterministically** against sector keyword patterns in its title, summary, and tags:

- **Title matches** carry higher confidence (`0.90`) than body/summary/tag matches (`0.75`).
- **Source-tag fallback:** Sources annotated with `industry:<slug>` attach that sector (`0.70` confidence) when article text does not already trigger a match.
- **Multi-sector attribution:** Cross-cutting news (such as AI hiring inside major banks) can legitimately appear in both `tech` and `finance`.

For each sector, the platform computes directional signal counts:

- **`article_count`:** Total distinct public publications tagged to the sector.
- **`signals_7d`:** Distinct publications tagged to the sector within the last **7 days** (recent momentum).
- **Hiring / Layoffs / RTO breakdown:** Count of sector publications matching deterministic keyword rules for:
  - **`hiring_count`:** hiring, recruiting, job openings, new roles, vacancies
  - **`layoff_count`:** layoffs, job cuts, redundancies, dismissals, downsizing, hiring freezes
  - **`rto_count`:** return-to-office, RTO, in-office mandates, hybrid mandates

---

## Public Views & API Endpoints

| View / Endpoint | Purpose | Key Data Returned |
| :--- | :--- | :--- |
| `/industries` / `GET /api/industries` | Sector directory & comparison table | All 8 active sectors with `article_count`, `signals_7d`, `hiring_count`, `layoff_count`, and `rto_count` |
| `/industries/:slug` / `GET /api/industries/:slug` | Sector dossier page | Sector metadata plus up to 30 recent public publications (title, summary, URL, score, timestamp, source name) |

:::note[Deterministic & Reproducible]
Because sector tagging and Hiring/Layoffs/RTO counters run purely with deterministic SQL and pattern rules, every count is fast, repeatable, and free of LLM variance.
:::

---

## What This Measures vs What It Does NOT Measure

| What Industry Intelligence Measures | What Industry Intelligence Does NOT Measure |
| :--- | :--- |
| Publication velocity (`signals_7d`) and directional themes per sector | Official industry payroll totals or BLS/Eurostat sector headcounts |
| Relative balance of Hiring vs Layoffs vs RTO news within a sector | Exact number of jobs added or eliminated by each company |
| Cross-sector signals where technology, regulation, and staffing overlap | Private or unreleased employer restructuring plans |

:::caution[Sector Skew Note]
Fast-news sectors like `tech` and `finance` typically receive denser daily media coverage than `education` or `manufacturing`. Always compare a sector's **7-day trend and internal Hiring/Layoffs ratio** rather than raw article counts across unequal sectors.
:::

---

## Related Guides

- [OLMSP Open Protocol](/guide/olmsp-standard) — combine sector velocity with two-sided market signals and the 7-Day Career Triage
- [Product Roadmap (`NAV-1`..`NAV-4`, `OLMSP-1`..`OLMSP-2`)](/guide/roadmap) — deterministic Industry & Role Lifecycle trajectories and open signal schemas
- [Company Tracker](/guide/companies) — drill down from sectors to individual employer signals
- [Profession Intelligence](/guide/professions) — map sector changes to standardized `O*NET-SOC 2019` roles
- [Country Intelligence](/guide/countries) — examine geographic concentration of workforce signals
