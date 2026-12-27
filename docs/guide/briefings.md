# Editorial Briefings & Workforce Trend Cloud

LabourLens pairs individual news items with structured **Editorial Briefings** and surfaces real-time topic momentum through the **Workforce Trend Cloud**.

---

## Editorial Briefings (`/items/:id`, `/api/editorial-briefs/:articleId`)

- **Purpose:** Turns curated news items into structured, LinkedIn-ready analytical briefs directly on `/items/:id`.
- **Grounded Synthesis:** Builds deterministic baseline briefs from verified article data and optionally enriches them via grounded LLM synthesis (`modules/editorial-briefing/`), enforcing citation and identity checks.
- **Sharing:** Every item page includes the [LinkedIn Share Kit](/editorial/linkedin-share-kit) for 1-click post copying and canonical URL sharing.

---

## Workforce Trend Cloud (`/hot`)

- **Zero-LLM Computation:** Deterministic keyword/term cloud computed directly from PostgreSQL publications over `7d` / `30d` windows.
- **Dimensions:** Groups emerging workforce signals across **Skills & AI**, **Roles**, **Companies**, and **Policy** directly on `/hot`.
