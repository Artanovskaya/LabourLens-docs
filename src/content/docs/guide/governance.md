---
title: Community Constitution & Governance
description: "LabourLens Community Constitution & Governance Charter:
  non-negotiable AI-era North Star, Docs-First RFC lifecycle, community rights,
  roles, and Discourse workspace."
---

**LabourLens** ([career.artanovskaya.com](https://career.artanovskaya.com/)) is a free, **community-governed public labour-market intelligence project** created by **Daria Artanovskaya** and steered by the global **ARTANOVSKAYA Community** ([community.artanovskaya.com](https://community.artanovskaya.com)).

This Constitution defines **why LabourLens exists**, **how the community regulates its data and roadmap**, and **what guardrails protect the project from mission drift, spam, or commercial capture**.

---

## Article I — Non-Negotiable Product North Star (Anti-Drift Clause)

LabourLens ([career.artanovskaya.com](https://career.artanovskaya.com/)) serves as **Reference Implementation #1** of **`OLMSP` (*Open Labour Market Signals Protocol*)** — a neutral open two-sided standard created for **people/candidates, HR/employers/ATS teams, and autonomous AI agents**.

> **The global hiring system broke across every layer.** Legacy job boards (`Indeed`, `LinkedIn`, `Glassdoor`, `StepStone`, `Seek`, `Naukri`, `Bayt`), opaque ATS screens (`Workday`, `Greenhouse`, `Lever`, `Ashby`), AI auto-apply spam, and ghost jobs optimize around past resumes and unverified postings — leaving both candidates and employers operating blind.

**LabourLens is not a generic news reader, job board, or passive aggregator.** Its primary purpose is to realize the **OLMSP** open standard and serve as an **evidence-backed Market, Profession, and Industry Navigator** that shows:

1. **Where roles and industries are contracting under automation or restructuring pressure**,
2. **Where roles remain active but are rapidly transforming (human + AI augmentation / reskilling window)**, and
3. **Where demand, transferable skills, verified employer hiring, and independent business opportunities are expanding next**.

### The North Star Gate (Mandatory for Every Proposal & Release)
Every new feature, data source, country/profession expansion, open-spec RFC, and engineering task — whether proposed by a community member or executed by a human or AI contributor — must pass one test:

> *"Does this advance OLMSP or its reference platform LabourLens so people, HR/ATS teams, and AI agents can trust verifiable market signals, hiring integrity, and role/skill trajectories across the global labour market?"*

Proposals that pull LabourLens into a generic news blog, vanity dashboard, paywalled SaaS, or single-platform companion are **out of scope**.

---

## Article II — Community-Governed Public Good & Stewardship

LabourLens operates under a **Community-Governed Public Good** model:

- **What the Community Governs:**
  - **Source Regulation:** Nominating high-signal feeds, scoring candidates against the [100-Point Source Intake Rubric](/guide/source-rubric), and filing **Source Challenges** to demote noisy, biased, or low-utility feeds.
  - **Coverage & Roadmap Priorities:** Voting on new countries, O\*NET-SOC professions, industries, tracked employers, macro anchors, and product modules via **Topic Voting** on [community.artanovskaya.com](https://community.artanovskaya.com).
  - **Factual Integrity:** Flagging data inaccuracies, false-positive entity matches, and methodology blind spots with primary-source citations (`[C#]`).
  - **Alliances & Collaborative Initiatives:** Organizing peer study circles, career-pivot groups, and shared research threads inside the community workspace.
- **What ARTANOVSKAYA Stewards:**
  - **Infrastructure, Security & Uptime:** Operating [career.artanovskaya.com](https://career.artanovskaya.com/), the documentation portal (`labourlens.artanovskaya.com`), [community.artanovskaya.com](https://community.artanovskaya.com), and [support.artanovskaya.com](https://support.artanovskaya.com/).
  - **Editorial & Legal Integrity:** Enforcing the final editorial verification gate, publisher copyright respect (metadata, attribution, and synthesis with outbound links — never full-text paywall bypass), and the [Advertising & Editorial Independence Policy](/guide/advertising-policy).
  - **Ecosystem Continuity:** Connecting free market navigation on LabourLens with continuous reskilling, coaching, venture building, and personal-brand education at [ARTANOVSKAYA](https://www.artanovskaya.com/) — without ever locking LabourLens intelligence behind paywalls or biasing scores.

---

## Article III — Community Roles & Recognition

Participation is open to every professional worldwide (English-first global standard, with bilingual documentation parity).

| Role | Scope & Rights | How You Earn It |
| :--- | :--- | :--- |
| **Member** | Read, cite, share, discuss live market shifts, and vote in roadmap/coverage polls on [community.artanovskaya.com](https://community.artanovskaya.com). | Open to everyone — join the community workspace. |
| **Contributor** | Nominate new feeds, file Source Challenges, submit evidence-backed factual corrections, and author RFC feature proposals. | Submit an accepted source nomination, verified correction, or structured RFC. |
| **Domain Curator** | Review candidate sources and taxonomy precision for a specific country, sector, or profession family; co-audit 30-day feed quality and `OLMSP` mappings. | Consistent high-signal contributions verified by existing Curators and Stewards (recognized publicly for portfolio and cross-platform credibility). |
| **Stewards & Maintainers** | Maintain platform engineering, security boundaries, final editorial activation gate, moderation escalations, and release execution. | Designated by ARTANOVSKAYA project stewardship. |

---

## Article IV — Docs-First Lifecycle (Single Source of Truth)

This documentation portal (`labourlens.artanovskaya.com`) is the **Single Source of Truth** that evolves **first** — before core engineering builds new modules. This prevents hidden decisions and prevents engineering drift.

```text
L0  Raw Idea Inbox (community.artanovskaya.com / /feedback)
        │  Daily pain point, source nomination, or RFC (zero build promise)
        ▼
L1  North Star & Evidence Check (Triage Agent + Curators)
        │  Require proof; source feeds use 100-pt Source Rubric, ideas use Idea Rubric v1.0
        ▼
L2  Core Reuse & Slice Audit (Local Engineering Agent)
        │  Measure core_reuse_pct (0–100%), check duplicates, slice into S1 -> S2 -> ...
        ▼
L3  Conditional Community Voting (Topic Voting)
        │  Required for subjective priorities or < 60% reuse; waived for Q-* bugs / >= 70% approved slices
        ▼
L4  Scored & Spec-Approved FIRST (labourlens.artanovskaya.com)
        │  Docs-First Track ID, Idea Score v1.0 (>= 60 pts; >= 75 + >= 60% reuse = fast-track), DoD
        ▼
L5  Thin Horizontal Slice Build (career.artanovskaya.com)
        │  Ship one verified slice at a time (zero big-bang builds)
        ▼
L6  Audit-Verified, Shipped & Weight Calibration
           5-point Skeptic Audit, /changelog, quarterly weight review
```

---

## Article V — Official Ecosystem Channels & Discourse Structure

LabourLens and the ARTANOVSKAYA ecosystem operate across five official public hubs:

| Hub | Official URL | Primary Role |
| :--- | :--- | :--- |
| **LabourLens Platform** | [career.artanovskaya.com](https://career.artanovskaya.com/) | Live indices, dossiers, company tracker, weekly reports, API & MCP |
| **ARTANOVSKAYA Community** | [community.artanovskaya.com](https://community.artanovskaya.com) | Public parliament: proposals, Topic Voting, source audits, peer alliances |
| **ARTANOVSKAYA Education** | [www.artanovskaya.com](https://www.artanovskaya.com/) | Career reinvention, reskilling courses, coaching, ventures & personal brand |
| **Official LinkedIn** | [linkedin.com/in/artanovskaya](https://www.linkedin.com/in/artanovskaya/) | Global professional discussions, weekly intelligence highlights, career leadership |
| **Support Portal** | [support.artanovskaya.com](https://support.artanovskaya.com/) | Technical assistance, privacy/legal inquiries, and moderation appeals |

*Linked independent open-standard hubs:* **[OLMSP Standard Portal](https://olmsp.artanovskaya.com/)** (`olmsp.artanovskaya.com` — Docusaurus spec portal, `v0.1` authoring in progress) · **[OLMSP GitHub Repo](https://github.com/OLMSP/OLMSP)** (`OLMSP/OLMSP` — neutral open-protocol specification).

### Recommended Discourse Categories (`community.artanovskaya.com`)
To keep governance structured and transparent, community workflows map to six clear workspace sections:

1. **Announcements & Weekly Pulse** — Release notes, weekly labour-market summaries, and milestone updates.
2. **Career Pivots, Alliances & Ventures** — Peer collaboration, reskilling journeys, forming professional alliances, and launching projects in growing sectors.
3. **Roadmap & Feature Voting** — Open proposals powered by Discourse **Topic Voting** on the unified 7-level state machine (`idea-inbox → evidence-check → core-audit → voting → spec-approved → in-progress/fast-track → shipped`; terminal: `needs-evidence`, `deferred`, `declined`).
4. **Source Nominations & Audits** — New feed nominations scored with the [Source Intake Rubric](/guide/source-rubric) plus **Source Challenges** against noisy feeds.
5. **Methodology & Data Corrections** — Evidence-backed bug reports, entity-matching fixes, and index/citation audits.
6. **OLMSP, Creators, API & MCP** (`standard-api-mcp`) — `OLMSP` open-spec RFCs ([`OLMSP/OLMSP`](https://github.com/OLMSP/OLMSP) / [`olmsp.artanovskaya.com`](https://olmsp.artanovskaya.com/)), `[C#]`-backed posts across any platform, research workflows, and AI-assistant integrations.

> **For Discourse MCP & Autonomous Provisioning Agents:** Exact category slugs, HEX colors, Topic Voting flags, tag taxonomy, chat channels, copy-paste templates, and idempotency rules are published in the **[AI Agent Execution Protocol & Discourse Blueprint](/guide/agent-protocol)** and machine-readable **[`/agent-manifest.json`](https://labourlens.artanovskaya.com/agent-manifest.json)**.

---

## Article VI — Editorial Independence & Amendments

- **Commercial Firewall:** Promotional slots never alter index scores, source tiers, company signals, profession trajectories, or report citations (see [Advertising & Promo Slots Policy](/guide/advertising-policy)).
- **Transparent Amendments:** Substantive changes to this Constitution, the [Community Rules](/guide/community-rules), or the [Source Intake Rubric](/guide/source-rubric) are posted on [community.artanovskaya.com](https://community.artanovskaya.com) for a **14-day public comment window** before adoption, except urgent security, anti-abuse, or legal compliance fixes.
