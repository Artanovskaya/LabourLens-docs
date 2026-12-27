# Profession Intelligence

**Profession Intelligence** (`/professions` and `/professions/:slug`) maps live labour-market coverage to standardized occupations using official **O\*NET-SOC 2019** codes.

---

## How Roles Are Tracked

- **Taxonomy:** Seeds **24** unique O\*NET-SOC 2019 occupation profiles across technology, product, HR, finance, healthcare, legal, operations, and frontline roles.
- **API Endpoints:**
  - `GET /api/professions` — returns tracked occupations with recent signal counts and momentum.
  - `GET /api/professions/:slug` — returns occupation metadata, matching news signals, and related skills.
- **Sharing & Navigation:** Each detail page (`/professions/:slug`) supports URL-synced filters and the built-in `LinkedInShareKit` for one-click editorial sharing.

---

## Caveats

- Role matching runs deterministically against tracked publication titles, summaries, and tags (zero LLM calls per article).
- Full O\*NET / ESCO bulk competency imports and regional salary time series remain future extensions layered onto the same occupation keys.
