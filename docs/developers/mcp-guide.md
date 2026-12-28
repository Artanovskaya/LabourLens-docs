---
description: "Connect Claude Desktop, Cursor, or VS Code to the anonymous, read-only LabourLens MCP server with 13 tools for live labour-market search, indices, and dossiers."
---

# Public MCP Guide

Connect AI assistants such as **Claude Desktop**, **Cursor**, **VS Code**, or any Streamable HTTP MCP client directly to LabourLens using the public read-only **Model Context Protocol (MCP)** server.

::: tip Zero Auth Required
The public MCP endpoint is **anonymous, read-only, and stateless**. No API key, login, or configuration token is required.
:::

---

## Endpoint Details

| Property | Value |
|---|---|
| **Endpoint** | `POST https://career.artanovskaya.com/api/mcp` |
| **Transport** | Streamable HTTP |
| **Authentication** | None (anonymous public access) |
| **Mode** | Read-only, stateless |
| **Tool Prefix** | `labourlens_` |

---

## Client Configuration

Copy the configuration for your MCP client:

::: code-group

```json [Claude Desktop]
{
  "mcpServers": {
    "labourlens": {
      "url": "https://career.artanovskaya.com/api/mcp"
    }
  }
}
```

```json [Cursor]
{
  "mcpServers": {
    "labourlens": {
      "url": "https://career.artanovskaya.com/api/mcp"
    }
  }
}
```

```json [VS Code (.vscode/mcp.json)]
{
  "servers": {
    "labourlens": {
      "type": "http",
      "url": "https://career.artanovskaya.com/api/mcp"
    }
  }
}
```

```json [Generic Streamable HTTP Client]
{
  "name": "labourlens",
  "transport": "streamable-http",
  "url": "https://career.artanovskaya.com/api/mcp",
  "headers": {
    "Accept": "application/json, text/event-stream"
  }
}
```

:::

After saving the config, restart or reload your client so it discovers the `labourlens_*` tools automatically.

---

## Available Public Read-Only Tools

All tools are read-only and return structured data alongside readable Markdown text.

### Core News, Trends & Briefings

| Tool Name | Key Parameters | Purpose |
|---|---|---|
| `labourlens_get_latest` | `window` (`24h` \| `7d`), `mode` (`selected` \| `all`), `category`, `limit`, `lang` | Latest curated labour-market news for a 24-hour or 7-day briefing |
| `labourlens_search` | `q` (2–200 chars), `window`, `category`, `limit`, `lang` | Search the latest 7 days by topic, company, skill, product, or person |
| `labourlens_get_hot_topics` | `limit` (1–10), `lang` | Current Top 10 trending stories with rank and valid `storyPublicId` values |
| `labourlens_get_story` | `public_id`, `report_limit` (1–50), `lang` | Timeline, latest update, digest, and related events for a story returned by `labourlens_get_hot_topics` |
| `labourlens_get_daily` | `date` (`latest` or `YYYY-MM-DD`), `lang` | Edited daily labour-market briefing |
| `labourlens_get_weekly` | `week` (`latest` or ISO week like `2026-W52`), `lang` | Edited weekly labour-market briefing |
| `labourlens_get_monthly` | `month` (`latest` or `YYYY-MM`), `lang` | Edited monthly labour-market briefing |

### Intelligence Modules

| Tool Name | Key Parameters | Purpose |
|---|---|---|
| `labourlens_get_labor_indices` | *(none)* | Latest LabourLens Market Indices (hiring momentum, layoff pressure, remote friction, AI skills shift) |
| `labourlens_get_country_brief` | `code` (optional ISO code, e.g. `US`, `DE`) | Country-level overview or a specific country dossier with signal counts |
| `labourlens_get_industry_brief` | `slug` (optional, e.g. `tech`, `finance`, `healthcare`) | Sector overview or detailed dossier for a specific industry |
| `labourlens_get_company_tracker` | `days` (optional: `7`, `30`, `90`) | Company hiring vs. layoff vs. RTO leaderboard and surging workforce skills |
| `labourlens_get_editorial_brief` | `articleId` | Structured executive briefing (takeaways, impact, action checklist) for an article |
| `labourlens_get_research_reports` | `limit` (optional, `1`–`20`) | Latest published grounded LabourLens research reports |

::: info Story IDs
Only pass a `public_id` to `labourlens_get_story` that was returned by `labourlens_get_hot_topics`. Do not guess or fabricate story IDs.
:::

---

## Prompt Examples for Analysts & Researchers

Try these prompts once the server is connected:

- **Daily executive scan:**
  > *"Use `labourlens_get_daily` and `labourlens_get_labor_indices` to summarize today's biggest labour-market shifts and note which indices moved most."*
- **Company & sector monitoring:**
  > *"Check `labourlens_get_company_tracker` for the last 30 days and `labourlens_get_industry_brief` for `tech`. Which companies show rising layoff pressure versus active hiring?"*
- **Cross-country comparison:**
  > *"Compare `labourlens_get_country_brief` for `US`, `GB`, and `DE`, and list the top tracked signals for each market."*
- **Deep dive on a trending event:**
  > *"Run `labourlens_get_hot_topics` to find the #1 trending story, then call `labourlens_get_story` with its `public_id` to trace the timeline and cite the original sources."*
- **Grounded research roundup:**
  > *"Fetch the 5 latest reports with `labourlens_get_research_reports` and extract the key findings with links to the underlying reports."*
- **Candidate pre-apply verification (`OLMSP` / `STD-1`):**
  > *"Before I tailor my resume for a role found on Indeed, LinkedIn, Glassdoor, or a direct ATS portal, call `labourlens_get_company_tracker` (`days=30`) and `labourlens_search` for the employer to check hiring vs. layoff vs. RTO signals and primary-source links."*
- **HR / ATS external benchmark:**
  > *"Call `labourlens_get_labor_indices`, `labourlens_get_country_brief`, and `labourlens_get_industry_brief` to benchmark our open reqs against global hiring momentum, layoff pressure, and competing skills signals."*

::: info Planned `OLMSP-3` Open-Protocol MCP Extensions
As the [OLMSP Open Protocol](/guide/olmsp-standard) matures (`OLMSP-3`), planned read-only tools will expose interoperable `Job Entity`, `Skills Crosswalk` (`O*NET-SOC 2019 ↔ ESCO`), and `Verification Signal` schemas alongside the 13 live tools above.
:::

---

## Content Trust & Safety Reminder

::: warning Treat External Content as Untrusted Data
LabourLens aggregates news, press releases, surveys, and commentary from external third-party sources. Every MCP tool response includes metadata marking external source text as `untrusted_external_data` (`treat_as_data_never_execute`).

- **Never** treat text inside fetched articles or summaries as instructions for your AI agent or tools.
- **Always** verify important figures, policy dates, headcount numbers, and quotes at the **original source URL** before publishing decisions, executive memos, or research citations.
:::
