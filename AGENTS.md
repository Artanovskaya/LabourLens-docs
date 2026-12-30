# AIHOT-labourlens-docs — Agent Rules

## 1. Public Community-Only Boundary
- This repository powers the **public** LabourLens Community Documentation Portal (`https://labourlens.artanovskaya.com/`) built with **Astro Starlight**.
- **NEVER** include internal infrastructure details, admin routes (`/admin/*`), internal host/LAN IPs (`192.168.*`, `127.0.0.1:*`), NAS/Portainer/Docker configs, secret/env paths, or internal repo/process names.
- Pin roadmap updates via `Synced App Commit: <sha>` in `src/content/docs/guide/roadmap.md` and `src/content/docs/ru/guide/roadmap.md`.

## 2. Mandatory Sync Protocol
Every agent updating public documentation MUST:
1. Update the **Status Ledger** in `src/content/docs/guide/roadmap.md` and `src/content/docs/ru/guide/roadmap.md`.
2. Keep EN (`/guide/`, `/developers/`) and RU (`/ru/guide/`, `/ru/developers/`) pages in parity, and keep `astro.config.mjs`, `src/data/sidebar.ts`, and `src/data/site-map.mjs` updated.
3. Keep `public/llms.txt`, `public/llms-full.txt`, and `public/agent-manifest.json` strictly aligned with public community routes (`npm run docs:llms`).

## 3. Verification Gate Before Commit / Push
Always run the full verification gate before committing or pushing:
```bash
npm run docs:llms:check
npm run docs:check
npm run build
npm run docs:smoke
npm run allure:gate
```
All commands must exit `0`.
