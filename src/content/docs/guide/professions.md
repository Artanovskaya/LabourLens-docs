---
title: Profession Intelligence
description: Profession Intelligence mapped to 24 official O*NET-SOC 2019
  occupations showing AI adoption, skill shifts, hiring signals, and shareable
  role briefings.
---

**Profession Intelligence** (`/professions` and `/professions/:slug`) connects live labour-market news to standardized occupations anchored to official **O\*NET-SOC 2019** codes. This lets hiring managers, career advisors, educators, and L&D leaders track how hiring demand, AI disruption, and policy changes affect specific roles—without relying on ambiguous job titles.

---

## Why O\*NET-SOC 2019?

Using an official occupation taxonomy gives LabourLens a stable backbone:

- **Cross-source consistency:** Articles mentioning "backend engineer", "full-stack dev", or "coding talent" map cleanly to one occupation (`15-1252.00`).
- **Bilingual continuity:** Every profile carries both English and Russian display titles aligned to the same occupation key.
- **Future extensibility:** Full O\*NET / ESCO competency frameworks and regional wage datasets can be layered onto the exact same occupation slugs and SOC codes without breaking URLs or API contracts.

---

## The 24 Tracked Occupation Profiles

LabourLens seeds **24 standardized O\*NET-SOC 2019 profiles** spanning technology, product, HR, finance, healthcare, legal, consulting, operations, commercial, manufacturing, energy, and education:

| Role Family | Occupation Title | O\*NET-SOC 2019 | Slug |
| :--- | :--- | :--- | :--- |
| Technology & AI | Software Developer | `15-1252.00` | `software-developer` |
| Technology & AI | AI & ML Engineer | `15-2051.00` | `ai-ml-engineer` |
| Technology & AI | Cybersecurity Analyst | `15-1212.00` | `cybersecurity-analyst` |
| Technology & AI | Data Analyst & BI | `15-2051.01` | `data-analyst` |
| Technology & AI | Product Manager | `15-1299.09` | `product-manager` |
| Technology & AI | Cloud & DevOps Engineer | `15-1244.00` | `devops-cloud-engineer` |
| HR & Recruiting | HR Manager & People Lead | `11-3121.00` | `hr-manager` |
| HR & Recruiting | Recruiter & Talent Acquisition | `13-1071.00` | `recruiter-talent-acq` |
| HR & Recruiting | Compensation & Benefits | `13-1141.00` | `compensation-benefits` |
| HR & Recruiting | Learning & Development | `13-1151.00` | `learning-development` |
| Finance & Banking | Financial Analyst | `13-2051.00` | `financial-analyst` |
| Finance & Banking | Accountant & Auditor | `13-2011.00` | `accountant-auditor` |
| Policy & Legal | Employment Counsel & Compliance | `13-1041.00` | `compliance-legal` |
| Consulting | Management Consultant | `13-1111.00` | `management-consultant` |
| Operations | Project & Program Manager | `13-1082.00` | `project-manager` |
| Operations | Operations Manager | `11-1021.00` | `operations-manager` |
| Commercial | Marketing & Growth Lead | `11-2021.00` | `marketing-manager` |
| Commercial | Sales & Account Executive | `41-4011.00` | `sales-executive` |
| Commercial | Customer Success & Support | `43-4051.00` | `customer-success` |
| Manufacturing | Supply Chain & Logistics | `11-3071.00` | `supply-chain-manager` |
| Manufacturing | Manufacturing & Robotics | `17-2112.00` | `manufacturing-tech` |
| Healthcare | Registered Nurse & Clinical | `29-1141.00` | `registered-nurse` |
| Energy | Energy & Climate Engineer | `17-2199.03` | `energy-engineer` |
| Education | Educator & University Faculty | `25-1000.00` | `educator-faculty` |

---

## Endpoints, Filters & Sharing

- **`GET /api/professions` (`/professions`):** Returns all 24 tracked occupations ranked by recent signal count (`7`, `30`, or `90` day window) alongside `scannedArticles` and the latest matching headline.
- **`GET /api/professions/:slug` (`/professions/:slug`):** Returns the occupation dossier with `socCode`, family, description, and up to 40 recent public publications matching that role.
- **`Universal Share Kit`:** Every occupation detail page includes built-in one-click editorial sharing with canonical URLs so HR leaders, researchers, and creators can publish role snapshots across newsletters, Slack, X, Telegram, LinkedIn, or hiring decks.

:::note[Zero-LLM Matching]
Role matching runs deterministically against publication titles, summaries, and tags (zero LLM calls per article). Every article included on a profession page matched explicit role terminology.
:::

---

## What This Measures vs What It Does NOT Measure

| What Profession Intelligence Measures | What Profession Intelligence Does NOT Measure |
| :--- | :--- |
| Frequency of tracked public news mentioning each standardized role | Official employment counts or vacancy rates per SOC code |
| Relative topic momentum across Tech, Product, HR, Finance, Healthcare, Legal, Operations, and Frontline roles | Individual job-board openings or live salary bands |
| Traceable links from occupation profiles to verified source articles | Full task-level O\*NET / ESCO competency inventories (future extension) |

:::caution[Future Wage & Competency Layers (`OLMSP-2`)]
Full `O*NET-SOC 2019 ↔ ESCO` skills crosswalks, bulk competency imports, and regional salary time series are planned open-protocol extensions (`OLMSP-2`) built on top of these same 24 occupation keys.
:::

---

## Related Guides

- [OLMSP Open Protocol](/guide/olmsp-standard) — use profession signals with the two-sided signal protocol and 7-Day Career Triage
- [Product Roadmap (`NAV-1`..`NAV-4`, `OLMSP-2`)](/guide/roadmap) — Role Lifecycle Signals, `O*NET-SOC ↔ ESCO` crosswalk, AI-Agent Impact Panels, and Adjacent Pivot Pathways
- [Industry Intelligence](/guide/industries) — compare sectors employing these roles
- [Glossary & FAQ](/guide/glossary) — plain-language explanation of *O\*NET-SOC 2019*, *Skills-First Crosswalk*, and *Role Lifecycle Trajectory*
- [Editorial Briefings & Trend Cloud](/guide/briefings) — follow fast-moving role keywords on `/hot`
