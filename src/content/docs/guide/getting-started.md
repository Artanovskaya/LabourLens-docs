---
title: Getting Started in 5 Minutes
description: "Start using LabourLens in 5 minutes: read live 0–100 market
  indices, inspect country and profession dossiers, track company signals, and
  share cited reports."
---

This hands-on tutorial walks you through your first five minutes on **[LabourLens](https://career.artanovskaya.com/)** — Reference Implementation #1 of **`OLMSP`**. By the end, you will know how to read the live market pulse, check role and sector trajectories, evaluate employer signals, share `[C#]`-cited reports anywhere, and optionally sync bookmarks across devices.

:::note[No account required]
Every public intelligence page, report, and methodology guide on [career.artanovskaya.com](https://career.artanovskaya.com/) is free to browse without signing in.
:::

---

## Step 1 — Explore the Live Market Pulse ([`/`](https://career.artanovskaya.com/), [`/indices`](https://career.artanovskaya.com/indices))

1. Open the LabourLens homepage at **[career.artanovskaya.com](https://career.artanovskaya.com/)**. The top **IntelligenceHero** displays a live pulse of the four directional market indices:
   - **Hiring Momentum** (`hiring-momentum`)
   - **Layoff Pressure** (`layoff-pressure`)
   - **Remote & RTO Friction** (`remote-rto-friction`)
   - **AI & Skills Shift** (`ai-skills-shift`)
2. Select any index card or open **[`/indices`](https://career.artanovskaya.com/indices)** to inspect its rolling `0–100` score, `7-day delta`, and sample size.
3. Use **`Ctrl+K`** (or click **Search** in the top header) to jump directly to a topic, company, or news item, and switch interface language (`EN / RU / 中文`) or light/dark theme at any time.

:::tip[Reading directional indices]
Each index measures the direction and intensity of tracked public labour-market publications. Treat sudden moves in `delta_7d` as early media signals to investigate further—always check the `sample_size` alongside the score.
:::

---

## Step 2 — Inspect a Country, Industry, or Profession Dossier

Narrow the global picture to the market you actually care about:

- **Country Intelligence (`/countries`):** Pick one of the **14** tracked jurisdictions (`US`, `GB`, `EU`, `DE`, `FR`, `CA`, `AU`, `JP`, `IN`, `SG`, `EG`, `AE`, `SA`, `GLOBAL`) to review local hiring, policy, compensation, and layoff signals.
- **Industry Intelligence (`/industries`):** Compare sector-level workforce momentum, restructuring pressure, and compensation updates.
- **Profession Intelligence (`/professions`):** See how specific roles are affected by AI adoption, changing skill requirements, and demand shifts.

:::tip[Quick pivot from trends]
Curious what terms are accelerating right now? Open **`/hot`** to scan the deterministic **Workforce Trend Cloud** across `7d` and `30d` windows grouped by **Skills & AI**, **Roles**, **Companies**, and **Policy**.
:::

---

## Step 3 — Check Company Hiring, Layoff, and RTO Signals (`/companies`)

1. Open **`/companies`** to browse the deterministic employer leaderboard.
2. Filter or scan employers across four signal types:
   - **Hiring** — expansion announcements and new openings
   - **Layoffs** — reductions, restructuring, and freezes
   - **RTO** — return-to-office mandates and hybrid policy updates
   - **Skills** — AI transformation and capability shifts
3. Click through to any underlying publication (`/items/:id`) to read its **Editorial Briefing** and verify the original source context.

---

## Step 4 — Read a Grounded Weekly Report & Share Anywhere (`/reports`)

1. Open **`/reports`** to browse published weekly analytical briefs.
2. Notice the clickable **`[C#]`** citation markers next to key takeaways. Click any citation to jump to the exact public source behind that claim.
3. Scroll to the **Methodology & Limitations** block to review the evidence window and sample boundaries before quoting the report.
4. Click the **Universal Share Kit** button (available on both `/reports` and `/items/:id`) to copy a ready-to-post summary paired with the canonical link and 1200×630 Open Graph preview card for any channel (newsletters, Slack, X, Telegram, LinkedIn, or HR decks).

:::tip[1-Minute Quick Path for HR & Employers]
Hiring leaders can jump straight to `/indices` (macro demand & RTO friction) → `/companies` (competitor hiring vs. layoffs) → `/countries` (regional labour policy) before opening requisitions across direct ATS and job boards.
:::

:::note[Reproducible grounding]
Published Research Reports lock their evidence window with a SHA-256 `inputs_hash` and verify every `[C#]` citation against the report's citation table.
:::

---

## Step 5 — Optional Sign-In to Sync Bookmarks

If you want to keep track of saved reports and read items across desktop and mobile:

1. Click **Sign in** in the top navigation bar.
2. Complete sign-in using your account (**`OIDC`**).
3. Your saved items and read status now synchronize automatically across your signed-in devices.

---

## Next Steps

- Explore the neutral standard and the **7-Day Career & Hiring Triage Protocol** in [OLMSP Open Protocol](/guide/olmsp-standard)
- Learn the principles behind LabourLens in [What Is LabourLens?](/guide/overview) and the [Community Constitution](/guide/governance)
- Dive into scoring details in [Market Indices](/guide/indices), [Research Reports](/guide/research-reports), and the [Glossary & FAQ](/guide/glossary)
- Join peer alliances, nominate sources, or vote on priorities at **[community.artanovskaya.com](https://community.artanovskaya.com)**
- Connect an AI assistant or autonomous agent via the [AI Agent Protocol](/guide/agent-protocol), [Public MCP Guide](/developers/mcp-guide), or [Data API Reference](/developers/data-api)
