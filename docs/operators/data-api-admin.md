# Data API Administration

Manage external B2B API consumers, rate limits, and monthly quotas from **`/admin/data-api`**. All Data API write operations (`createDataApiKey`, `updateDataApiKey`, `updateDataApiPlan`) are **L3 Human-Only**.

---

## Default Plans

On initialization, `ensureDataApiPlans()` seeds two baseline plans (`ON CONFLICT (slug) DO NOTHING`, preserving operator edits):

| Plan Slug | Name | Default RPM | Default Monthly Quota (UTC) | Allowed Endpoints |
|---|---|---:|---:|---|
| `community` | Community | 60 req/min | 50,000 req/month | `/api/data/v1/signals`, `/api/data/v1/indices`, `/api/data/v1/countries` |
| `enterprise` | Enterprise | 600 req/min | 2,000,000 req/month | `/api/data/v1/signals`, `/api/data/v1/indices`, `/api/data/v1/countries` |

*(Note: `GET /api/data/v1/usage` is available to all active Data API keys without consuming monthly quota.)*

---

## Issuing a Data API Key

1. Open `/admin/data-api` and click **Create Data API Key**.
2. Provide:
   - **Key Label** (alphanumeric/dash identifier)
   - **Organization Name** (optional)
   - **Plan** (`community` or `enterprise`)
   - **TTL (days)**
   - **Reason** (recorded in `audit_log` under `data_api.key_create`)
3. Copy the plaintext Bearer token from the **one-time secret dialog** immediately—only the SHA-256 hash is stored in `service_tokens`.
4. The key is automatically scoped strictly to `data:read` and linked in `data_api_keys`.

---

## Pausing Keys & Updating Quotas

- **Pause / Enable Key:** Click **Pause** or **Enable** on any non-revoked key row and enter a reason (`data_api.key_update`). Takes effect immediately on the next API request (`HTTP 403`).
- **Full Revocation:** Permanently revoke a token in `/admin/iam/tokens`.
- **Edit Plan Limits:** Update `rate_limit_rpm` or `monthly_quota` inline in the Plans table and confirm via `ReasonDialog` (`data_api.plan_update`).
- **Quota Atomicity:** Monthly UTC counters (`data_api_usage_daily`) are enforced inside a transaction using `pg_advisory_xact_lock(token_id)` so concurrent bursts cannot bypass `monthly_quota`.
