---
title: Country Intelligence
description: Country Intelligence across 14 labour-market jurisdictions
  including US, EU, UK, and MENA (Egypt, UAE, Saudi Arabia) with policy, hiring,
  and macro signals.
---

**Country Intelligence** (`/countries`) organizes tracked labour-market signals by country and region so HR teams, recruiters, executives, and policy watchers can compare hiring climates, layoffs, and workplace regulation across markets in seconds.

---

## Tracked Jurisdictions

LabourLens tracks **14 standardized jurisdictions** spanning North America, Europe, Asia-Pacific, MENA, and a global multi-country fallback:

| Code | Jurisdiction | Region | Currency | Typical Signal Focus |
| :--- | :--- | :--- | :--- | :--- |
| `US` | United States | North America | `USD` | BLS releases, big-tech hiring/layoffs, RTO mandates, pay transparency |
| `GB` | United Kingdom | Europe | `GBP` | ONS labour reports, UK wage growth, City/finance hiring, remote policy |
| `EU` | European Union | Europe | `EUR` | Eurostat vacancy rates, EU directives, cross-border AI & labour rules |
| `DE` | Germany | Europe | `EUR` | Industrial/tech staffing, works councils, Bundesagentur updates |
| `FR` | France | Europe | `EUR` | French labour policy, tech hubs, enterprise restructuring |
| `CA` | Canada | North America | `CAD` | StatCan employment trends, immigration/talent policy, Toronto tech |
| `AU` | Australia | Asia-Pacific | `AUD` | Skills shortages, migration rules, Sydney/Melbourne hiring |
| `JP` | Japan | Asia-Pacific | `JPY` | Demographic tightening, wage negotiations, corporate talent reforms |
| `IN` | India | Asia-Pacific | `INR` | IT services hiring, GCC expansion, startup workforce dynamics |
| `SG` | Singapore | Asia-Pacific | `SGD` | Regional APAC HQ demand, work-pass policy, fintech/AI talent |
| `EG` | Egypt | MENA | `EGP` | CAPMAS labour metrics, Cairo tech hubs, regional outsourcing |
| `AE` | United Arab Emirates | MENA | `AED` | Dubai/Abu Dhabi talent visas, financial & AI hub expansion |
| `SA` | Saudi Arabia | MENA | `SAR` | Vision 2030 hiring, Riyadh headquarters shifts, large-scale projects |
| `GLOBAL` | Global / Multi-Country | Global | `USD` | Cross-border surveys, multinational workforce trends, global benchmarks |

---

## How Signals Are Tagged

Country classification is **100% deterministic**—no black-box LLM guessing is required to assign a publication to a jurisdiction:

1. **Keyword & entity matching:** Publication titles, summaries, and tags are scanned against curated jurisdiction patterns (country names, major cities, statistical agencies such as `BLS`, `ONS`, `Eurostat`, `StatCan`, `CAPMAS`, and currency codes).
2. **Source-tag inheritance:** When an article comes from a feed tagged with `country:<code>`, that jurisdiction is added with a deterministic confidence score (`0.75`) if not already matched directly from text.
3. **Multi-country tagging:** A single publication can match more than one jurisdiction (for example, an EU directive affecting both Germany and France).
4. **Safe `GLOBAL` fallback:** When no single country dominates the text or source metadata, the publication is assigned `GLOBAL` (`0.60` confidence) so global research stays discoverable without skewing local counts.

:::note[Reproducible Confidence]
Every tag stores a numeric confidence value (`0.90` / `0.85` for direct text rules, `0.75` for source-tag rules, `0.60` for `GLOBAL` fallback).
:::

---

## Country Dossier Structure (`/countries/:code`)

Each jurisdiction page (`/countries/:code`, for example `/countries/US` or `/countries/AE`) serves as a focused regional dossier containing:

- **Jurisdiction metadata:** ISO/region code, full name, geographic region, and reference currency.
- **Total signal volume:** Count of tagged public publications for that jurisdiction.
- **Recent public publications:** Up to 30 of the latest publicly visible, non-suppressed articles matching the country, ordered by timeline date with score, category, and tagging confidence.

---

## What This Measures vs What It Does NOT Measure

| What Country Intelligence Measures | What Country Intelligence Do NOT Measure |
| :--- | :--- |
| Relative media and policy signal volume by jurisdiction | Absolute national job-posting counts or unemployment rates |
| Regional comparison of hiring, layoff, and regulatory news | Non-English local news ecosystems not yet in the source mix |
| Multi-market coverage using deterministic, auditable tags | Exact country-level headcount of multinational announcements |

:::caution[Coverage Balance Note]
Signal volume reflects the composition of active tracked sources. Larger English-language media ecosystems (such as `US` and `GB`) naturally produce more articles than smaller regional markets. Compare **trends over time** within a market rather than raw counts alone.
:::

---

## Regional Job Ecosystems & Standards Alignment (`OLMSP-2` / `OLMSP-3`)

Because labour markets operate through distinct regional boards, taxonomies, and public agencies, LabourLens avoids single-platform assumptions and aligns with the open [OLMSP Protocol](/guide/olmsp-standard):

- **North America (`US`, `CA`):** `BLS`, `O*NET-SOC 2019`, `StatCan`, `WARN` notices, alongside boards and ATS platforms such as `Indeed`, `LinkedIn`, `Glassdoor`, `Workday`, and `Greenhouse`.
- **European Union & UK (`EU`, `DE`, `FR`, `GB`):** `Eurostat`, `ESCO`, `Bundesagentur`, `ONS`, `EURES`, and regional hubs like `StepStone` alongside global boards.
- **Asia-Pacific (`AU`, `IN`, `SG`, `JP`):** National statistical and PES portals alongside major regional boards including `Seek` (AU/APAC) and `Naukri` (IN).
- **MENA (`EG`, `AE`, `SA`):** `CAPMAS`, `MOHRE`, regional vision/talent-policy trackers, and hubs such as `Bayt` alongside global boards and direct corporate ATS portals.

Planned tracks `OLMSP-2` (`O*NET-SOC ↔ ESCO` crosswalk) and `OLMSP-3` (open protocol adapters) standardize cross-region signals without locking users into one platform.

---

## Related Guides

- [OLMSP Open Protocol](/guide/olmsp-standard) — cross-region, multi-platform standard for humans, HR, and AI agents
- [Market Indices Methodology](/guide/indices) — how global signals pair with `BLS JOLTS` and `Eurostat` anchors
- [Industry Intelligence](/guide/industries) — slice workforce signals by economic sector
- [Research Reports Methodology](/guide/research-reports) — weekly briefs combining top country cohorts
