# Publishing Research Reports

LabourLens **Research Reports** (`/reports`, `/en/reports`) synthesize Market Indices, Country Signals, and verified publications into shareable weekly intelligence briefs.

---

## Step-by-Step Workflow (`/admin/research-reports`)

1. **Generate a Draft:**
   - Open `/admin/research-reports` and click **Generate Weekly Draft** (or wait for the Monday `08:00` weekly schedule).
   - The backend (`collectEvidenceWindow`) gathers:
     - Latest `labor_index_points` and 7-day deltas
     - Top country signal cohorts
     - Up to 25 non-suppressed, public (`selected OR eligible`) publications
   - Drafts are private (`status: "draft"`): `/api/research-reports/:slug` and `/og/research/:slug.png` return `404` until published.

2. **Inspect Synthesis Mode & Citations:**
   - Check the **Citations / Mode** column:
     - `deterministic`: Baseline KPIs, takeaways, and citations built without an LLM.
     - `llm_grounded`: Narrative enhanced by LLM and verified by `validateGroundedCitations()` (every `[C#]` token exists in `research_report_citations`).
     - `llm_fallback`: LLM output failed citation validation or timed out; safely fell back to deterministic baseline.

3. **Publish or Archive:**
   - Click **Publish** and enter an audit reason. The report immediately becomes public at `/reports/:slug` and `/en/reports/:slug`, and generates dynamic 1200×630 Open Graph cards.
   - *(AI agents can list reports via `research_reports.list` and prepare publication via L2 `research_reports.publish`, which requires human L2 approval (`approvals:decide`). Archiving is human-only.)*
