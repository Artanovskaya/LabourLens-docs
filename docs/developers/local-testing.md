# Local Testing & Quality Gates

LabourLens uses a **local-first gate** before pushing to `lavatti/AIHOT` (`test-server`) to avoid burning GitHub Free tier Actions minutes.

---

## Core Checks

Run the unified Allure 3 gate before pushing:
```bash
npm run allure:gate
```

Or run individual checks:
```bash
npm run typecheck
npm run test:i18n
npm run test:standalone
node scripts/check-migrations.ts
node --test --test-name-pattern="every environment variable|web font sizes|reader-facing web text|static imports" tests/architecture.test.ts
npm run verify:portainer
```

---

## Web Build & Playwright E2E

```bash
npm run build -w @aihot/web
cd apps/web && npx playwright test tests/e2e/responsive-i18n-branding.spec.ts tests/e2e/admin-workflows.spec.ts
```

`responsive-i18n-branding.spec.ts` checks **all 19 public routes** (including `/indices`, `/countries`, `/developers`, `/reports`, `/reports/:slug`) and **10 admin routes** under both `en` and `ru` for:
- zero horizontal overflow on desktop and mobile;
- zero leaked Chinese characters (`[\u4e00-\u9fff]`) in body text and `<title>`;
- zero unexpected `404` responses.

---

## PostgreSQL 17 Module Integration Tests (Node 22)

On Node `v22.x`, pass `--import ./tests/databases.ts` instead of `--test-global-setup`:

```bash
docker run -d --rm --name aihot-ci-local-pg --tmpfs /var/lib/postgresql/data \
  -e POSTGRES_USER=aihot -e POSTGRES_PASSWORD=aihot -e POSTGRES_DB=aihot \
  -p 127.0.0.1:25499:5432 postgres:17-alpine

DATABASE_URL=postgres://aihot:aihot@127.0.0.1:25499/aihot_ci \
  node -e 'import("./tests/databases.ts").then(m => m.globalSetup())'

DATABASE_URL=postgres://aihot:aihot@127.0.0.1:25499/aihot_ci \
  node --import ./tests/databases.ts --test --test-concurrency=2 --test-timeout=120000 \
  "modules/*/tests/*.test.ts"

docker rm -f aihot-ci-local-pg
```
