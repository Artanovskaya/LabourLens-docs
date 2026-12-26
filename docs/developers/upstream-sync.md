# Upstream Sync & Reference Governance

LabourLens separates **core engine updates** from **community product references** so upgrades stay safe, verifiable, and repeatable — including after migrating to the private standalone repository `artanovskaya/LabourLens`.

---

## 1. Core Engine Upstream (`KKKKhazix/AIHOT`)

| Layer | Repository / Branch | Role |
|---|---|---|
| **Upstream** | `KKKKhazix/AIHOT` (`upstream/main`) | Read-only core engine reference; never push here |
| **Product Staging** | `lavatti/AIHOT` (`test-server`) → future `artanovskaya/LabourLens` (`main`) | Standalone LabourLens product (`modules/*`, Admin MSP, `industry/`, `site/`) |
| **Live Runtime** | `../Portainer/` (`docker-compose.yml`, `.env`) | ASUSTOR NAS Portainer stack (`network_mode: host`, port `3080`) |

> **Why upstream is never blindly merged:** upstream removed `/admin` and `ADMIN_PASSWORD` (`721fba8`, `d5b3c40`), merged Web SSR into API (`bac8245`), and ships Chinese AIHOT editorial content (`b62184c`).

### Core Sync Procedure
1. Ensure local remote exists: `git remote add upstream https://github.com/KKKKhazix/AIHOT.git` (works identically on standalone private repos).
2. Run `npm run upstream:triage -- --write` to fetch `upstream/main` and inspect every new commit since `.aihot-upstream-base`.
3. Record every commit's decision (`adopted`, `deferred`, or `skipped`) in `.aihot-upstream-decisions.json`.
4. Cherry-pick only safe core/security/parsing/event fixes onto the product branch (never overwriting `industry/`, `site/`, `admin/`, `modules/*`, or `RU_ALL`).
5. Advance `.aihot-upstream-base` once all commits in range are recorded.
6. Run **`npm run allure:gate`** (Allure 3 unified quality gate: `typecheck`, `test:i18n`, `test:standalone` incl. repo-wide backend CJK-zero scanner, `architecture.test.ts`, `verify:portainer`) + Playwright E2E before pushing once.

---

## 2. Community Reference Governance (`KKKKhazix/AIHOT#306`)

Product UX and architecture ideas are tracked separately from engine commits using a **100-point weighted rubric**:
- **LinkedIn / Reader Value:** `35%`
- **Upstream Compatibility (low merge friction):** `25%`
- **Trust / Evidence / Credibility:** `25%`
- **Build Simplicity (low effort):** `15%`

**Decision thresholds:** `≥ 75` → Adopt · `55–74` → Backlog · `< 55` → Skip.

### Primary References & What We Adopt
- **`skynet2000/dachang-observer` (`innews.site`, only full open codebase):** always-visible top-right language switcher, clean 4-group `/more` ("Me") tab without duplicate switcher, explicit `Terms` / `Privacy` / `RSS` footer links, account card concept *(implemented using existing **`logto.io` OIDC**, not custom auth)*.
- **`SEO.Beer` (`seo.beer`, private app + public `yeagoo/seo-beer-skills`):** lively homepage hierarchy, visual card covers/thumbnails, clear institutional vs commentary distinction, private core + public docs/skills repo split.
- **`AI4SciHub` (`ai4scihub.com`, private app + public `SOURCES.md`):** public source intake rubric (`source-rubric.md`), structured sidebar navigation, fast multi-language switching.

### Refreshing the Reference Registry
During upstream triage, refresh [Discussion #306](https://github.com/KKKKhazix/AIHOT/discussions/306) via `gh api graphql`, verify HTTP 200 and repo scope (`Full App` vs `Partial` vs `Private`), score any new feature with the weighted formula, and promote only `≥ 75` items into the roadmap.
