# Company Tracker

**Company Tracker** (`/companies`) provides a deterministic leaderboard of employer workforce signals extracted from tracked labour-market publications.

---

## How Signals Are Computed

- **API Endpoint:** `GET /api/companies?days=<window>` (returns `windowDays`, `scannedArticles`, and ranked `companies`).
- **Signal Taxonomy:** Publications are classified deterministically without LLM calls into **Hiring**, **Layoffs**, **RTO / Hybrid**, and **Neutral** signals, alongside tracked **skills**.
- **Net Momentum:** Tracks directional employer activity over the selected lookback window (`hiringCount`, `layoffCount`, `rtoCount`, `totalSignals`, `netMomentum`, and `dominantSignal`) with a link to the latest matching article.

---

## Caveats

- Signal counts reflect tracked English-language media and source coverage, not total corporate headcount changes.
