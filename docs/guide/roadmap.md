---
description: "Transparent LabourLens public product roadmap tracking live capabilities, near-term releases, long-term vision, and how community nominations shape priorities."
---

# Product Roadmap

`Synced App Commit: df53126` · Community Guide: [Contributing & Usage](/guide/community)

LabourLens is a public labour-market intelligence platform built in transparent, quality-gated releases. This roadmap tracks what is **live today**, what we are building **next**, and our **long-term vision** for readers, HR leaders, analysts, and researchers.

---

## 1. Live Today (`DONE`)

### Intelligence Dossiers
| Capability | What It Delivers for Readers | Status | Learn More |
|---|---|---|---|
| **Country Briefings** | Live coverage across **14 jurisdictions** (including MENA: Egypt, UAE, Saudi Arabia), highlighting regional policy, hiring, and workforce trends. | `DONE` | [Country Intelligence](/guide/countries) |
| **Industry Dossiers** | Sector views across **8 core industries** tracking 7-day signal velocity plus Hiring, Layoffs, and RTO shifts. | `DONE` | [Industry Intelligence](/guide/industries) |
| **Profession Briefings** | Role-level intelligence mapped to **24 official O*NET-SOC 2019 occupations** with shareable briefing pages. | `DONE` | [Profession Intelligence](/guide/professions) |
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
| **Research Reports** | Multi-source synthesis reports with clickable **`[C#]` primary-source citations**, **1200×630 OG cards**, and a LinkedIn Share Kit. | `DONE` | [Research Reports](/guide/research-reports) |
| **Workforce Trend Cloud** | Live topic momentum view on `/hot` helping readers spot rising workforce themes at a glance. | `DONE` | [Briefings & Trends](/guide/briefings) |
| **Verified Source Network** | **150+ verified RSS/Atom feeds** spanning official institutions, research bodies, and quality news publications. | `DONE` | [Source Rubric](/guide/source-rubric) |

### Public API, 13-Tool MCP & Exports
| Capability | What It Delivers for Readers | Status | Learn More |
|---|---|---|---|
| **Read-Only MCP Server** | Public MCP endpoint exposing **13 read-only tools** so AI assistants can search signals, read briefings, and query dossiers directly. | `DONE` | [MCP Server Guide](/developers/mcp-guide) |
| **Structured Data API** | Public `GET /api/v1/*` and authenticated `/api/data/v1/*` JSON endpoints for researchers, dashboards, and automation workflows. | `DONE` | [Data API](/developers/data-api) |
| **Open Exports & AI Discovery** | Clean **Markdown** exports, **RSS feeds** (`/feed.xml` and `/feed/*.xml`), expanded **`sitemap.xml`**, and English-primary **`llms.txt`**. | `DONE` | [Exports](/developers/exports) |

### Optional Logto Sync & Editorial Independence
| Capability | What It Delivers for Readers | Status | Learn More |
|---|---|---|---|
| **Optional Reader Sync** | Optional **Logto sign-in** to sync starred and read stories across devices — browsing remains 100% open without an account. | `DONE` | [Getting Started](/guide/getting-started) |
| **Multilingual UI & Themes** | Full **3-language interface** (`EN`, `RU`, `中文`) with Light and Dark themes for comfortable reading. | `DONE` | [Overview](/guide/overview) |
| **Editorial Firewall & Promo Slots** | Single optional sidebar promo card (up to 5 slots, **10-second rotation**, disabled by default) strictly separated from editorial scores and citations. | `DONE` | [Advertising Policy](/guide/advertising-policy) |
| **Transparency & Community** | Public `/changelog`, protected [`/feedback`](https://career.artanovskaya.com/feedback) form, EN/RU glossary & FAQ, and bilingual EN/RU docs with localized search and dynamic SEO/OG cards. | `DONE` | [Community](/guide/community) |

---

## 2. In Progress & Near-Term (`IN_PROGRESS` / `PLANNED`)

| Track | Feature | User Outcome | Status |
|---|---|---|---|
| **Wave 3** | **Enhanced country & industry verification** | Higher precision when tagging multi-region and cross-sector stories beyond deterministic rules and source metadata. | `PARTIAL` |
| **Platform** | **Production readiness & standalone hosting** | Streamlined standalone deployment and repository hygiene for long-term independent maintenance. | `IN_PROGRESS` |
| **T-3** | **Shareable OG cards for Countries & Industries** | Unified `1200×630` Open Graph previews and LinkedIn Share Kit on every country and industry dossier. | `PLANNED` |
| **T-4** | **Automated social distribution feeds** | Lightweight webhook/feed output for published summaries so external social tools can share updates automatically. | `PLANNED` |
| **D-EXP** | **Tabular `CSV / Excel / PDF` exports** | One-click spreadsheet and PDF downloads for reports and indices with embedded methodology and data-version notes. | `PLANNED` |
| **D-WAGE** | **Compensation & salary bands** | Structured pay ranges layered onto profession dossiers, clearly separating official wage data from job-post ranges. | `PLANNED` |
| **D-SUB** | **Change alerts & saved comparisons** | Reader subscriptions by country, profession, company, or skill plus saved side-by-side comparisons. | `PLANNED` |
| **D-ASK** | **Public web AI researcher UI** | Natural-language Q&A experience directly on the site, powered by the live **13-tool read-only MCP server**. | `PLANNED` |
| **D-LANG** | **Arabic (`AR`) + `ES / DE / FR` expansion** | Broader regional UI support (starting with Arabic for MENA) plus multilingual feed normalization. | `PLANNED` |
| **D-LAW** | **Country labour-law reference cards** | Concise statutory-norm vs. practice cards inside country dossiers with effective dates and non-legal disclaimers. | `PLANNED` |

---

## 3. Long-Term Vision (`DEFERRED`)

| Track | Vision Item | Why It Matters | Status |
|---|---|---|---|
| **D-SPACE** | **Collaborative spaces** | Dedicated *Business*, *Research*, and *Education & Policy* workspaces for teams curating briefings together. | `DEFERRED` |
| **D-AI-MATRIX** | **Task-level AI impact matrix** | Task-by-task mapping of automation vs. augmentation vs. growing demand, paired with a multi-factor country hiring comparator. | `DEFERRED` |
| **Coverage** | **Broader non-tech sector coverage** | Deeper signal coverage across healthcare, manufacturing, logistics, hospitality, skilled trades, and public-sector workforces. | `DEFERRED` |

---

## 4. How to Shape the Roadmap

LabourLens grows around real reader workflows:
- **Nominate a source** using the [Source Intake Rubric](/guide/source-rubric) and submit it via [`/feedback`](https://career.artanovskaya.com/feedback).
- **Explore practical workflows** in [Use Cases](/guide/use-cases) and [Why LabourLens](/guide/why-labourlens).
- **Report corrections or request exports** anytime through the [Community & Contributing](/guide/community) guide.
