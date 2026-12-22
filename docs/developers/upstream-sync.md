# Upstream Sync Workflow

LabourLens tracks engine improvements from `KKKKhazix/AIHOT` (`upstream/main`) using a controlled 3-tier flow.

---

## Branch & Environment Roles

| Layer | Branch / Path | Role |
|---|---|---|
| **Upstream** | `upstream/main` (`KKKKhazix/AIHOT`) | Read-only reference; never push here |
| **Core Mirror** | `origin/main` (`lavatti/AIHOT`) | Clean core engine + shared platform features (i18n, `.env` branding, `SEED_SOURCES=false`, Docker SHA) |
| **Staging / Product** | `test-server` (`AIHOT-productization/`) | Active LabourLens product branch (`modules/*`, Admin MSP, `industry/`, `site/`) |
| **Live Staging Runtime** | `../Portainer/` (`docker-compose.yml`, `.env`) | ASUSTOR NAS Portainer stack (`network_mode: host`, port `3080`) |

> **Why `origin/main` is never blindly fast-forwarded:** upstream removed `/admin` and `ADMIN_PASSWORD` (`721fba8`, `d5b3c40`), merged Web SSR into API (`bac8245`), and ships Chinese AIHOT editorial content (`b62184c`).

---

## Sync Procedure

1. Run `npm run upstream:triage -- --write` to fetch `upstream/main` and classify commits by risk (`admin-conflict`, `industry-site`, `migrations`, `engine`).
2. Record every commit's decision (`adopted`, `deferred`, or `skipped`) in `.aihot-upstream-decisions.json`.
3. Cherry-pick safe `engineOnly` commits onto `test-server` (never overwriting `industry/`, `site/`, `admin/`, or `RU_ALL`).
4. Update `.aihot-upstream-base` only after all commits in range are recorded.
5. Run `npm run verify:portainer` and all local verification gates before pushing once to `test-server`.
