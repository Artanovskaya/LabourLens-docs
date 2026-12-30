# LabourLens-docs — Repository Guidelines

## 1. Public Community-Only Boundary
- This repository powers the **public** LabourLens Community Documentation Portal (`https://labourlens.artanovskaya.com/`).
- **NEVER** include internal infrastructure details, admin routes (`/admin/*`), private host/LAN IPs (`192.168.*`, `127.0.0.1:*`), private deployment configs, secret/env paths, private repository/process names, or unverified third-party tool claims.
- Keep public documentation focused on LabourLens, OLMSP, methodology, governance, and developer APIs/MCP — avoid exposing internal documentation build plumbing in user-facing copy.
- Pin roadmap updates via `Synced App Commit: <sha>` in `src/content/docs/guide/roadmap.md` and `src/content/docs/ru/guide/roadmap.md`.

## 2. Mandatory Sync Protocol
Whenever updating public documentation:
1. Update the **Status Ledger** in `src/content/docs/guide/roadmap.md` and `src/content/docs/ru/guide/roadmap.md` when platform status changes.
2. Keep EN (`/guide/`, `/developers/`) and RU (`/ru/guide/`, `/ru/developers/`) pages in 100% structural and route parity, keep SEO `description` between `120` and `160` characters, and keep `src/data/sidebar.ts` and `src/data/site-map.mjs` synchronized.
3. Regenerate `public/llms.txt`, `public/llms-full.txt`, and `public/agent-manifest.json` via `npm run docs:llms` after any EN documentation or route change.

## 3. Verification Gate Before Commit / Push
Run the full verification gate before committing or pushing:
```bash
npm run test:unit
npm run docs:llms:check
npm run docs:check
npm run build
npm run docs:smoke
npm run allure:gate
```
All commands must exit `0`.
