# Module Development Guide

LabourLens extends the AIHOT core engine through isolated modules under `modules/<name>/`. Modules never require modifying core engine tables or importing `packages/backend` from web routes.

---

## Module Structure

```text
modules/<name>/
├── package.json              # "@aihot/<name>" workspace exports (./module, ./server, ./web)
├── module.ts                 # defineModule({ name, en, pages, apiPaths })
├── server.ts                 # ServerModule: http(), schedules, sitemap, llms, agent MCP tools
├── web.tsx                   # WebModule: sidebar section and navigation items
├── backend/                  # Pure detectors/compute + PostgreSQL queries
├── migrations/               # Sequential online-safe SQL files (one statement per file)
├── web/                      # React Router route modules (fetch data via HTTP loadOr404)
└── tests/                    # *.standalone.test.ts (no DB) and *.test.ts (PG17)
```

---

## 4-Point Registration

1. **`modules/<name>/package.json`** — export `./module`, `./server`, `./web`.
2. **`site/modules/{index,server,web}.ts`** — add module imports to `MODULES`, `SERVER_MODULES`, and `WEB_MODULES`.
3. **`Dockerfile`** — add `COPY modules/<name>/package.json modules/<name>/` before `RUN npm ci` so workspace resolution succeeds inside Docker/Portainer.
4. **Migrations** — use the next sequential number (after `0324`), **one SQL statement per file**, `IF NOT EXISTS`, and `CREATE INDEX CONCURRENTLY` for indexes.

---

## Mandatory Rules

- **Web routes (`web/**`)** must use `loadOr404()` / HTTP — never import `packages/backend` or `postgres`.
- **Locale separation:** always use `useT()` / `useUiLocale()` / `metaT()` for UI and content defaults on LabourLens (`SITE.locale = "en"`). Never use `useLocale()` to pick Chinese fallback content on non-`/en/*` routes.
- **Translations:** every `t(zh, en)` / `L(zh, en)` English key must have a matching entry in `packages/contracts/src/locales/ru-site.ts` (or `ru-admin-*.ts`).
- **Fonts:** use design-scale classes (`text-ui-caption`, `text-ui-body`, etc.) — `tests/architecture.test.ts` rejects arbitrary pixel sizes.
