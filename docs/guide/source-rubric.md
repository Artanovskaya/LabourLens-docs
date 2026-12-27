# Source Intake Rubric & Two-Stage Approval

LabourLens uses a **two-stage source intake funnel** so low-quality or noisy feeds never enter the live PostgreSQL `sources` database without review.

---

## Stage 1 — Community Candidates (`labourlens.pages.dev`)

This documentation portal holds the **pre-production candidate rules** (not the live `sources` database). Candidates come from:
- Readers via `/feedback`
- Editors and researchers
- Independent contributors and researchers auditing coverage gaps via `/llms.txt` and public `/api/mcp`

### Scoring Rubric (100 points total)

| Criterion | Weight | High Score | Low Score |
|---|---:|---|---|
| **Institutional Authority** | 30 | Official statistics / research (BLS, Eurostat, OECD, ILO, NBER) | Unverified blog / aggregator |
| **Labour-Market Relevance** | 25 | Direct hiring, layoffs, wages, skills, labour policy, RTO | General tech/consumer news |
| **Signal-to-Noise Ratio** | 20 | Most items are actionable labour-market events | High volume of off-topic posts |
| **Language & Extractability** | 15 | Native English RSS/Atom with clean titles & summaries | Paywalled / CJK / broken XML |
| **Cadence & Coverage Gap** | 10 | Regular updates filling an under-covered country/sector | Duplicate of existing feed |

### Classification Rules

- **≥ 80 pts → `T1`** (core institutional or primary labour-market source)
- **65–79 pts → `T1_5`** (strong specialist / regional / economic outlet)
- **50–64 pts → `T2`** (secondary industry commentary)
- **< 50 pts → Reject** (record reason so it is not re-nominated)

**`participation_mode`:**
- `editorial` — curated into reports, briefings, and main feed
- `hot_signal` — high-frequency feeds used to detect multi-source trending clusters on `/hot`
- `isolated` — tracked without affecting public feed or hot ranking

---

## Stage 2 — Editorial Verification & Activation

Candidates that pass **Community Review** undergo editorial verification before entering live tracking:
1. Normalized `feedUrl` duplicate check against active sources.
2. Verification of 3–5 recent headlines, publication dates, and clean extractability.
3. Assignment of source `tier` (`T1`, `T1_5`, `T2`, or `long_tail`) and `participation_mode`.
4. One-sentence rationale naming the geographic or sectoral gap it fills.

---

## 30-Day Quality Review

Live source usefulness is reviewed every 30 days (`fetched / selected / rejected`). Sources with **0% selected items** or **persistent off-topic noise** are demoted or paused.
