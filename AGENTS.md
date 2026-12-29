# AIHOT-labourlens-docs — Agent Rules

## 1. Public Community-Only Boundary
- This repository powers the **public** LabourLens Community Documentation Portal (`https://labourlens.artanovskaya.com/`).
- **NEVER** include internal infrastructure details, admin routes (`/admin/*`), internal host/LAN IPs (`192.168.*`, `127.0.0.1:*`), NAS/Portainer/Docker configs, secret/env paths, or internal repo/process names.
- Pin roadmap updates via `Synced App Commit: <sha>` in `docs/guide/roadmap.md` and `docs/ru/guide/roadmap.md`.

## 2. Mandatory Sync Protocol
Every agent updating public documentation MUST:
1. Update the **Status Ledger** in `docs/guide/roadmap.md` and `docs/ru/guide/roadmap.md`.
2. Keep EN (`/guide/`, `/developers/`) and RU (`/ru/guide/`, `/ru/developers/`) pages in parity, and keep `docs/.vitepress/config.mts` updated.
3. Keep `docs/public/llms.txt` and `docs/public/llms-full.txt` strictly aligned with public community routes.

## 3. Verification Gate Before Commit / Push
Always run all three commands before committing or pushing:
```bash
npm run docs:check
npm run docs:build
npm run docs:smoke
```
All three must exit `0`.
