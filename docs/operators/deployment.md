# Portainer & Deployment Runbook

LabourLens staging runs on an ASUSTOR NAS via **Portainer** (`Portainer/docker-compose.yml` + `Portainer/.env`, outside git) building directly from `https://github.com/lavatti/AIHOT.git#test-server`.

---

## Topology (`Portainer/docker-compose.yml`)

- **`db`** (`postgres:17-alpine`, `network_mode: host`, port `25432`, volume `aihot_db`)
- **`setup`** (`restart: "no"`, runs `node scripts/migrate.ts && node scripts/seed.ts`)
- **`api`** (`127.0.0.1:13001`, serves REST `/api/*`, `/api/admin/*`, `/api/admin/mcp`, `/api/data/v1/*`, `/og/*`)
- **`worker`** (`pg-boss` queues & cron schedules, `stop_grace_period: 515s`)
- **`web`** (`WEB_HOST: 0.0.0.0`, `WEB_PORT: 3080`, SSR + React Router 7)

The `Dockerfile` resolves the running build SHA automatically via `AIHOT_COMMIT_SHA` -> `.git/HEAD` -> GitHub API (`AIHOT_UPDATE_REPO` / `AIHOT_UPDATE_BRANCH`) and exposes it in the Admin footer (`build-commit`).

---

## Required Environment Variables

### `PORT=3080` vs `PORT=127.0.0.1:3000`
- **Portainer NAS (`network_mode: host`):** Keep `PORT=3080` (numeric port; `web` binds `WEB_HOST=0.0.0.0` and `WEB_PORT=3080`).
- **Upstream Bridge + Caddy (`AIHOT-productization/docker-compose.yml`):** Uses `PORT=127.0.0.1:3000` for Docker port mapping behind Caddy (`SITE_DOMAIN`).

### Parity Check Before Pushing
Always run:
```bash
npm run verify:portainer
```
This checks that `../Portainer/docker-compose.yml` wires all required non-secret runtime keys:
`SITE_URL`, `SITE_DOMAIN`, `TRUST_PROXY`, `SEED_SOURCES`, `MCP_ALLOWED_HOSTS`, `ADMIN_MCP_ENABLED`, `ADMIN_MCP_ALLOWED_CIDRS`, `AUDIT_HASH_CHAIN_ENABLED`, `COLLECT_ENABLED`, `MODEL_CALLS_ENABLED`.

Verify Compose syntax against `.env` without printing secrets:
```bash
docker compose -f ../Portainer/docker-compose.yml --env-file ../Portainer/.env config -q
```

---

## Routine Staging Update

1. Verify all local gates pass in `AIHOT-productization/` and push once to `lavatti/AIHOT` (`test-server`).
2. In Portainer UI, open the `aihot` stack and click **Update the stack** (with **Re-pull image and redeploy** / build enabled).
3. Verify health:
   - `GET /api/health` -> `200 OK` (`db: ok`)
   - Check `/admin/runs` for active worker heartbeat
   - Check `/admin/sources` footer for updated commit SHA.
