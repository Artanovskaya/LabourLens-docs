# Industry Intelligence

**Industry Intelligence** (`/industries`, `/industries/:slug`) aggregates labour-market signals across sectors so operators, analysts, and HR leaders can compare hiring, layoff, and compensation momentum by industry.

---

## Endpoints & Views

- **Directory (`/industries`):** Sector overview backed by `GET /api/industries`.
- **Sector Dossier (`/industries/:slug`):** Sector-specific signal breakdown and recent matching publications backed by `GET /api/industries/:slug`.

---

## Caveats

- Sector coverage depends on the active source mix and taxonomy rules in `industry/taxonomy.ts` (or the active `config_versions` entry in `/admin/config`).
