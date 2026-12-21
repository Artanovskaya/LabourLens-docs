# Product Roadmap

## Live (Stage 2A, 2C & 2D)
- **Admin MSP & Admin MCP**: Service tokens, L2 `dry_run -> approval_id -> human approve` queue, hash-chained `audit_log`, dynamic DB config (`/admin/config`).
- **Market Indices (`/indices`)**: Hourly rolling indices.
- **Country Intelligence (`/countries`)**: Country briefs and signal tagging.
- **Data API (`/developers`, `/admin/data-api`)**: `data:read` scope, RPM sliding window, atomic UTC monthly quotas.
- **Research Reports (`/reports`, `/admin/research-reports`)**: Grounded weekly reports, dynamic 1200×630 OG cards, LinkedIn Share Kit.

## Next
- **Wave 2 — `industry-intelligence`**: Sector-level hiring, layoff, and compensation signals.

## Planned / Blocked
- **Stage 2B**: Multi-user authentication, RBAC, and tenant isolation (prerequisite for `personal-intelligence`).
- **Wave 2 — `profession-intelligence`**: Requires O*NET/ESCO and structured wage/vacancy datasets.
- **Wave 3 — `personal-intelligence`**: Blocked until Stage 2B.
