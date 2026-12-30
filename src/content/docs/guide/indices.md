---
title: Market Indices Methodology
description: "Methodology for the four hourly 0–100 LabourLens Market Indices:
  Hiring Momentum, Layoff Pressure, Remote & RTO Friction, and AI & Skills
  Shift."
---

LabourLens **Market Indices** (`/indices`) are four rolling **Media Signal Indices** scored from `0` to `100` and recomputed hourly from curated public labour-market publications. They help HR leaders, recruiters, executives, and analysts gauge the direction and intensity of global workforce news at a glance—before monthly government surveys are published.

---

## The Four Indices

| Index | Slug | What It Captures | Primary Signal Cues |
| :--- | :--- | :--- | :--- |
| **Hiring Momentum** | `hiring-momentum` | Expansion, new openings, and active recruitment demand | Hiring waves, talent shortages, new roles, campus recruitment, headcount growth |
| **Layoff Pressure** | `layoff-pressure` | Workforce reductions, restructuring, and cost containment | Layoffs, redundancies, hiring freezes, reorganizations, severance announcements |
| **Remote & RTO Friction** | `remote-rto-friction` | Workplace policy shifts and hybrid-work tension | Return-to-office mandates, badge tracking, hybrid renegotiations, remote-first hiring |
| **AI & Skills Shift** | `ai-skills-shift` | Automation impact and evolving workforce competencies | AI adoption, upskilling/reskilling, role redesign, emerging technical and soft skills |

---

## How Scores Are Computed

Every index is computed on a bounded `0–100` scale using deterministic publication signals rather than black-box sentiment scores:

- **Hourly recomputation:** Rolling snapshots refresh every hour as newly verified public publications enter the feed.
- **Explicit transparency fields:** Each index reports its current score (`0–100`), a **7-day delta** (`delta_7d`) showing short-term movement, and an explicit **`sample_size`** so readers can judge statistical weight immediately.
- **Safe empty windows:** If a lookback window has no matching signals, the score returns `0` cleanly without `NaN` or synthetic interpolation.
- **Public-only evidence:** Only non-suppressed, publicly visible publications contribute to index readings.

:::note[How to Read a Score]
A score of `50` does **not** mean "half of all companies are hiring." Instead, indices measure relative signal intensity across the tracked media window compared with baseline thresholds. Always read the score alongside **`delta_7d`** (direction) and **`sample_size`** (coverage depth).
:::

---

## Official Macro Anchors

To ground media-signal trends in authoritative economic context, `/indices` pairs live LabourLens scores with official macroeconomic benchmarks fetched via `GET /api/indices/macro-anchors`:

| Anchor | Region | Source | Description | Refresh / Cache |
| :--- | :--- | :--- | :--- | :--- |
| **BLS JOLTS** | United States | U.S. Bureau of Labor Statistics | Job Openings and Labor Turnover Survey headline labour-demand benchmark | Cached `6 hours` |
| **Eurostat Vacancy Rate** | European Union (`EU27`) | Eurostat (`jvs_q_nace2`) | Seasonally adjusted EU27 job vacancy rate across business economy sectors | Cached `6 hours` |

These anchors are displayed side-by-side so readers can compare fast-moving news signals against slower, high-precision official surveys.

---

## Shareable Open Graph Cards

Every index supports dynamically rendered **`1200×630` PNG Open Graph cards** designed for crisp previews across newsletters, Slack, X, Telegram, LinkedIn, and HR decks:

- **Overview card:** `/og/indices.png`
- **Per-index card:** `/og/indices/:slug.png` (e.g., `/og/indices/hiring-momentum.png`)

When you share an index link in Slack, newsletters, X, Telegram, LinkedIn, or internal briefings, the preview reflects the live index identity and framing automatically.

---

## What This Measures vs What It Does NOT Measure

| What Market Indices Measure | What Market Indices Do NOT Measure |
| :--- | :--- |
| Direction and intensity of labour-market coverage across curated public sources | Total economy-wide employment, unemployment, or payroll counts |
| Short-term momentum shifts (`delta_7d`) in hiring, layoffs, RTO, and AI topics | Audited corporate headcount changes or confidential HR plans |
| Relative topic pressure supported by an explicit `sample_size` | Job-board posting volume or salary clearing prices |
| Early narrative signals paired with official `BLS JOLTS` and `Eurostat` anchors | A replacement for official government statistics (BLS, Eurostat, ONS, CAPMAS) |

:::caution[Leading Indicator Caveat]
LabourLens Market Indices are **directional media-signal indicators**, not official economic releases. Always corroborate major strategic or compensation decisions with primary national statistical agencies and internal workforce data.
:::

---

## Related Guides

- [Glossary & FAQ](/guide/glossary) — plain-language definitions of *Media Signal Index*, *BLS JOLTS*, and *Eurostat Vacancy Rate*
- [Research Reports Methodology](/guide/research-reports) — how indices feed weekly cited briefs
- [Country Intelligence](/guide/countries) — regional breakdowns paired with global indices
