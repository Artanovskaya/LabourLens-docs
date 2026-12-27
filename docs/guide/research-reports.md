# Research Reports Methodology

**Research Reports** (`/reports`, `/en/reports`) combine Market Indices, Country Intelligence, and curated publications into weekly, LinkedIn-ready briefs.

---

## Grounding & Citation Verification

1. **Deterministic Evidence Window:** Collects the latest index values, top country cohorts, and up to 25 non-suppressed, public (`selected OR eligible`) publications.
2. **SHA-256 `inputs_hash`:** Guarantees reproducible evidence snapshots.
3. **Strict `[C#]` Citation Validation:**
   - Reports work **100% deterministically** even when LLM calls are disabled (`generation_mode: "deterministic"`).
   - When LLM narrative enhancement is enabled (`llm_grounded`), every `[C#]` token is validated against `research_report_citations`. Any uncited takeaway or unknown citation key triggers automatic fallback to the deterministic baseline (`llm_fallback`).
4. **Human Publication Gate:** Scheduled jobs only create private `draft` reports; public visibility requires human publication in `/admin/research-reports` or human-approved L2 execution (`research_reports.publish`).
