# Product Roadmap

`Synced App Commit: f1eba24` · Governance: [Agent & Roadmap Governance](/developers/docs-governance)

LabourLens is built in staged, verification-gated waves on top of the AIHOT core engine. Every item below is tracked in a **Status Ledger** (`DONE` / `IN_PROGRESS` / `PLANNED` / `DEFERRED`) with its verifying commit SHA.

---

## Status Ledger (Waves 0–4 & LinkedIn Companion)

| Wave / ID | Capability | Status | App Commit | Docs / Notes |
|---|---|---|---|---|
| **Core / Admin MSP** | Service tokens (`/admin/iam/tokens`), L2 `admin_approvals` contract, hash-chained `audit_log` (`/admin/audit`), Admin MCP (`POST /api/admin/mcp`) | `DONE` | `3a9c0dc` | [Admin MSP](/operators/admin-msp), [Admin MCP](/operators/admin-mcp) |
| **Core / Config** | Dynamic DB taxonomy & branding (`config_sets`, `config_versions`), 3-language UI (`EN/RU/中文`), Light/Dark 4-token themes | `DONE` | `e600334` | [Overview](/guide/overview) |
| **Core / Auth** | `logto.io` OIDC sign-in (`/api/auth/oidc/*`, `Sign in` in `TopHeader`, live on `https://career.artanovskaya.com/` via `Artanovskaya Web Support`) | `DONE` | `8175aa0` | Live verified (`enabled: true`, `302` to `27jsxb.logto.app`, `S256`) |
| **Stage 2D / Indices** | `modules/labor-indices/` (`/indices`, hourly 0–100 indices, enriched cards) | `DONE` | `78a57d9` | [Market Indices](/guide/indices) |
| **Stage 2D / Countries** | `modules/country-intelligence/` (`/countries`, 14 jurisdictions incl. MENA `EG`, `AE`, `SA`) | `DONE` | `677fc34` | [Country Intelligence](/guide/countries) |
| **Stage 2D / Industries** | `modules/industry-intelligence/` (`/industries`, `/industries/:slug`, `signals_7d` + `Hiring/Layoffs/RTO`, Postgres regex escape fix) | `DONE` | `16243cc` | [Industry Intelligence](/guide/industries) |
| **Stage 2D / Data API** | `modules/data-api/` (`/api/data/v1/*`, `/admin/data-api`, `/developers` under `/more → Tools`) | `DONE` | `677fc34` | [Data API](/developers/data-api) |
| **Stage 2D / Reports** | `modules/research-reports/` (`/reports`, `[C#]` citations, LLM v2 hardening, 1200×630 OG PNG, Share Kit) | `DONE` | `78a57d9` | [Research Reports](/guide/research-reports) |
| **Wave 0 / Epic 0.1–0.4** | CJK-zero API scanner, `/changelog`, HMAC `/feedback`, `/hot` pipeline, `npm run allure:gate` | `DONE` | `677fc34` | [Local Testing](/developers/local-testing) |
| **Wave 1 / Epic 1.2** | `IntelligenceHero` (fixed `Policy` filter link `→ category=industry`), `HotTopics` strip directly under Hero (`>= 1` entry), `Workplace signals` banner (`→ /companies`), sticky `TopHeader`, 4-group `/more`, EN `/terms` & `/privacy` | `DONE` | `9e36789` | [Overview](/guide/overview) |
| **Wave 1 / Epic 1.3** | Docs portal (`llms.txt`, `llms-full.txt`, SEO, EN+RU parity, `docs:check` gate) | `DONE` | `7a974ef` | [Docs Governance](/developers/docs-governance) |
| **Wave 1 / LI-04** | `modules/editorial-briefing/` (`/items/:id` sidecar briefings + grounded LLM v4) | `DONE` | `63dd526` | [Briefings & Trends](/guide/briefings) |
| **Wave 1 / LI-08** | Bulk source import (`CSV/TSV/;/OPML/JSON`, `dry-run`, `long_tail`, `/admin/sources` 2-row toolbar) | `DONE` | `5614c73` | [Source Rubric](/guide/source-rubric) |
| **Wave 1 / LI-13** | Zero-LLM `WorkforceTrendCloud` on `/hot` (`lg:col-span-12` solo lead, `mt-6`, clean RU labels, hidden `unknown` delta badge) | `DONE` | `0432377` | [Briefings & Trends](/guide/briefings) |
| **Wave 2 / LI-12** | `modules/company-tracker/` (`/companies`, Hiring/Layoffs/RTO & skills, expanded to 50/1500) | `DONE` | `78a57d9` | [Company Tracker](/guide/companies) |
| **Wave 1 / Epic 1.1** | Live RSS/Atom source expansion (`150` verified feeds imported across Waves 1–3; `14/14` countries, `8/8` industries, `1,442+` articles) | `DONE` | `78a57d9` | Live verified (`US:131, GB:101, AE:66, DE:64, SG:30, EG:12, SA:23, FR:17`) |
| **Wave 2 / Epic 2.1** | Dedicated shareable OG/PNG cards (`1200×630` + ETag/304) for `/indices` and `/indices/:slug` | `DONE` | `4061833` | `/og/indices.png` & `/og/indices/:slug.png` |
| **Wave 2 / Epic 2.2** | Executive Briefing Mode (grounded LLM `v4`: `Executive Brief`, `Key Takeaways`, `Deep Dive`, `Impact Analysis`, `Action Checklist`) | `DONE` | `63dd526` | Live verified (`STATUS=ready`, `MODEL=llm_grounded`) |
| **Wave 3 / Epic 3.1** | Official macro data anchors (BLS JOLTS, Eurostat vacancy rate) in `labor-indices` | `DONE` | `4061833` | `GET /api/indices/macro-anchors` (6h cache, graceful fallback) |
| **Wave 3 / Epic 3.2** | Upgraded `country-intelligence` / `industry-intelligence` tagging (deterministic regex `0.85–0.90` + `sources.tags` fallback `0.70–0.75` live; optional LLM verification reserved only for low-confidence review) | `PARTIAL` | `157603c` | Zero-LLM contour live (`14/14` countries, `8/8` industries) |
| **Wave 3 / Promo Slots** | Single rotating sidebar promo card (up to 5 slots, 6s auto-rotate, static when 1, no `Ad` label) + `/admin/promos` CRUD + [Advertising Policy](/guide/advertising-policy) | `DONE` | `f1eba24` | Migrations `0325–0328`, `rel="noopener noreferrer sponsored"`, `enabled=false` default |
| **Wave 4 / PM-23** | Clean cutover to private `artanovskaya/LabourLens` and `Artanovskaya/labourlens-docs` | `IN_PROGRESS` | `101f221` | Hygiene complete; awaiting owner staging sign-off (`PM-08`) |
| **Wave 3 / LI-06a** | `modules/profession-intelligence/` (24 official O*NET-SOC 2019 roles, `/professions`, `/professions/:slug`, Share Kit) | `DONE` | `4061833` | [Profession Intelligence](/guide/professions) |
| **Wave 2 / LI-06b** | `modules/personal-intelligence/` (`starred`/`read` sync via `logto.io` OIDC, `/api/me/state`) | `DONE` | `52a70df` | Live verified (`401` unauth guard, `LOGTO_*` active in Portainer) |

---

## Approved Refinement Plan (Target Audience & User Scenarios)

*Source specification: `docs/Целевая_аудитория_пользовательские_сценарии.md` (audited against `AIHOT-productization@0432377`). Note: `JSON` (`/api/v1/*`, `/api/data/v1/*`), `Markdown` (`/items/:id/markdown`, `/agent/*.md`), `RSS` (`/rss`), and `PNG` (`/og/*.png`) exports are already live.*

| ID | Refinement over Existing Modules | Status | Source Ref | Notes / Audit Basis |
|---|---|---|---|---|
| **D-EXP** | Tabular & document export (`CSV`, `Excel`, `PDF`) for `/reports` and `/indices` with methodology/version metadata | `PLANNED` | `§2.11` | Complements existing `JSON`, `Markdown`, and `RSS` exports |
| **D-WAGE** | Compensation & salary bands layer in `modules/profession-intelligence/` (distinguishing official wages vs job-post ranges) | `PLANNED` | `§2.5 (#5, #16)`, `§2.9`, `§2.20` | Extends `O*NET-SOC 2019` roles (`4061833`) with numeric pay series |
| **D-SUB** | Change alerts/subscriptions (by country, profession, company, skill) & saved comparisons in `modules/personal-intelligence/` | `PLANNED` | `§2.5`, `§2.15`, `§2.18` | Extends `user_reader_state` (`starred`/`read`, `52a70df`) |
| **D-ASK** | Public natural-language AI research assistant UI on the site backed by existing `/api/mcp` | `PLANNED` | `§2.8`, `§2.17`, `§2.19` | Backend MCP (`7` read-only tools) is live; adds public web UI |
| **D-LANG** | Arabic (`AR`) for MENA + `ES` / `DE` / `FR` UI and multilingual non-EN/ZH feed ingestion & normalization | `PLANNED` | `§2.12`, `§2.13` | Extends `EN / RU / 中文` UI and `editorial/english.ts` |
| **D-LAW** | Structured country labour & migration law cards in `/countries/:code` (statutory norm vs practice, effective date, non-legal disclaimer) | `PLANNED` | `§2.14` | Extends `14` country dossiers (`countries.ts`) |
| **D-SPACE** | Dedicated collaborative `Business`, `Research`, and `Education & Policy` spaces | `DEFERRED` | `§2.8`, `§2.10`, `§2.18` | Deferred until `D-SUB` and core stabilization |
| **D-AI-MATRIX** | Task-level AI impact matrix (automation vs augmentation vs demand) & multi-factor country hiring comparator | `DEFERRED` | `§2.20`, `§2.21`, `§2.22` | Deferred until `D-WAGE` and `Wave 3 / Epic 3.2` complete |

---

## Traffic & Distribution Plan (Low-Complexity Growth)

*Source: `docs/LabourLens_Application_Roadmap_v0.3.md` (§1, §7, §9) & `docs/Playbook_LabourLens_v3.docx` (audited against `AIHOT-productization@3a20cc1`).*

| ID | Growth / Traffic Item | Status | Source Ref | Notes / Audit Basis |
|---|---|---|---|---|
| **T-1** | Expose `/indices/*` and `/countries/*` in `sitemap.xml` | `PLANNED` | `Roadmap v0.3 §7` | `companies`, `industries`, `professions`, `reports` already register `sitemap` in `server.ts`; `indices` and `countries` do not |
| **T-2** | Cross-module `Related Dossiers` internal linking on `/items/:id` and `/reports/:slug` | `PLANNED` | `Roadmap v0.3 §7` | Link articles/reports to matching Country, Industry, Profession, and Company dossiers |
| **T-3** | Unified `OG PNG 1200×630` + `LinkedIn Share Kit` on `/countries/:code` and `/industries/:slug` | `PLANNED` | `Playbook v3` / `§7` | Reuses existing `OG PNG` pattern from `reports` and `indices` |
| **T-4** | Lightweight feed / webhook of published `linkedin_post_en`/`ru` for external distribution (`n8n` / `Postiz`) | `PLANNED` | `Roadmap v0.3 §1, §9` | Keeps social posting outside core AIHOT |
| **T-5** | Public EN+RU glossary & FAQ (*How to Read Labour-Market Metrics*, JOLTS, vacancy rate) | `PLANNED` | `Playbook v3` / `§7` | Accessible Layer explainer pages linking to `/indices` and `/reports` |
