---
title: Research Reports Methodology
description: "Methodology behind weekly LabourLens Research Reports: clickable
  [C#] primary-source citations, SHA-256 inputs_hash reproducibility, and
  deterministic fallback."
---

**Research Reports** (`/reports` and `/reports/:slug`) synthesize LabourLens Market Indices, Country Intelligence cohorts, and curated public publications into structured, share-ready weekly intelligence briefs for HR teams, journalists, universities, and cross-platform creators. Every report is engineered for **reproducibility**, **citation traceability**, and **human editorial accountability**.

---

## How a Report Is Built

Each report follows a strict four-step evidence pipeline:

1. **Deterministic Evidence Window:** Collects the latest hourly index readings, leading country cohorts, and up to **25 verified public publications** (non-suppressed, publicly visible `selected OR eligible` records).
2. **`SHA-256` `inputs_hash`:** Computes a cryptographic SHA-256 digest over the exact input snapshot so editors and readers know whether two runs drew from identical source data.
3. **Structured Synthesis & `[C#]` Citation Validation:** Assembles executive takeaways, key signals, and narrative paragraphs where every factual claim is tied back to numbered citation keys (`[C1]`, `[C2]`, ...) stored in the report's citation table.
4. **Editorial Publication Gate:** Automated generation only creates a private draft. Public visibility on `/reports` requires explicit human editorial approval before release.

---

## Generation Modes Explained

Every report records its exact `generation_mode` so readers always know how the narrative was produced:

| Mode | Meaning | When It Happens |
| :--- | :--- | :--- |
| **`deterministic`** | 100% template- and rule-built directly from the verified evidence window (zero LLM calls) | Default baseline when LLM synthesis is off or unnecessary |
| **`llm_grounded`** | Enhanced narrative prose synthesized with an LLM where **every `[C#]` citation token passes strict validation** | When LLM synthesis is enabled and all citation checks succeed |
| **`llm_fallback`** | Automatic rollback to the safe `deterministic` baseline | Triggered whenever an uncited takeaway or unknown `[C#]` key is detected |

:::note[Zero Uncited Claims]
If the validator encounters even one unsupported `[C#]` reference or an uncited required takeaway, the report **automatically falls back** to `deterministic` rather than publishing unverified prose.
:::

---

## Open Graph Cards & Sharing

Public reports include distribution assets built for press, universities, HR teams, communities, and cross-platform creators:

- **Dynamic `1200×630` OG PNG cards:** Each report serves a dedicated preview image at `/og/research/:slug.png`.
- **`Universal Share Kit`:** One-click copy gives readers a ready-to-share summary with the canonical report URL for newsletters, Slack, X, Telegram, LinkedIn, or policy decks — preserving attribution back to LabourLens and its underlying citations.

---

## What This Measures vs What It Does NOT Measure

| What Research Reports Measure | What Research Reports Do NOT Measure |
| :--- | :--- |
| Multi-source synthesis of up to 25 verified public publications per window | Exhaustive academic literature reviews or proprietary market surveys |
| Reproducible evidence snapshots protected by `SHA-256` `inputs_hash` | Unverified social-media rumors or private company filings |
| Traceable claims checked against explicit `[C#]` citation keys | Formal legal, investment, or macroeconomic forecasting guarantees |

:::caution[Editorial Gate & Attribution]
Research Reports are analytical briefings grounded in tracked public sources. When republishing takeaways, always keep the report's canonical URL and citation context intact.
:::

---

## Related Guides

- [Market Indices Methodology](/guide/indices) — understand the hourly `0–100` signals inside weekly reports
- [Glossary & FAQ](/guide/glossary) — quick reference for *`inputs_hash`*, *`[C#]` citations*, and how to cite LabourLens
- [Community & Participation](/guide/community) — how to share feedback or suggest tracked sources
