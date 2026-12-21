# Product Roadmap

LabourLens is built in staged, verification-gated waves on top of the AIHOT core engine.

---

## Live Now (Stage 2A, 2C & 2D)

- **Admin MSP & Admin MCP (Stage 2A):**
  - Human-only IAM service tokens (`/admin/iam/tokens`), L2 approval queue (`/admin/approvals`), immutable hash-chained `audit_log` (`/admin/audit`), and 29 governed MCP tools (`POST /api/admin/mcp` + stdio bridge).
- **Dynamic DB Taxonomy & Branding (Stage 2C):**
  - Versioned `config_sets` / `config_versions` (`/admin/config`), public UI language toggles, and brand theme customization.
- **Market Indices (`/indices`):**
  - Hourly rolling 0–100 indices (*Hiring Momentum*, *Layoff Pressure*, *Remote & RTO Friction*, *AI & Skills Shift*).
- **Country Intelligence (`/countries`):**
  - Country-level labour-market dossiers and signal counts.
- **Data API (`/developers`, `/admin/data-api`):**
  - `data:read` scope, plan-bound `data_api_keys`, 60s sliding-window RPM, atomic UTC monthly quotas (`pg_advisory_xact_lock`), `GET /api/data/v1/usage`, and `429 Retry-After`.
- **Research Reports (`/reports`, `/admin/research-reports`):**
  - Grounded weekly reports with `[C#]` citations, deterministic fallback, dynamic 1200×630 OG PNG cards, and the **LinkedIn Share Kit**.

---

## Next Wave

- **Wave 2 — `modules/industry-intelligence/`:**
  - Sector-level hiring, layoff, and compensation signal dashboards tailored for HR leaders, recruiters, and executives.

---

## Planned / Blocked

- **Stage 2B — Multi-User Authentication, RBAC & Tenant Isolation:**
  - `users`, `tenants`, `tenant_memberships`, and role-based access (`super_admin`, `industry_admin`, `org_admin`, `analyst`, `educator`, `client`).
- **Wave 3 — `modules/personal-intelligence/`:**
  - Personal watchlists for countries, professions, skills, and companies (**blocked until Stage 2B**).
- **Wave 2 — `modules/profession-intelligence/`:**
  - Role-level demand and salary benchmarks (**deferred until structured O*NET / ESCO and wage/vacancy datasets are integrated**).
