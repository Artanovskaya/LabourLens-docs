# Agent & Roadmap Governance Methodology

This guide defines the standard operating protocol so **any AI agent or human contributor** can understand the LabourLens workspace, keep documentation synchronized with the codebase, and maintain a reliable **Roadmap**.

---

## 1. Repository & Continuity Map

| Surface | Path / Location | Role |
|---|---|---|
| **Application Code** | `AIHOT-productization/` (`lavatti/AIHOT`, branch `test-server`) | Core engine, `modules/*`, Admin MSP/MCP, Data API, E2E tests |
| **Documentation Portal** | `AIHOT-labourlens-docs/` (`https://labourlens.pages.dev/`) | Public VitePress docs (EN + RU), `llms.txt`, `llms-full.txt` |
| **Session Continuity** | `_bmad-output/memlog-aihot-current.md` | Cross-session state, latest deployed SHA, open blockers |
| **Deployment** | `Portainer/` (outside git) | Staging stack (`http://192.168.222.177:3080`) |

**Concurrency Rule:** When multiple agents work in parallel (one on `AIHOT-productization`, one on `AIHOT-labourlens-docs`), every documentation pass **must pin a verified App Commit SHA** (`git -C ../AIHOT-productization rev-parse --short HEAD`) and audit only against commits up to that SHA.

---

## 2. How the Roadmap Works (Single Source of Truth)

Previously, roadmap items drifted because prose bullets were never marked complete. Going forward, [Product Roadmap](/guide/roadmap) (and its RU mirror `/ru/guide/roadmap`) uses a **Status Ledger** with four strict states:

| Status | Meaning | Required Evidence |
|---|---|---|
| **`DONE`** | Implemented in `test-server`, tested locally, and documented | Exact **App Commit SHA** + link to live route/doc |
| **`IN_PROGRESS`** | Partially implemented or awaiting staging/operational verification | Exact **App Commit SHA** (if any) + remaining blocker |
| **`PLANNED`** | Approved in roadmap, not yet implemented | Wave/Epic ID |
| **`DEFERRED`** | Explicitly postponed pending external datasets, OIDC config, or owner decision | Blocking dependency |

### Mandatory Update Triggers
An agent **must** update the Roadmap Status Ledger whenever:
1. A new module (`modules/*`) or public/admin route is added, renamed, or removed.
2. An Epic or Wave item (`Wave 0..4`, `LI-01..LI-13`, `PM-01..PM-24`) changes state.
3. A feature or UI surface is deprecated or removed (e.g., `/admin/approvals` removed in `596ed42`).

---

## 3. Agent End-of-Task Checklist (Definition of Done)

Before finishing any task that affects product behavior or documentation:

1. **Identify the App Commit SHA:** Run `git -C ../AIHOT-productization log -n 5 --oneline` to confirm the exact commit(s) being documented.
2. **Update EN Docs:** Update affected pages in `docs/guide/`, `docs/editorial/`, `docs/operators/`, or `docs/developers/`, plus `docs/.vitepress/config.mts`.
3. **Update Roadmap Ledger:** Update `Synced App Commit` and row statuses in both `docs/guide/roadmap.md` and `docs/ru/guide/roadmap.md`.
4. **Update AI Discovery:** Sync `docs/public/llms.txt` and `docs/public/llms-full.txt` if modules, routes, or APIs changed.
5. **Run Automated Gates:**
   ```bash
   npm run docs:check
   npm run docs:build
   ```
   `docs:check` verifies:
   - Valid `Synced App Commit` header in EN and RU roadmaps
   - Zero references to removed routes/assets (`/admin/approvals`, `og-card-default.png`)
   - All sidebar links in `docs/.vitepress/config.mts` and `docs/public/llms.txt` resolve to real `.md` files.
