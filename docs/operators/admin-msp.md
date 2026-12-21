# Admin MSP Overview

The **LabourLens Administrative Management Platform (Admin MSP)** is the single control plane for human operators and scoped AI agents. All three interfaces—**Admin UI**, **Admin REST API**, and **Admin MCP**—share one business-logic and security boundary (`AdminService`).

## Admin UI Navigation

Sign in at `/admin/login` using `ADMIN_PASSWORD`. All `/admin/*` responses set `Cache-Control: no-store` and `X-Robots-Tag: noindex, nofollow`.

### Content Group
| Route | Label | Purpose |
|---|---|---|
| `/admin` (`/admin/overview`) | **Overview** | System health, queue metrics, active workers, and pending counts |
| `/admin/content` | **Content Diagnostics** | Search publications, inspect extraction/analysis chains (`/admin/content/:id`), moderate visibility/SEO, rerun steps |
| `/admin/sources` | **Sources** | Manage RSS, `web_list`, `json_list`, `x_search`, and `mp_account` feeds; preview and create drafts (`/admin/sources/new`) |
| `/admin/feedback` | **Feedback** | Review reader feedback, resolve/dismiss reports, or ban problematic sources |

### System Group
| Route | Label | Purpose |
|---|---|---|
| `/admin/approvals` | **Approvals Queue** | Review `pending_human` L2 requests with structured diffs, safety checks, and Approve / Reject actions |
| `/admin/iam/tokens` | **Service Tokens** | Issue SHA-256 hashed Bearer tokens for AI agents and Data API consumers; revoke tokens immediately |
| `/admin/data-api` | **Data API** | Manage Data API plans (`community`, `enterprise`), RPM limits, monthly UTC quotas, and bound `data:read` keys |
| `/admin/research-reports` | **Research Reports** | Generate weekly grounded drafts, verify citation counts, publish to `/reports`, or archive |
| `/admin/runs` | **Runs** | Monitor `pg-boss` queues, job heartbeats, failed jobs, and recovery actions |
| `/admin/models` | **Models & Eval** | Switch capability model routing and inspect provider receipts/budgets |
| `/admin/selectbench` | **SelectBench** | Inspect benchmark runs and stratum scoring (`/admin/selectbench/:runId`) |
| `/admin/settings` | **Settings** | Public UI language toggles, brand theme presets, and notification destinations |
| `/admin/config` | **Read-Only Config** | Inspect active taxonomy/selection versions and dynamic DB config sets |
| `/admin/audit` | **Audit Log** | Filter immutable, hash-chained `audit_log` records by actor, action, subject, and result |

---

## Autonomy Model (`L0`–`L3`)

| Level | Policy | Examples |
|---|---|---|
| **L1 — Autonomous** | Allowed directly for agents with matching scope | All `*:read` diagnostics, `sources.preview`, `sources.create` (`enabled: false` draft), `config.create_draft`, `config.validate` |
| **L2 — Human Approval Required** | Agent must run `dry_run: true`, wait for human approval in `/admin/approvals`, then retry with `approval_id` | `sources.update`, `sources.create` (`enabled: true`), `sources.fetch_now`, `models.switch`, `ops.requeue_failed` (`<= 10`), `content.moderate`, `content.rerun`, `config.publish`, `config.rollback`, `research_reports.publish` |
| **L3 — Human-Only** | Strictly blocked for agents (`HTTP 403`) via `assertHuman()` | Creating/revoking service tokens (`iam:manage`), deciding approvals (`approvals:decide`), Data API key/plan writes, budget updates (`budgets:write`), bulk requeue `> 10`, archiving research reports |
| **L0 — Forbidden** | Never exposed to agents | Arbitrary SQL execution, audit log deletion/modification (`UPDATE`/`DELETE`/`TRUNCATE` revoked at PostgreSQL role level) |

---

## L2 Approval Workflow

1. **Prepare (`dry_run: true`):** Server computes the structured `diff`, `impactSummary`, and SHA-256 `params_hash` over `{ action, subject, targetIds, payload }`, stores an `apr_<id>` record in `admin_approvals` (`status: "pending_human"`, 24-hour TTL), and logs `<action>.prepare`.
2. **Human Review (`/admin/approvals`):** An authenticated human operator inspects the diff and resource links and clicks **Approve** or **Reject**. Self-approval by the requester is forbidden.
3. **Execute (`approval_id` + optional `idempotency_key`):** The agent retries the exact same call with `approval_id`. The server verifies `status === "approved"`, `used_at IS NULL`, matching `requester_actor`, matching `params_hash`, and that execution occurs within **15 minutes** of `approved_at` (`APPROVAL_EXEC_TTL_MS`), atomically marks `used_at = now()`, runs the mutation, and writes `<action>.confirmed` to `audit_log`.
