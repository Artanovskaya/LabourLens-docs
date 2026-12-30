---
title: Community & Contributing
description: How to nominate new labour-market feeds, cite LabourLens reports
  with canonical URLs and [C#] sources, report factual corrections, and use
  public exports.
---

**LabourLens** ([career.artanovskaya.com](https://career.artanovskaya.com/)) is a free, **community-governed labour-market intelligence and career navigation project** steered by the global **ARTANOVSKAYA Community** ([community.artanovskaya.com](https://community.artanovskaya.com)). You can read, cite, export, nominate or challenge sources, and vote on roadmap priorities with no paywalls and no mandatory registration.

:::note[What LabourLens Is & Is Not]
**LabourLens IS:**
- An evidence-backed career, profession, and industry compass for the AI-agent era combining official statistics, institutional research, and verified news signals.
- A community-governed public reference with transparent scoring rules, canonical URLs, and reproducible `[C#]` primary-source citations.
- Open for programmatic reading through official Markdown, JSON, RSS, and read-only MCP endpoints.

**LabourLens IS NOT:**
- A job board, recruiting agency, or resume database.
- Legal, tax, immigration, or investment advice.
- A paywalled aggregator or a sponsored content feed — promotional placements never affect editorial scores, indices, or citations.
:::

Explore governance & templates: [Constitution & Governance](/guide/governance) · [AI Agent Protocol & Discourse Templates](/guide/agent-protocol) · [Community Rules](/guide/community-rules) · [OLMSP Open Protocol](/guide/olmsp-standard) · [Product Roadmap](/guide/roadmap)

---

## 1. How to Nominate or Challenge a Labour-Market Source

The community actively regulates source coverage across under-represented countries, industries, and occupations:

1. **Check the scoring rubric first.** Review the [Source Intake Rubric](/guide/source-rubric) (100-point scale covering Institutional Authority, Labour-Market Relevance, Signal-to-Noise Ratio, Extractability & Format Fit, and Cadence & Coverage Gap) and our [Community Rules](/guide/community-rules) (mandatory Conflict-of-Interest disclosure).
2. **Verify it has a clean feed.** Confirm that the candidate offers a working RSS/Atom feed or an official statistical release portal with public titles and summaries (no hard paywall).
3. **Post publicly in [ARTANOVSKAYA Community](https://community.artanovskaya.com)** (category *Source Nominations & Audits*) so peers and Domain Curators can review and upvote — or submit quickly via [`/feedback`](https://career.artanovskaya.com/feedback):

```text
Type: Source Nomination (or Source Challenge)
Source Name: <Organization or Publication Name>
Feed URL: <https://example.org/rss.xml or official release portal URL>
Affiliation / COI: <None, or explicitly disclose any employer/client link>
Country / Industry / Role Gap: <One sentence explaining which region, sector, or profession this fills — or why an existing feed should be demoted>
Sample Headlines (2–3 recent items):
1. <Headline 1> — <YYYY-MM-DD>
2. <Headline 2> — <YYYY-MM-DD>
3. <Headline 3> — <YYYY-MM-DD>
```

Approved candidates move through duplicate checks, headline verification, tier assignment (`T1`, `T1_5`, `T2`), and a 30-day quality review cycle. Any member may also file a **Source Challenge** to pause or demote a noisy feed.

---

## 2. How to Cite LabourLens

You can freely reference LabourLens in articles, executive briefings, HR decks, newsletters, social posts (LinkedIn, X, Telegram, Slack, YouTube), and academic or policy papers.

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

**Social posts, newsletters & the Universal Share Kit:**
- Use the **Universal Share Kit** action on supported report, index, and briefing pages to copy a concise summary with a clean canonical link and Open Graph preview card (`1200×630`) ready for LinkedIn, X, Slack, Telegram, newsletters, or HR decks.
- Keep any copied statistic paired with its timeframe and primary source name (e.g., *"via LabourLens (citing Eurostat, Q4 2025)"*).

---

## 3. How to Report a Bug, Broken Link, or Factual Correction

If you spot an inaccurate figure, false-positive entity match, outdated claim, broken outbound link, or display bug, post it in *Methodology & Data Corrections* on [community.artanovskaya.com](https://community.artanovskaya.com) or submit directly via [`/feedback`](https://career.artanovskaya.com/feedback):

```text
Type: Factual Correction | Broken Link | Bug Report
Page URL: <https://career.artanovskaya.com/...>
What is wrong: <Exact sentence, entity tag, link, or UI behavior>
Expected / Correction: <What it should say or do>
Supporting Source (for corrections): <URL to primary institutional source or official filing>
```

Corrections supported by primary institutional sources are prioritized for editorial verification. For private safety, privacy, or moderation inquiries, contact [support.artanovskaya.com](https://support.artanovskaya.com/).

---

## 4. Using LabourLens Programmatically

Developers, researchers, and AI-assistant builders can query structured LabourLens intelligence through documented, read-only interfaces:

- **[MCP Server Guide](/developers/mcp-guide)** — Connect AI assistants and research workflows to the public read-only MCP endpoint (`https://career.artanovskaya.com/api/mcp`) to search signals, fetch latest stories, and read daily/weekly/monthly briefings.
- **[Data API Reference](/developers/data-api)** — Query structured JSON via public `GET /api/v1/*` and authenticated `/api/data/v1/*` endpoints.
- **[Exports & Syndication](/developers/exports)** — Consume clean Markdown (`GET /items/:id/markdown`, `/api/v1/agent/*`), RSS (`/feed.xml` and `/feed/*.xml`), and `1200×630` Open Graph cards (`/og/research/{slug}.png`, `/og/indices/*`).

- **[AI Agent Protocol & Discourse Blueprint](/guide/agent-protocol)** — Machine-executable contract (`agent-manifest.json`) with exact Discourse categories, tags, and copy-paste nomination/RFC templates.

---

## 5. Quarterly Industry Barometer & Domain Curators Ledger

Beyond daily signals, the ARTANOVSKAYA Community elevates the broader workforce-intelligence ecosystem through two open public initiatives:

- **Quarterly AI-Era Professions & Skills Barometer (CC-BY):** Every quarter, Domain Curators and Stewards publish an open, `[C#]`-cited synthesis of 90-day role trajectories, contracting vs. expanding O\*NET-SOC ↔ ESCO occupations, and macro benchmarks in `announcements` on [community.artanovskaya.com](https://community.artanovskaya.com) — free for journalists, universities, HR/ATS teams, job-board builders, and cross-platform creators to cite.
- **Domain Curators & Contributors Ledger:** Contributors whose source nominations, verified Source Challenges, factual corrections, RFCs, or `OLMSP` open-protocol drafts ship into LabourLens or the open specification receive public recognition across [community.artanovskaya.com](https://community.artanovskaya.com) and release changelogs — verifiable proof of domain leadership across any career profile or hiring portfolio.

---

## Editorial Independence & Official Channels

Promotional placements follow our [Advertising & Promo Slots Policy](/guide/advertising-policy). Sponsors and partners cannot purchase rankings, alter index weights, or influence source inclusion.

- **Live App:** [career.artanovskaya.com](https://career.artanovskaya.com/) · **Community:** [community.artanovskaya.com](https://community.artanovskaya.com) · **Education & Coaching:** [www.artanovskaya.com](https://www.artanovskaya.com/) · **LinkedIn:** [linkedin.com/in/artanovskaya](https://www.linkedin.com/in/artanovskaya/) · **Support:** [support.artanovskaya.com](https://support.artanovskaya.com/) · **OLMSP Portal:** [olmsp.artanovskaya.com](https://olmsp.artanovskaya.com/) · **OLMSP GitHub:** [github.com/OLMSP/OLMSP](https://github.com/OLMSP/OLMSP)

**Related Guides:** [Design System (Light / Dark)](/guide/design-system)
