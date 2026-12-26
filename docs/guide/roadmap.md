# Product Roadmap

LabourLens is built in staged, verification-gated waves on top of the AIHOT core engine.

---

## Live Now

- **Admin MSP & Admin MCP:** IAM service tokens (`/admin/iam/tokens`), L2 approval queue (`/admin/approvals`), immutable hash-chained `audit_log` (`/admin/audit`), and governed MCP tools (`POST /api/admin/mcp`).
- **Dynamic DB Taxonomy & Branding:** Versioned `config_sets` / `config_versions` (`/admin/config`), public UI language toggles, and brand theme customization.
- **Market Indices (`/indices`):** Hourly rolling 0–100 *Media Signal Indices* (*Hiring Momentum*, *Layoff Pressure*, *Remote & RTO Friction*, *AI & Skills Shift*).
- **Country Intelligence (`/countries`):** Country-level labour-market dossiers and signal counts.
- **Industry Intelligence (`/industries`):** Sector-level hiring, layoff, and compensation signal dashboards.
- **Data API (`/developers`, `/admin/data-api`):** `data:read` scope, plan-bound `data_api_keys`, 60s sliding-window RPM, atomic UTC monthly quotas, `GET /api/data/v1/usage`, and `429 Retry-After`.
- **Research Reports (`/reports`, `/admin/research-reports`):** Grounded weekly reports with `[C#]` citations, deterministic fallback, 1200×630 OG PNG cards, and the **LinkedIn Share Kit**.

---

## Approved Plan (2026-12-22)

### Wave 0 — Reliability, i18n Gate, `/hot` & Feedback Safety *(1.5–2 days)*
- **Epic 0.1 — Systemic i18n Root-Cause Fix & CJK-Zero API Gate:** scan and enforce zero hardcoded Chinese literals across all reader-facing backend/API error messages and responses.
- **Epic 0.2 — Fix `/changelog` & Release History:** align `site/changelog.json` and `changelog.tsx` on language-neutral `kind` keys and populate real LabourLens releases.
- **Epic 0.3 — Feedback Protection Decision:** keep `/feedback` open using built-in HMAC rate-limit, bans, and LLM spam checks (no Turnstile bloat); integrate existing **`logto.io` (OIDC)** only later where auth is actually needed (community cabinets / `personal-intelligence`).
- **Epic 0.4 — `/hot` Pipeline Verification:** verify live fetch of `hot_signal` feeds, `embeddings`, `events.ts` story grouping, and the 48-hour `/hot` ranking job (no fallback hacks).

### Wave 1 — First-10-Seconds Wow & Source Trust *(4–5 days)*
- **Epic 1.1 — Two-Stage Source Intake Funnel & Credibility Upgrade:**
  - *Stage 1 — Community Candidates (`labourlens.pages.dev`):* separate pre-production candidate registry scored against `source-rubric.md` for **Community Approval**.
  - *Stage 2 — Admin Approval → Live `sources` (PostgreSQL):* evidence card + duplicate `feedUrl` check via Admin MCP `sources.create`, plus 7d/30d usefulness metrics and a 30d pruning rule in `/admin/sources`.
  - Add institutional RSS/Atom feeds (**BLS, Eurostat, OECD, ILO**) and labour-market `hot_signal` feeds; demote/disable generic `TechCrunch` simultaneously with replacement feeds.
- **Epic 1.2 — LabourLens Intelligence Homepage (`/`) & Navigation Clarity:**
  - Positioning hero, live 4-index Pulse Bar with 7d deltas, Featured Research Report card, and data-backed chips (**US · UK · EU** + **Hiring · Layoffs · Policy · AI Skills**).
  - Always-visible top-right language switcher, clean nav (`News / Trending / Daily / Me`), and footer links (`Terms / Privacy / RSS`).
- **Epic 1.3 — Docs Portal Completeness (`labourlens.pages.dev`):**
  - `docs/public/llms.txt` & `llms-full.txt`, dedicated branding/SEO assets (favicon, OG image, meta tags, `robots.txt`, `sitemap`), EN→RU sync workflow, and docs parity audit.

### Wave 2 — Screenshot & Repost Engine *(3–4 days)*
- **Epic 2.1 — Shareable Visual Insight Cards (OG/PNG):** cards for Weekly Labor Pulse, indices, and reports with 1-click LinkedIn Post copy.
- **Epic 2.2 — Executive Briefing Mode:** compact 3-bullet hiring/compensation impact summary linked to `[C#]` citations.

### Wave 3 — Hard-to-Copy Moat *(5–7 days)*
- **Epic 3.1 — Official Macro Data Anchors:** BLS JOLTS / unemployment and Eurostat vacancy rate in `labor-indices`.
- **Epic 3.2 — Upgraded Country Detection:** move `country-intelligence` from naive regex to LLM/tag-verified entity extraction.

### Wave 4 — Repository Visibility & Final Migration (`github.com/artanovskaya`)
- Executed **after** Waves 0–3 stabilize on `lavatti/AIHOT:test-server`. Separate private product repo vs public showcase if needed, migrate `labourlens-docs`, verify zero secrets, and reconnect Cloudflare Pages / Portainer.

---

## Deferred Modules (Post-Wave 3)

- **`modules/profession-intelligence/`:** deferred until O*NET / ESCO and wage/vacancy datasets are integrated.
- **`modules/personal-intelligence/`:** deferred until **`logto.io` (OIDC)** user sign-in and tenant isolation are integrated.
