---
title: "Who LabourLens Helps: Practical Playbooks"
description: Step-by-step LabourLens playbooks for professionals, HR/ATS teams,
  founders, researchers, and cross-platform creators using OLMSP signals and
  citations.
---

**LabourLens** turns global labour-market news, official statistical releases, and employer signals into structured, source-linked intelligence. Because every page serves a different decision, this guide provides five concrete, repeatable workflows tailored to how you actually work.

:::note[Remember What LabourLens Is]
LabourLens is **not** a job board, resume database, or black-box forecasting tool. Every playbook below relies on verifiable public signals, transparent `0–100` Media Signal Indices, official macro anchors, and traceable `[C#]` primary-source citations.
:::

---

## 1. Specialists & Career Pivoters (Junior to Executive)

**Goal:** Stop blasting legacy resumes into contracting niches — verify which roles, skills, industries, and employers are alive, transforming, or expanding, and keep adapting even while employed.

### 10-Minute Weekly Career Navigation Check
1. **Audit role & sector trajectory (`/professions`, `/industries`):** Open your current and adjacent target roles (mapped across **24 O\*NET-SOC 2019** occupations and **8 sectors**) to spot whether hiring signals, restructuring pressure, and AI-tool adoption are strengthening or compressing your niche.
2. **Spot AI & skills shifts (`/hot` and `/indices`):**
   - Scan the **Workforce Trend Cloud** on `/hot` to see which skill clusters are drawing multi-source coverage right now.
   - Check **AI & Skills Shift** (`ai-skills-shift`), **Hiring Momentum** (`hiring-momentum`), and **Layoff Pressure** (`layoff-pressure`) on `/indices` alongside `delta_7d` and `sample_size`.
3. **Compare markets & screen employers (`/countries`, `/companies`):** Filter across **14 jurisdictions** and verify an employer's **Net Momentum** before investing weeks in interviews or relocation.
4. **Act continuously — retrain mindset, don't wait for a layoff:** Turn insights into reskilling, modern positioning, independent projects, and ventures via [ARTANOVSKAYA](https://www.artanovskaya.com/), form peer alliances in [community.artanovskaya.com](https://community.artanovskaya.com), and execute selectively across direct ATS career sites and global job boards (`Indeed`, `LinkedIn`, `Glassdoor`, `StepStone`, `Seek`, `Naukri`, `Bayt`, national PES — see [OLMSP Open Protocol](/guide/olmsp-standard)).

### Practical Output
A grounded career compass: **which legacy niches to avoid**, **2–3 rising skill themes or adjacent roles to pivot into**, **vetted target employers**, and a continuous personal-brand habit.

---

## 2. HR Leaders & Recruiters

**Goal:** Walk into Monday hiring reviews and leadership syncs with concise, external talent-market context—in 10 minutes instead of hours of manual news scanning.

### The 10-Minute Weekly Talent Ritual
1. **Open Market Indices (`/indices`):** Note the current reading, `delta_7d`, and `sample_size` for **Hiring Momentum**, **Layoff Pressure**, and **Remote & RTO Friction**. Compare fast-moving media signals against the official **BLS JOLTS** and **Eurostat Vacancy Rate** anchors.
2. **Track RTO & policy friction (`remote-rto-friction`):** Watch shifts in return-to-office mandates, badge-tracking news, and hybrid-work negotiations to anticipate candidate objections and retention risks.
3. **Scan competitor hiring vs. layoff radar (`/companies`):** Identify companies expanding headcount or announcing restructurings in your talent pool. Always check `totalSignals` alongside Net Momentum so thin coverage is never over-interpreted.
4. **Review country briefings & publish honest skills-first roles (`/countries`):** Before opening requisitions in a new market, check local labour-policy updates, wage news, and macro context — then frame postings around verifiable **tasks & transferable skills** (never stale ghost ads).

### Practical Output
A 3-bullet external market update for hiring managers: *macro demand temperature*, *RTO/policy pressure*, and *notable competitor talent moves*—each backed by a canonical link.

---

## 3. Founders & Executives

**Goal:** Make faster headcount, budgeting, and international expansion decisions with board-ready evidence rather than anecdotes.

### Headcount & Expansion Playbook
1. **Set macro context (`/indices`):** Read **Hiring Momentum** and **Layoff Pressure** side-by-side with **BLS JOLTS** and **Eurostat Vacancy Rate** to calibrate hiring speed and budget posture.
2. **Evaluate regional expansion across 14 markets (`/countries`):** Compare active talent, policy, and economic signals across major hubs—including **`US`**, **`GB`**, **`EU`**, **`DE`**, **`FR`**, **`CA`**, **`AU`**, **`JP`**, **`IN`**, **`SG`**, **`GLOBAL`**, and high-growth **MENA markets (`EG`, `AE`, `SA`)**.
3. **Check sector pressure (`/industries`):** Review your industry's recent signals to separate company-specific friction from broader sector cycles.
4. **Pull board-ready citations (`/reports`):** Open the latest weekly **Research Report** (`/reports/:slug`) for synthesized takeaways backed by numbered `[C#]` primary-source citations and a canonical URL you can paste directly into board decks or investor updates.

### Practical Output
A concise, citation-linked macro slide for board packs, annual headcount plans, or regional market-entry memos.

---

## 4. Labour-Market Researchers & Analysts

**Goal:** Audit primary evidence, verify reproducibility, and pull structured workforce intelligence into downstream notebooks, dashboards, or reports.

### Audit & Data-Pull Workflow
1. **Verify primary sources via `[C#]` citations (`/reports/:slug`):** Click any numbered citation marker (`[C1]`, `[C2]`, …) to inspect the exact reference entry and follow the outbound link to the primary institution (e.g., BLS, Eurostat, OECD, ILO, or original news filing).
2. **Check reproducibility via `inputs_hash`:** Every Research Report records a cryptographic `SHA-256` `inputs_hash` over its exact snapshot of indices, country cohorts, and up to 25 verified public publications—alongside its explicit `generation_mode` (`deterministic`, `llm_grounded`, or `llm_fallback`).
3. **Cross-check official macro anchors (`/indices`):** Pair rolling `0–100` Media Signal Indices with the 6-hour-cached **BLS JOLTS** and **Eurostat (`jvs_q_nace2`)** benchmarks to separate short-term narrative spikes from structural shifts.
4. **Pull structured data programmatically:**
   - Use the **[Data API](/developers/data-api)** (`GET /api/v1/*` and authenticated `/api/data/v1/*`) for JSON feeds.
   - Use **[Exports & Syndication](/developers/exports)** for Markdown (`GET /items/:id/markdown`, `/api/v1/agent/*`) and RSS (`/feed.xml`, `/feed/*.xml`).
   - Connect AI research workflows via the read-only **[MCP Server Guide](/developers/mcp-guide)**.

### Practical Output
Auditable datasets and cited research notes where every figure traces cleanly back to its original publication and snapshot window.

---

## 5. Media Authors, Educators & Cross-Platform Creators

**Goal:** Publish sharp, credible workforce commentary in minutes across newsletters, LinkedIn, X, Telegram, blogs, and university briefs — with crisp visual previews and bulletproof source attribution.

### Share-Ready Publishing Workflow
1. **Start from a verified page:** Pick a timely briefing on `/reports/:slug`, a breaking signal on `/items/:id`, or a role trend on `/professions/:slug`.
2. **Use the Universal Share Kit:** Click the built-in **Share Kit** action on `/reports/:slug`, `/items/:id`, or `/professions/:slug` to copy a concise, ready-to-edit summary paired with the page's clean canonical URL.
3. **Embed `1200×630` Open Graph PNG cards:** Share links or attach the dynamically rendered `1200×630` preview cards (`/og/research/{slug}.png` and `/og/indices/*`) for crisp framing across social feeds, newsletters, blogs, and Slack channels.
4. **Follow attribution rules:** Follow the [Community & Contributing](/guide/community) attribution format—keep every statistic paired with its timeframe, canonical LabourLens URL, and primary institutional source name (e.g., *"via LabourLens (citing Eurostat, Q4 2025)"*).

### Practical Output
High-trust, visually polished posts and articles that invite verification instead of skepticism.

---

## Related Guides

- [How Our Data & Sources Work](/guide/how-data-works) — live coverage, evidence classes, cadence, and honest limitations
- [Market Indices Methodology](/guide/indices) — how the four hourly `0–100` indicators work
- [Research Reports Methodology](/guide/research-reports) — `inputs_hash`, `[C#]` citations, and generation modes
- [Community & Contributing](/guide/community) — citation standards, source nominations, and feedback
