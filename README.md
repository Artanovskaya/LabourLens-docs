<p align="center">
  <img src="public/og-labourlens-docs.png" alt="LabourLens Community Documentation" width="100%" />
</p>

# LabourLens Community Documentation

Public documentation and **Docs-First Single Source of Truth** for [**LabourLens by Artanovskaya**](https://career.artanovskaya.com/), published at [**labourlens.artanovskaya.com**](https://labourlens.artanovskaya.com/).

**LabourLens** is a free, community-governed labour-market intelligence platform and **Reference Implementation #1** of **`OLMSP` (*Open Labour Market Signals Protocol*)** — a neutral, two-sided open standard built for candidates, HR/ATS teams, researchers, and autonomous AI agents.

## Why This Documentation Exists

Global hiring and job search have broken across job boards, resumes, ATS filters, AI auto-apply spam, and ghost jobs. Rather than adding another news feed or job board, the ecosystem separates three distinct layers:

1. **Open Standard — [`OLMSP`](https://olmsp.artanovskaya.com/) ([`OLMSP/OLMSP`](https://github.com/OLMSP/OLMSP)):** Neutral open protocol uniting official macro data (`BLS`, `Eurostat`, `OECD`, `ILOSTAT`, `WARN`), hiring-signal verification, `O*NET-SOC ↔ ESCO` task-and-skills graphs, and machine-readable AI-agent contracts.
2. **Reference Platform — [`LabourLens`](https://career.artanovskaya.com/):** Free, evidence-backed market intelligence platform turning 150+ vetted public sources into hourly 0–100 indices, 14 country dossiers, 8 industry briefings, 24 O\*NET-SOC profession dossiers, employer momentum tracking, and `[C#]`-cited weekly research reports.
3. **Education & Community — [`ARTANOVSKAYA`](https://www.artanovskaya.com/) & [`Community`](https://community.artanovskaya.com):** Global governance workspace for source nominations, Topic Voting, methodology audits, career-pivot alliances, and mindset retraining.

This repository contains **only public, community-facing documentation** in full **English (`/`) and Russian (`/ru/`)** parity.

## Who This Documentation Is For

| Audience | Recommended Entrypoints | What You Will Find |
| :--- | :--- | :--- |
| **Professionals & Career Switchers** | [What Is LabourLens?](https://labourlens.artanovskaya.com/guide/overview) · [Start in 5 Minutes](https://labourlens.artanovskaya.com/guide/getting-started) · [OLMSP Open Protocol](https://labourlens.artanovskaya.com/guide/olmsp-standard) | How to read live market indices, check contracting vs. expanding roles (`O*NET-SOC`), verify employer momentum, and run the 7-day career triage protocol. |
| **HR Leaders, Employers & ATS Teams** | [Role Playbooks](https://labourlens.artanovskaya.com/guide/use-cases) · [Market Indices](https://labourlens.artanovskaya.com/guide/indices) · [Company Tracker](https://labourlens.artanovskaya.com/guide/companies) | External macro anchors, sector stress indicators, employer signal benchmarks, and transparent skills-first hiring principles. |
| **Researchers, Analysts & Media** | [How Our Data Works](https://labourlens.artanovskaya.com/guide/how-data-works) · [Research Reports](https://labourlens.artanovskaya.com/guide/research-reports) · [Glossary & FAQ](https://labourlens.artanovskaya.com/guide/glossary) | Clear separation between media signals and official statistics, `[C#]` citation rules, attribution policy, and methodology caveats. |
| **Community Contributors & Curators** | [Constitution & Governance](https://labourlens.artanovskaya.com/guide/governance) · [Source Intake Rubric](https://labourlens.artanovskaya.com/guide/source-rubric) · [Product Roadmap](https://labourlens.artanovskaya.com/guide/roadmap) | How to nominate or challenge sources (100-point rubric), vote on priorities, follow the Docs-First `L0–L6` lifecycle, and review editorial independence rules. |
| **Developers & AI Agents** | [Public MCP Guide](https://labourlens.artanovskaya.com/developers/mcp-guide) · [Data API Reference](https://labourlens.artanovskaya.com/developers/data-api) · [AI Agent Protocol](https://labourlens.artanovskaya.com/guide/agent-protocol) | Anonymous 13-tool read-only MCP server, free authenticated JSON Data API, open Markdown/RSS exports, and Discourse governance blueprint. |

## Official Ecosystem

- **Live Documentation Portal (EN / RU):** [https://labourlens.artanovskaya.com/](https://labourlens.artanovskaya.com/) · [https://labourlens.artanovskaya.com/ru/](https://labourlens.artanovskaya.com/ru/)
- **LabourLens Platform:** [https://career.artanovskaya.com/](https://career.artanovskaya.com/)
- **OLMSP Open Standard Portal:** [https://olmsp.artanovskaya.com/](https://olmsp.artanovskaya.com/)
- **OLMSP Specification Repository:** [https://github.com/OLMSP/OLMSP](https://github.com/OLMSP/OLMSP)
- **ARTANOVSKAYA Community (Governance & Voting):** [https://community.artanovskaya.com](https://community.artanovskaya.com)
- **ARTANOVSKAYA (Education & Coaching):** [https://www.artanovskaya.com/](https://www.artanovskaya.com/)
- **Official LinkedIn Hub:** [https://www.linkedin.com/in/artanovskaya/](https://www.linkedin.com/in/artanovskaya/)
- **Support & Appeals Portal:** [https://support.artanovskaya.com/](https://support.artanovskaya.com/)

## Machine-Readable Entrypoints (AI Agents & Integrations)

- **Compact AI Bootloader:** [`https://labourlens.artanovskaya.com/llms.txt`](https://labourlens.artanovskaya.com/llms.txt)
- **Full Documentation Corpus:** [`https://labourlens.artanovskaya.com/llms-full.txt`](https://labourlens.artanovskaya.com/llms-full.txt)
- **AI Agent JSON Manifest:** [`https://labourlens.artanovskaya.com/agent-manifest.json`](https://labourlens.artanovskaya.com/agent-manifest.json)
- **Public Read-Only MCP Endpoint:** `POST https://career.artanovskaya.com/api/mcp`
- **Public Data API Plans:** `GET https://career.artanovskaya.com/api/data/v1/plans`

## Contributing to the Documentation

Documentation edits follow our **Docs-First** standard and maintain **100% English and Russian parity** (`src/content/docs/` and `src/content/docs/ru/`).

1. Propose substantial methodology, governance, or coverage changes in [ARTANOVSKAYA Community](https://community.artanovskaya.com) or open a pull request.
2. Preview edits locally and verify parity and links before submitting:

```bash
npm install
npm run dev          # local preview
npm run docs:llms    # sync llms.txt, llms-full.txt, and agent-manifest.json
npm run docs:check   # verify EN/RU parity, links, SEO metadata, and public boundaries
npm run build        # verify production output
```

For factual corrections, privacy requests, or moderation appeals, use [support.artanovskaya.com](https://support.artanovskaya.com/).
