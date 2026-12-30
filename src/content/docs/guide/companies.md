---
title: Company Tracker
description: "Company Tracker methodology: deterministic employer leaderboard
  for hiring, layoffs, return-to-office mandates, net momentum, and surging
  workforce skills."
---

**Company Tracker** (`/companies`) turns daily labour-market publications into a deterministic employer leaderboard. Instead of scanning hundreds of headlines manually, recruiters, competitive-intelligence teams, and HR leaders can see which major employers are generating **Hiring**, **Layoffs**, or **RTO / Hybrid** signals—and which skills keep showing up beside them.

---

## API & Lookback Window

Company Tracker is powered by a single transparent endpoint:

```text
GET /api/companies?days=<window>
```

The response includes:
- **`windowDays`:** The active lookback window applied to public publications.
- **`scannedArticles`:** Total number of publicly visible publications analyzed during that window.
- **`companies`:** Ranked list of tracked employers with their signal counts, `netMomentum`, `dominantSignal`, and a direct link to the latest matching article.

---

## Deterministic Signal Taxonomy

Every mention of a tracked employer is classified **without LLM calls** using explicit pattern rules across four mutually clear signal types:

| Signal Category | Meaning | Examples of Triggering Coverage |
| :--- | :--- | :--- |
| **`Hiring`** | Expansion or active talent demand | New openings, engineering hub launches, large-scale recruiting campaigns |
| **`Layoffs`** | Workforce contraction or cost cutting | Restructuring, job cuts, redundancies, division closures, hiring freezes |
| **`RTO / Hybrid`** | Workplace model changes | Return-to-office mandates, days-in-office policies, hybrid disputes |
| **`Neutral`** | General employer coverage | Executive appointments, culture studies, policy statements without direct headcount direction |

Alongside company mentions, the tracker extracts a **tracked skills leaderboard** so readers can spot which capabilities (such as AI engineering, cloud, or cybersecurity) dominate employer news in the same window.

---

## Understanding `netMomentum` & `dominantSignal`

Each employer row summarizes activity with compact, auditable metrics:

- **`hiringCount`**, **`layoffCount`**, **`rtoCount`:** Raw count of matching publications per signal category within the selected window.
- **`totalSignals`:** Total tracked mentions for that employer across the lookback period.
- **`netMomentum`:** Directional balance comparing positive expansion signals (`Hiring`) against contraction pressure (`Layoffs`). Positive values indicate hiring-heavy coverage; negative values indicate layoff-heavy coverage.
- **`dominantSignal`:** The single signal category representing the strongest share of that employer's recent coverage (`Hiring`, `Layoffs`, `RTO / Hybrid`, or `Neutral`).
- **Latest evidence link:** Every ranked company links directly to the most recent matching public article so readers can verify context before citing a signal.

:::note[Reading `netMomentum` Safely]
An employer with `netMomentum = +1` from `1` article is very different from one with `netMomentum = +1` from `15` articles. Always check **`totalSignals`** alongside `netMomentum` and `dominantSignal` before drawing conclusions.
:::

---

## What This Measures vs What It Does NOT Measure

| What Company Tracker Measures | What Company Tracker Does NOT Measure |
| :--- | :--- |
| Public media signals tied to named employers over a rolling window | Total corporate headcount or confidential net-new employee counts |
| Directional balance (`netMomentum`) between Hiring and Layoffs news | Internal retention, attrition, or unannounced restructuring |
| Co-occurring skills trends across the scanned article set | Verified active job requisitions on a company's career portal |

:::caution[Media Amplification Caveat]
Large global brands receive disproportionately high press coverage. One headline about a major enterprise can generate multiple syndicated articles, so treat Company Tracker as a **directional narrative radar**, not an audited headcount ledger.
:::

---

## How Company Tracker Implements `OLMSP` (`STD-1` & `OLMSP-1`)

Company Tracker is one of LabourLens's earliest reference views for the open [OLMSP Protocol](/guide/olmsp-standard):
- **Pre-apply & hiring verification (`STD-1`):** Candidates and HR benchmark teams can pair employer `netMomentum` with layoff/hiring signals before spending hours applying to or benchmarking a role.
- **Entity & signal separation (`OLMSP-1`):** Planned open-protocol schemas formalize employer verification fields (direct careers/ATS origin, active hiring vs. restructuring flags, and primary-source provenance) separately from media sentiment.

---

## Related Guides

- [OLMSP Open Protocol](/guide/olmsp-standard) — open standard principles behind employer trust and signal verification
- [Industry Intelligence](/guide/industries) — zoom out from single employers to 8 economic sectors
- [Glossary & FAQ](/guide/glossary) — clear definitions of *Net Momentum* and *Media Signal Index*
- [Editorial Briefings & Trend Cloud](/guide/briefings) — explore emerging skills and company mentions on `/hot`
