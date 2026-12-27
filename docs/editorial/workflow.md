# Editorial & Growth Workflow

This guide is for content editors and growth managers operating LabourLens through `/admin`.

---

## Daily Routine

1. **Check System Health (`/admin`):** Verify active worker heartbeats and check badges in the sidebar (`Sources`, `Feedback`, `Runs`).
2. **Review Pending Operations:**
   - Check `/admin/sources` for new candidate/draft feeds (`isolated` or `enabled: false`) and `/admin/research-reports` for generated weekly drafts.
   - If an AI agent prepared an L2 change (`apr_<id>`), inspect the diff and approve/reject via the human-only L2 approval API before the 15-minute execution window expires.
3. **Content Diagnostics (`/admin/content`):**
   - Search items, inspect the full extraction -> analysis -> publication chain (`/admin/content/:id`), adjust visibility (`public`, `summary-only`, `withdrawn`), or rerun individual pipeline steps when needed.
4. **Source Hygiene (`/admin/sources`):**
   - Monitor failing or paused feeds; preview changes before enabling new sources.

---

## Weekly LinkedIn Growth Cycle

1. Generate and review the weekly **Research Report** in `/admin/research-reports` (see [Publishing Research Reports](/editorial/research-publishing)).
2. Verify all `[C#]` citations link to real, relevant labour-market publications.
3. Publish the report and distribute it via the [LinkedIn Share Kit](/editorial/linkedin-share-kit).
