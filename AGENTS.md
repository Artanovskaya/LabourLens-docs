# AIHOT-labourlens-docs — Agent Rules

## 1. Purpose & Baseline Pinning
- This repository is the public **LabourLens Documentation Portal** (`https://labourlens.pages.dev/`), built with VitePress.
- Another agent may be updating the application repository (`../AIHOT-productization`) concurrently. Always pin documentation updates to a specific verified commit SHA (`Synced App Commit: <sha>`) in `docs/guide/roadmap.md` and `docs/ru/guide/roadmap.md`.
- Never copy secrets, `.env` values, tokens, or internal LAN credentials into this repository.

## 2. Mandatory Roadmap & Docs Sync Protocol
Read [Docs & Roadmap Governance](docs/developers/docs-governance.md) before editing. Every agent completing a feature, module, or route change in `AIHOT-productization` MUST:
1. Update the **Status Ledger** in `docs/guide/roadmap.md` and `docs/ru/guide/roadmap.md` (`DONE` / `IN_PROGRESS` / `PLANNED` / `DEFERRED` + exact App Commit SHA).
2. Add or update the corresponding `/guide/`, `/editorial/`, `/operators/`, or `/developers/` page, plus `docs/ru/` equivalents and `docs/.vitepress/config.mts`.
3. Update `docs/public/llms.txt` and `docs/public/llms-full.txt` when modules, routes, or APIs change.
4. Never reference removed UI routes or assets (e.g., `/admin/approvals`, `og-card-default.png`).

## 3. Verification Gate Before Commit / Push
Always run both commands locally before committing or pushing:
```bash
npm run docs:check
npm run docs:build
```
Both must exit `0`.
