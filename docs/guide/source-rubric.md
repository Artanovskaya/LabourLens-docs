---
description: "Public 100-point Source Intake Rubric and two-stage verification workflow governing how institutional and media feeds enter and remain in LabourLens."
---

# Source Intake Rubric & Two-Stage Approval

LabourLens uses a **two-stage source intake funnel** so low-quality or noisy feeds never enter live tracking without review.

---

## Stage 1 — Community Candidates (`labourlens.pages.dev`)

This documentation portal holds the **pre-production candidate rules** (not the live source database). Candidates come from:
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

## Worked Scoring Examples

These two examples show how editors score real nominations against the 100-point rubric.

### Example 1: Strong `T1` institutional feed — Accepted

**Candidate:** An official national statistics office RSS feed publishing monthly labour-force, unemployment, wage-growth, and job-vacancy releases (e.g., an under-covered EU or APAC statistical agency).

| Criterion | Score | Rationale |
|---|---:|---|
| **Institutional Authority** | 28 / 30 | Primary government statistical agency with documented methodology and revision calendar. |
| **Labour-Market Relevance** | 25 / 25 | Every release directly covers employment, wages, hours worked, or vacancies. |
| **Signal-to-Noise Ratio** | 19 / 20 | Nearly all feed entries are scheduled labour-market bulletins; minimal unrelated announcements. |
| **Language & Extractability** | 14 / 15 | Clean, valid English RSS XML with stable canonical URLs, timestamps, and structured summaries. |
| **Cadence & Coverage Gap** | 8 / 10 | Predictable monthly/quarterly schedule filling a country gap not yet covered at `T1` depth. |
| **Total** | **94 / 100** | **`T1` — Accepted (`editorial`)** |

### Example 2: Generic tech aggregator — Rejected

**Candidate:** A broad consumer-tech news aggregator republishing startup launches, gadget reviews, product changelogs, and occasional layoff headlines from other sites.

| Criterion | Score | Rationale |
|---|---:|---|
| **Institutional Authority** | 10 / 30 | Secondary re-aggregator; rarely produces original reporting or primary data. |
| **Labour-Market Relevance** | 8 / 25 | Only a small fraction of headlines touch hiring, layoffs, or skills policy. |
| **Signal-to-Noise Ratio** | 5 / 20 | Heavy daily volume of off-topic gadget, gaming, and funding stories drowns out labour signals. |
| **Language & Extractability** | 12 / 15 | Valid English RSS, though summaries are truncated blurbs pointing to third-party links. |
| **Cadence & Coverage Gap** | 2 / 10 | High frequency, but any real labour event it links is already covered directly by existing sources. |
| **Total** | **37 / 100** | **Reject (`< 50`)** — Reason recorded: *low signal-to-noise; secondary aggregator duplicating existing coverage.* |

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
