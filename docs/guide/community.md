---
description: "How to nominate new labour-market feeds, cite LabourLens reports with canonical URLs and [C#] sources, report factual corrections, and use public exports."
---

# Community & Contributing

**LabourLens** is a free public labour-market intelligence platform built for HR leaders, analysts, researchers, and curious readers. You can read, cite, export, and help improve coverage with no paywalls and no mandatory registration.

::: info What LabourLens Is & Is Not
**LabourLens IS:**
- A source-linked labour-market intelligence hub combining official statistics, institutional research, and verified news signals.
- A public reference with transparent scoring rules, canonical URLs, and reproducible `[C#]` primary-source citations.
- Open for programmatic reading through official Markdown, JSON, RSS, and read-only MCP endpoints.

**LabourLens IS NOT:**
- A job board, recruiting agency, or resume database.
- Legal, tax, immigration, or investment advice.
- A paywalled aggregator or a sponsored content feed — promotional placements never affect editorial scores, indices, or citations.
:::

Explore more: [Why LabourLens](/guide/why-labourlens) · [Use Cases](/guide/use-cases) · [Product Roadmap](/guide/roadmap)

---

## 1. How to Nominate a New Labour-Market Source

Help expand coverage across under-represented countries, industries, and occupations:

1. **Check the scoring rubric first.** Review the [Source Intake Rubric](/guide/source-rubric) (100-point scale covering Institutional Authority, Labour-Market Relevance, Signal-to-Noise Ratio, Language & Extractability, and Cadence & Coverage Gap).
2. **Verify it has a clean feed.** Confirm that the candidate offers a working RSS/Atom feed or an official statistical release portal with public titles and summaries (no hard paywall).
3. **Submit via [`/feedback`](https://career.artanovskaya.com/feedback).** Paste the template below into the feedback form so editors can review your nomination quickly:

```text
Type: Source Nomination
Source Name: <Organization or Publication Name>
Feed URL: <https://example.org/rss.xml or official release portal URL>
Country / Industry Gap: <One sentence explaining which region, sector, or occupation this fills>
Sample Headlines (2–3 recent items):
1. <Headline 1> — <YYYY-MM-DD>
2. <Headline 2> — <YYYY-MM-DD>
3. <Headline 3> — <YYYY-MM-DD>
```

Approved candidates move through duplicate checks, headline verification, tier assignment (`T1`, `T1_5`, `T2`), and a 30-day quality review cycle.

---

## 2. How to Cite LabourLens

You can freely reference LabourLens in articles, executive briefings, LinkedIn posts, and academic or policy papers.

### Canonical URLs
Always link directly to the stable canonical page instead of a temporary search or filter view:
- **Reports:** `/reports/:slug`
- **Indices:** `/indices/:slug`
- **Country briefings:** `/countries/:code`
- **Industry briefings:** `/industries/:slug`
- **Profession briefings:** `/professions/:slug`
- **Individual stories:** `/items/:id`

### Verifying `[C#]` Primary-Source Citations
Research reports and briefings attach numbered citation markers (`[C1]`, `[C2]`, …) to specific claims and figures. Before publishing a quote or statistic:
1. Click the `[C#]` marker to jump to its reference entry.
2. Open the linked primary source (for example, BLS, Eurostat, OECD, ILO, or the original employer/news filing) to confirm the exact wording, date, and scope.
3. Cite both the primary source and the LabourLens synthesis when quoting combined cross-source metrics.

### Attribution Format

**Articles, briefings, and research papers:**
```text
Source: LabourLens — "<Page or Report Title>", <Canonical URL>, accessed <YYYY-MM-DD>. Primary data via [C#] <Original Institution>.
```

**LinkedIn posts & the LinkedIn Share Kit:**
- Use the **Share Kit** action on supported report, index, and briefing pages to copy a concise summary with a clean canonical link and Open Graph preview card (`1200×630`).
- Keep any copied statistic paired with its timeframe and primary source name (e.g., *"via LabourLens (citing Eurostat, Q4 2025)"*).

---

## 3. How to Report a Bug, Broken Link, or Factual Correction

If you spot an inaccurate figure, outdated claim, broken outbound link, or display bug, submit a note via [`/feedback`](https://career.artanovskaya.com/feedback) with these details:

```text
Type: Factual Correction | Broken Link | Bug Report
Page URL: <https://career.artanovskaya.com/...>
What is wrong: <Exact sentence, link, or UI behavior>
Expected / Correction: <What it should say or do>
Supporting Source (for corrections): <URL to primary institutional source or official filing>
```

Corrections supported by primary institutional sources are prioritized for editorial verification.

---

## 4. Using LabourLens Programmatically

Developers, researchers, and AI-assistant builders can query structured LabourLens intelligence through documented, read-only interfaces:

- **[MCP Server Guide](/developers/mcp-guide)** — Connect AI assistants and research workflows to the public read-only MCP endpoint (`https://career.artanovskaya.com/api/mcp`) to search signals, fetch latest stories, and read daily/weekly/monthly briefings.
- **[Data API Reference](/developers/data-api)** — Query structured JSON via public `GET /api/v1/*` and authenticated `/api/data/v1/*` endpoints.
- **[Exports & Syndication](/developers/exports)** — Consume clean Markdown (`GET /items/:id/markdown`, `/api/v1/agent/*`), RSS (`/feed.xml` and `/feed/*.xml`), and `1200×630` Open Graph cards (`/og/research/{slug}.png`, `/og/indices/*`).

---

## Editorial Independence

Promotional placements follow our [Advertising & Promo Slots Policy](/guide/advertising-policy). Sponsors and partners cannot purchase rankings, alter index weights, or influence source inclusion.
