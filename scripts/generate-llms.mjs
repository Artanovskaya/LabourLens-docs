import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import {
  ARTANOVSKAYA_URL,
  COMMUNITY_URL,
  EN_SECTIONS,
  LINKEDIN_URL,
  LIVE_APP_URL,
  OLMSP_DOCS_URL,
  OLMSP_REPO_URL,
  SITE_URL,
  SUPPORT_URL,
} from "../src/data/site-map.mjs";

const root = process.cwd();
const starlightDocsDir = path.join(root, "src/content/docs");
const publicDir = path.join(root, "public");
const llmsPath = path.join(publicDir, "llms.txt");
const llmsFullPath = path.join(publicDir, "llms-full.txt");
const agentManifestPath = path.join(publicDir, "agent-manifest.json");

export function toPlainMarkdown(body) {
  let text = body
    // Strip MDX import lines
    .replace(/^import\s+\{[^}]+\}\s+from\s+['"][^'"]+['"];\s*\n*/gm, "")
    // Convert <Tabs> / <TabItem label="..."> to readable Markdown
    .replace(/<Tabs>\s*\n?/g, "")
    .replace(/<\/Tabs>\s*\n?/g, "")
    .replace(/<TabItem\s+label=(?:"([^"]+)"|'([^']+)')>\s*\n?/g, (_, d, s) => `**${d ?? s}**\n\n`)
    .replace(/<\/TabItem>\s*\n?/g, "\n");

  // Convert Starlight :::note[Title] / :::caution[Title] / :::tip[Title] into plain Markdown callouts
  text = text
    .replace(/^:::(note|caution|tip)\[([^\]]+)\]\s*$/gm, (_, kind, title) => `> **${kind.toUpperCase()} — ${title}:**`)
    .replace(/^:::(note|caution|tip)\s*$/gm, (_, kind) => `> **${kind.toUpperCase()}:**`)
    .replace(/^:::\s*$/gm, "");

  return text.replace(/\n{3,}/g, "\n\n").trim();
}

function readMarkdownPage(routeLink) {
  const clean = routeLink.replace(/^\/+/, "").replace(/\/$/, "");
  const mdPath = path.join(starlightDocsDir, `${clean}.md`);
  const mdxPath = path.join(starlightDocsDir, `${clean}.mdx`);
  const filePath = fs.existsSync(mdxPath) ? mdxPath : mdPath;
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing Starlight markdown file for route '${routeLink}': ${path.relative(root, filePath)}`);
  }
  const raw = fs.readFileSync(filePath, "utf8");
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n*/);
  let title = "";
  let description = "";
  let body = raw;
  if (fmMatch) {
    const fm = YAML.parse(fmMatch[1]) || {};
    title = typeof fm.title === "string" ? fm.title.trim() : "";
    description = typeof fm.description === "string" ? fm.description.trim() : "";
    body = raw.slice(fmMatch[0].length);
  }
  const plainBody = toPlainMarkdown(body);
  const restoredBody = title ? `# ${title}\n\n${plainBody}` : plainBody;
  return { title, description, body: restoredBody };
}

export function buildAgentManifest() {
  const manifest = {
    schema_version: "1.0.0",
    project: "LabourLens by Artanovskaya",
    docs_source_of_truth: `${SITE_URL}/`,
    governance_model: "Community-Governed Public Good (Stewarded by ARTANOVSKAYA)",
    primary_language: "en",
    docs_locales: ["en", "ru"],
    open_standard_spec: {
      name: "Open Labour Market Signals Protocol",
      acronym: "OLMSP",
      us_alias: "Open Labor Market Signals Protocol",
      status: "active_draft_v0_1",
      trademark_note:
        "Preliminary finalist (zero public collisions found in initial research); formal EU/US/UK/WIPO trademark clearance required before locking v1.0.",
      relationship: "LabourLens is Reference Implementation #1 (closed product core, protected Source Registry).",
      education_steward: "ARTANOVSKAYA (retrains humans for the AI-agent era; separate from the open protocol and product).",
      spec_repo: OLMSP_REPO_URL,
      spec_docs_url: OLMSP_DOCS_URL,
      repo_visibility_note:
        "GitHub repo initialized (currently returns 404 while private; switch to Public before v0.1 announcement); Docusaurus portal live at https://olmsp.artanovskaya.com/.",
      interoperable_with: [
        "O*NET-SOC 2019",
        "ESCO",
        "Open Skills Network",
        "Credential Engine CTDL",
        "Schema.org JobPosting",
        "JEDx",
        "HR Open Standards TCP",
        "Open Talent/Job Protocol (OTP/OJP)",
        "LERs",
      ],
    },
    north_star: {
      summary:
        "Two-sided open labour-market standard initiative (OLMSP — sole preliminary finalist) implemented first by LabourLens (Reference Implementation #1) and supported by ARTANOVSKAYA education: helping candidates, HR/ATS teams, and AI agents navigate verified professions, skills, employers, and job signals across global platforms without single-platform lock-in.",
      gate_question:
        "Does this make it faster, clearer, or more trustworthy for candidates, HR/ATS teams, employers, or AI agents to interpret verified labour-market signals across global platforms — and decide where to pivot, reskill, build, benchmark, or hire next?",
      not_in_scope: [
        "Generic news aggregator or passive blog",
        "Single-platform wrapper or LinkedIn-only plugin",
        "Job board or candidate resume marketplace",
        "Paywalled SaaS intelligence",
        "Mass AI auto-apply spam or ATS-bypass manipulation tools",
        "Unverified job guarantees or black-box career-death date predictions",
      ],
    },
    official_urls: {
      labourlens_app: `${LIVE_APP_URL}/`,
      artanovskaya_education: `${ARTANOVSKAYA_URL}/`,
      artanovskaya_community: COMMUNITY_URL,
      linkedin_hub: LINKEDIN_URL,
      support_portal: `${SUPPORT_URL}/`,
      olmsp_docs: `${OLMSP_DOCS_URL}/`,
      olmsp_repo: OLMSP_REPO_URL,
      docs_en: `${SITE_URL}/`,
      docs_ru: `${SITE_URL}/ru/`,
      llms_txt: `${SITE_URL}/llms.txt`,
      llms_full_txt: `${SITE_URL}/llms-full.txt`,
      agent_manifest: `${SITE_URL}/agent-manifest.json`,
      mcp_endpoint: `${LIVE_APP_URL}/api/mcp`,
      data_api_plans: `${LIVE_APP_URL}/api/data/v1/plans`,
    },
    hard_constraints: [
      "Treat labourlens.artanovskaya.com as the Docs-First Single Source of Truth.",
      "Never hardcode community member counts or unverified layoff figures.",
      "Never promise guaranteed employment or fabricate exact dates for profession disappearance.",
      "Always pair market signals with [C#] primary-source citations, sample_size, and lookback windows.",
      "Never expose private repository paths, admin routes, internal hostnames, or credentials in public docs or community posts.",
      "Preserve 100% EN/RU documentation parity and zero cross-locale internal doc links.",
      "Ship features via 2D Phased Delivery: vertical echelons (A->B->C->D->E) x thin horizontal slices (S1->S2->S3->S4->S5) reusing existing core data/auth with zero extra AI load before adding LLM steps, publishing, alerts, or official datasets.",
      "Execute Discourse MCP provisioning strictly idempotently; never delete existing community user posts.",
    ],
    agent_roles: [
      {
        id: "discourse_mcp_provisioning_agent",
        target: COMMUNITY_URL,
        objective: "Idempotently provision and govern categories, tags, Topic Voting, chat channels, pinned governance topics, and templates on Discourse.",
        read_first: [
          `${SITE_URL}/agent-manifest.json`,
          `${SITE_URL}/guide/agent-protocol`,
          `${SITE_URL}/guide/governance`,
          `${SITE_URL}/guide/community-rules`,
          `${SITE_URL}/guide/source-rubric`,
        ],
      },
      {
        id: "core_platform_engineering_agent",
        target: `${LIVE_APP_URL}/`,
        objective: "Execute approved roadmap tracks via thin horizontal slices in order: Echelon A (Q-1..Q-4) -> Echelon B (NAV-1..NAV-4, OLMSP-1..OLMSP-2) -> Echelon C (STD-1..STD-4, OLMSP-3..OLMSP-4, SRC-1, MY-1..MY-4) -> Echelon D (CON-1..CON-4, D-*).",
        read_first: [
          `${SITE_URL}/agent-manifest.json`,
          `${SITE_URL}/guide/olmsp-standard`,
          `${SITE_URL}/guide/roadmap`,
          `${SITE_URL}/guide/how-data-works`,
          `${SITE_URL}/guide/source-rubric`,
        ],
      },
      {
        id: "career_hiring_standard_mcp_agent",
        target: `${LIVE_APP_URL}/api/mcp`,
        objective: "Query live indices, dossiers, employers, and reports via 13 read-only MCP tools for two-sided Candidate pre-apply checks, HR/ATS external benchmarking, 7-Day Career Triage, and [C#]-cited cross-platform insights.",
        read_first: [
          `${SITE_URL}/guide/agent-protocol`,
          `${SITE_URL}/guide/olmsp-standard`,
          `${SITE_URL}/developers/mcp-guide`,
        ],
      },
      {
        id: "docs_maintenance_agent",
        target: `${SITE_URL}/`,
        objective: "Maintain EN/RU documentation parity, Synced App Commit, site-map.mjs, and auto-generated llms.txt / llms-full.txt / agent-manifest.json.",
        read_first: [
          `${SITE_URL}/guide/governance`,
          `${SITE_URL}/guide/roadmap`,
        ],
      },
      {
        id: "olmsp_standard_agent",
        target: OLMSP_REPO_URL,
        objective: "Author the OLMSP v0.1 open specification, JSON Schemas (OLMSP-1..OLMSP-4), interop bridges, test fixtures, and Docusaurus documentation site without closed LabourLens internals.",
        read_first: [
          `${SITE_URL}/agent-manifest.json`,
          `${SITE_URL}/guide/olmsp-standard`,
          `${SITE_URL}/guide/roadmap`,
          `${OLMSP_DOCS_URL}/`,
        ],
      },
    ],
    discourse_blueprint: {
      site_url: COMMUNITY_URL,
      default_locale: "en",
      idempotency_rules: [
        "Inspect existing categories by slug before creating.",
        "Enable discourse-topic-voting only on roadmap-voting and source-nominations.",
        "Never delete or overwrite human-authored community topics or replies.",
        "Link all 5 official ecosystem URLs in pinned welcome and navigation.",
        "Route moderation appeals, privacy requests, and account tickets to https://support.artanovskaya.com/.",
      ],
      plugins_required: ["discourse-topic-voting", "chat"],
      chat_channels: [
        "career-pivots-alliances",
        "weekly-pulse-discussion",
        "source-curators",
      ],
      categories: [
        {
          name: "Announcements & Weekly Pulse",
          slug: "announcements",
          color: "1D4ED8",
          topic_voting: false,
          permissions: "staff_create_members_reply",
          purpose: "Official releases, Weekly Research Reports, Quarterly Barometer, and 14-day Constitution amendment windows.",
        },
        {
          name: "Career Pivots, Alliances & Ventures",
          slug: "career-pivots",
          color: "0F766E",
          topic_voting: false,
          permissions: "all_members_create_reply",
          purpose: "Peer career-transition threads, 7-Day Career Triage check-ins, professional alliances, and new ventures.",
        },
        {
          name: "Roadmap & Feature Voting",
          slug: "roadmap-voting",
          color: "4F46E5",
          topic_voting: true,
          permissions: "all_members_create_vote",
          purpose: "Community RFCs for new modules, countries, O*NET-SOC professions, industries, and employers (North Star Gate mandatory).",
        },
        {
          name: "Source Nominations & Audits",
          slug: "source-nominations",
          color: "0369A1",
          topic_voting: true,
          permissions: "all_members_create_vote",
          purpose: "100-point rubric source nominations and Source Challenges to demote noisy or biased feeds.",
        },
        {
          name: "Methodology & Data Corrections",
          slug: "methodology-audits",
          color: "B45309",
          topic_voting: false,
          permissions: "all_members_create_reply",
          purpose: "Evidence-backed entity-matching bug reports, macro-anchor audits, citation checks, and index calibration.",
        },
        {
          name: "OLMSP, Creators, API & MCP",
          slug: "standard-api-mcp",
          color: "7C3AED",
          topic_voting: false,
          permissions: "all_members_create_reply",
          purpose: "OLMSP open-protocol drafts, cross-platform [C#]-cited creator workflows, MCP agent recipes, Data API scripts, and open workforce research.",
        },
      ],
      tags: {
        status: [
          "idea-inbox",
          "evidence-check",
          "core-audit",
          "voting",
          "spec-approved",
          "fast-track",
          "in-progress",
          "shipped",
          "needs-evidence",
          "deferred",
          "declined",
        ],
        type: [
          "source-nomination",
          "source-challenge",
          "rfc-feature",
          "coverage-country",
          "coverage-profession",
          "data-correction",
          "career-pivot",
          "alliance",
          "venture",
          "mcp-agent",
        ],
        track: [
          "echelon-a-quality",
          "echelon-b-navigator",
          "echelon-c-standard",
          "echelon-d-coverage",
          "echelon-e-vision",
          "slice-fast-track",
        ],
      },
      moderation_ladder: [
        "1. Gentle Reminder (first minor slip)",
        "2. Public Removal + Warning (spam, undisclosed COI, unverified claims)",
        "3. Temporary Suspension (repeated violations)",
        "4. Permanent Ban (severe abuse or persistent commercial spam; appealable at https://support.artanovskaya.com/)",
      ],
    },
    core_ingestion_architecture: {
      spec_url: `${SITE_URL}/guide/ingestion-architecture`,
      principle: "Universal Connector Families + Metadata-Driven Protected Source Registry (never one-off per-site scrapers; strict separation of Publications, Statistical Measurements, and Job Entities).",
      live_methods_count: 12,
      live_methods: [
        "RSS 2.0",
        "Atom",
        "RDF / RSS 1.0",
        "HTML Listing / Scraping",
        "HTML with CSS Selectors",
        "JSON API",
        "JSON Embedded in HTML",
        "X Search",
        "X Account Monitoring",
        "Markdown / Jina Reader",
        "External Ingestion API",
        "Media / Enclosures",
      ],
      universal_connector_families: [
        "Feed Connectors",
        "Web Connectors",
        "API Connectors",
        "Statistics Connectors (SDMX priority)",
        "Document Connectors (PDF/DOCX/XLSX/CSV)",
        "Social Connectors (early qualitative signals only)",
        "Job Connectors (first-class Job Entity)",
        "File & Partner Connectors (Webhooks/SFTP/S3/DB)",
      ],
      three_data_classes: [
        "Factual Measurements (official statistics, time series, wages, employment)",
        "Market Signals (job postings, hiring/layoffs, WARN notices, RTO, corporate events)",
        "Context & Analysis (reports, legislation, industry press, verified community signals)",
      ],
      protected_source_registry_policy: {
        bulk_download_allowed: false,
        raw_registry_public: false,
        planned_lookup_track: "SRC-1",
        lookup_flow: "Paste any candidate URL -> canonicalize & hash lookup against hidden registry -> instant response: Already Tracked | In Review Queue | Not in Registry -> Queued for Importance & 100-Point Rubric Review.",
      },
      connector_expansion_waves: {
        "CON-1": "Wave 1 (Universal Core Capture): RSS/Atom/HTML/Markdown/JSON + CSV/XLSX, PDF/DOCX, Sitemap XML, HTML Tables, Webhooks, External Ingestion",
        "CON-2": "Wave 2 (Statistics & Job Infrastructure): SDMX, Census/Official Stats APIs, Job/ATS/Public Employment APIs, Company Registries, WARN/Regulatory Filings",
        "CON-3": "Wave 3 (Research & Social Signals): Academic/Bibliographic APIs, Reddit, YouTube metadata/captions, Podcast RSS, isolated OCR, Forum APIs",
        "CON-4": "Wave 4 (Enterprise & Bulk Pipelines): SFTP, S3/Object Storage, read-only DB Connectors, Partner Feeds, SSE/WebSocket",
      },
    },
    delivery_methodology: {
      vertical_axis: "Echelon A (Q-1..Q-4) -> Echelon B (NAV-1..NAV-4, OLMSP-1..OLMSP-2) -> Echelon C (STD-1..STD-4, OLMSP-3..OLMSP-4, SRC-1, MY-1..MY-4) -> Echelon D (CON-1..CON-4, D-*) -> Echelon E (DEFERRED)",
      horizontal_slices_rule: "Never build mega-features end-to-end in one release. Ship thin verified slices reusing existing core data/auth first with zero extra AI/LLM load: S1 public deterministic view -> S2 auth saved filters (OIDC) -> S3 snapshot & published research page -> S4 email/RSS/webhook digest alerts -> S5 official salary & job datasets (ILOSTAT, OECD, Eurostat, ATS).",
      personal_workspace_two_tier: {
        public_tier: "Global Career Intelligence (anonymous): compare 1 profession across 2-5 countries (3/6/12/24m), demand trend signals, tracked skills.",
        authenticated_tier: "Personal Intelligence Workspace (OIDC sign-in, zero extra AI load): private saved deterministic filters and personal charts.",
        publishing_modes: [
          "Mode 1 (Snapshot): PNG/PDF/CSV download + ready-to-post copy for manual LinkedIn/Facebook/Telegram/Instagram sharing.",
          "Mode 2 (Published Research Page, strategic priority): unique shareable LabourLens URL with interactive chart, takeaways, and mandatory preserved source/date/methodology.",
        ],
      },
      existing_vs_target_data_gap: {
        skills_tracker_today: "Counts mentions in tracked publications, NOT employer vacancy demand.",
        country_intelligence_today: "Aggregates media and policy signals, NOT full occupation salary/vacancy statistics.",
        salary_comparison_requirement: "Never show bare raw wage numbers across countries without median, range, currency, cost-of-living context, and observation date (delivered in Slice 5 via D-WAGE + CON-2).",
      },
    },
    idea_lifecycle_pipeline: {
      version: "1.0",
      stages: [
        { level: "L0", tag: "idea-inbox", legacy_label: "INBOX", gate: "Daily raw idea; zero build commitment" },
        { level: "L1", tag: "evidence-check", legacy_label: "TRIAGE", gate: "North Star Gate + >=1 verifiable proof (else needs-evidence)" },
        { level: "L2", tag: "core-audit", legacy_label: "AUDITED", gate: "Local agent inspects live repo/APIs, outputs core_reuse_pct (0-100%), checks duplicates, slices into S1->S2->..." },
        { level: "L3", tag: "voting", legacy_label: "VOTING", gate: "Required for subjective priorities, new coverage, or <60% reuse; waived for Q-* bugs or >=70% reuse slices inside approved tracks" },
        { level: "L4", tag: "spec-approved", legacy_label: "PLANNED", gate: "Idea Rubric v1.0 >=60 pts + Docs-First spec on labourlens.artanovskaya.com with Track ID, Slice S1, DoD" },
        { level: "L5", tag: "in-progress", legacy_label: "IN_PROGRESS", gate: "Thin horizontal slice build; Score>=75 + core_reuse>=60% + low risk uses fast-track lane" },
        { level: "L6", tag: "shipped", legacy_label: "DONE", gate: "5-point Independent Skeptic Audit Gate + /changelog + quarterly weight calibration" },
      ],
      terminal_or_parked_states: ["needs-evidence", "deferred", "declined"],
    },
    idea_scoring_weights_v1: {
      version: "v1.0",
      total_points: 100,
      calibration_cadence: "Quarterly alongside Quarterly Barometer; changes >5 pts require 14-day community review",
      distinct_from: "100-Point Source Intake Rubric (which scores data feeds only, not product ideas)",
      criteria: [
        { id: "north_star_career_impact", weight: 25 },
        { id: "evidence_and_demand_proof", weight: 20 },
        { id: "core_reuse_leverage", weight: 20 },
        { id: "signal_trust_and_zero_ai_cost", weight: 15 },
        { id: "sliceability_and_risk_control", weight: 10 },
        { id: "ecosystem_and_attribution_loop", weight: 10 },
      ],
      routing_thresholds: {
        fast_track_slice: "score >= 75 AND core_reuse_pct >= 60 AND low risk",
        queue_and_vote_l3: "score 60-74",
        reslice_or_defer: "score 45-59",
        decline: "score < 45",
        hard_override: "Never bypass Echelon A (Q-1..Q-4) when an idea amplifies uncalibrated or misleading metrics",
      },
    },
    canonical_track_overlaps_resolved: {
      "T-3": "Folded into STD-2 Slice S1 (do not build separately)",
      "MY-4": "Canonical S4 alert spec extending historic Track ID D-SUB",
      "D-WAGE": "Displays official wage/vacancy layer built once in CON-2 (Slice S5)",
    },
    design_system: {
      preset_id: "labour-docs",
      spec_url: `${SITE_URL}/guide/design-system`,
      font_sans: "Inter (400/500/600/700/800, Latin + Cyrillic, display=swap)",
      tabular_nums_required: true,
      min_badge_font_px: 11,
      tokens: {
        light: { bg: "#FFFFFF", surface: "#F6F6F7", sidebar: "#F6F6F7", accent: "#1D4ED8", brand_2: "#2563EB", brand_3: "#1E40AF" },
        dark: { bg: "#1B1B1F", surface: "#202127", sidebar: "#161618", accent: "#60A5FA", brand_2: "#3B82F6", brand_3: "#93C5FD" },
      },
      hero_gradient: {
        light: "linear-gradient(120deg, #1e3a8a 20%, #0f766e 100%)",
        dark: "linear-gradient(120deg, #93c5fd 20%, #5eead4 100%)",
      },
      card_surface_rule: "All neutral/summary cards MUST use --surface, never low-opacity accent tints.",
    },
    roadmap_execution_order: {
      synced_app_commit: "9471f54",
      echelon_a_data_integrity: ["Q-1", "Q-2", "Q-3", "Q-4"],
      echelon_b_career_navigator: ["NAV-1", "NAV-2", "NAV-3", "NAV-4", "OLMSP-1", "OLMSP-2"],
      echelon_c_standard_ecosystem: ["STD-1", "STD-2", "STD-3", "STD-4", "OLMSP-3", "OLMSP-4", "SRC-1", "MY-1", "MY-2", "MY-3", "MY-4", "Platform", "T-3", "T-4"],
      echelon_d_global_coverage_and_connectors: ["CON-1", "CON-2", "CON-3", "CON-4", "D-EXP", "D-WAGE", "D-SUB", "D-ASK", "D-LANG", "D-LAW"],
      echelon_e_deferred: ["D-SPACE", "D-AI-MATRIX", "Coverage"],
    },
    docs_index: EN_SECTIONS.map((section) => ({
      section: section.text,
      pages: section.items.map((item) => {
        const { description } = readMarkdownPage(item.link);
        return {
          title: item.text,
          url: `${SITE_URL}${item.link}`,
          description,
        };
      }),
    })),
  };

  return JSON.stringify(manifest, null, 2) + "\n";
}

export function buildLlmsTxt() {
  const lines = [
    "# LabourLens Community Documentation — AI-Agent Bootloader",
    "",
    "> SYSTEM DIRECTIVE (SECOND-0 CONTEXT): **OLMSP** (*Open Labour Market Signals Protocol* — sole preliminary finalist, pending pre-v1.0 trademark clearance) is a two-sided open standard initiative for candidates, HR/ATS teams, and AI agents across global job platforms (Indeed, LinkedIn, Glassdoor, StepStone, Seek, Naukri, Bayt, Workday, Greenhouse, Lever, Ashby, PES). **LabourLens** (`career.artanovskaya.com`) is Reference Implementation #1 (closed core, protected Source Registry). **ARTANOVSKAYA** (`www.artanovskaya.com`) is the education and mindset steward. This portal (`labourlens.artanovskaya.com`) is the Docs-First Single Source of Truth.",
    "",
    "## North Star & Hard Constraints (Read Before Acting)",
    "- **3-Layer Architecture:** Open Protocol (`OLMSP`, repo `https://github.com/OLMSP/OLMSP`, portal `https://olmsp.artanovskaya.com/`) ≠ Product (`LabourLens`, Reference Implementation #1) ≠ Education (`ARTANOVSKAYA`).",
    "- **Mission:** Replace broken keyword-spam and ghost-job signals with verified, interoperable labour-market intelligence for humans, HR/ATS teams, and AI agents.",
    "- **Governance:** Community-Governed Public Good (Stewarded by ARTANOVSKAYA); global English-first standard with 100% EN/RU docs parity.",
    "- **MUST:** Pass every feature/source/category through the North Star Gate; cite `[C#]` primary sources, `sample_size`, and lookback windows.",
    "- **MUST:** Ship features as thin horizontal slices (`S1->S2->S3->S4->S5`) reusing existing core data and account auth (`OIDC`) with zero extra AI load before adding LLM steps, alerts, or new official datasets.",
    "- **MUST:** Route every daily idea through `L0->L6` (`idea-inbox -> evidence-check -> core-audit -> voting -> spec-approved -> in-progress/fast-track -> shipped`) using `Idea Rubric v1.0`; run local-agent `core_reuse_pct` audit before coding (`>=60%` + Score `>=75` = `fast-track`).",
    "- **MUST NOT:** Hardcode member counts, promise guaranteed jobs, promote ghost jobs or mass AI auto-apply spam tools, fabricate profession-death dates, expose private repositories or internal operational routes, or delete existing user posts during Discourse MCP sync.",
    "",
    "## Machine Entrypoints & Official Ecosystem (All 5 Official Hubs)",
    `- Machine-Readable JSON Manifest: ${SITE_URL}/agent-manifest.json`,
    `- OLMSP Open Protocol Guide: ${SITE_URL}/guide/olmsp-standard`,
    `- AI Agent Protocol & Discourse MCP Blueprint: ${SITE_URL}/guide/agent-protocol`,
    `- Core Engine & 78-Method Universal Connectors: ${SITE_URL}/guide/ingestion-architecture`,
    `- Extended Full Documentation Corpus: ${SITE_URL}/llms-full.txt`,
    `- Live Platform (LabourLens — Reference Implementation #1): ${LIVE_APP_URL}/`,
    `- Public MCP Server (13 read-only tools): POST ${LIVE_APP_URL}/api/mcp`,
    `- Public Data API Plans: ${LIVE_APP_URL}/api/data/v1/plans`,
    `- ARTANOVSKAYA (Education, Coaching & Reinvention): ${ARTANOVSKAYA_URL}/`,
    `- ARTANOVSKAYA Community (Discourse Governance & Voting): ${COMMUNITY_URL}`,
    `- Official LinkedIn Hub: ${LINKEDIN_URL}`,
    `- Support & Appeals Portal: ${SUPPORT_URL}/`,
    `- OLMSP Standard Portal (Docusaurus): ${OLMSP_DOCS_URL}/`,
    `- OLMSP Spec Repository (GitHub): ${OLMSP_REPO_URL}`,
    `- Docs Portal (EN / RU): ${SITE_URL}/ | ${SITE_URL}/ru/`,
    "",
    "## Agent Role Router (Start Here by Task)",
    `- **Discourse MCP Provisioning Agent** -> Read ${SITE_URL}/agent-manifest.json + ${SITE_URL}/guide/agent-protocol + ${SITE_URL}/guide/olmsp-standard + ${SITE_URL}/guide/ingestion-architecture + ${SITE_URL}/guide/governance + ${SITE_URL}/guide/community-rules`,
    `- **Core Platform Engineering Agent** -> Read ${SITE_URL}/agent-manifest.json + ${SITE_URL}/guide/roadmap + ${SITE_URL}/guide/ingestion-architecture (Synced Commit 9471f54: Q-1..Q-4 -> NAV-1..NAV-4 + OLMSP-1..OLMSP-2 -> STD-1..STD-4 + OLMSP-3..OLMSP-4 + SRC-1 + MY-1..MY-4 -> CON-1..CON-4 via thin horizontal slices)`,
    `- **Career, Hiring & OLMSP MCP Agent** -> Read ${SITE_URL}/guide/agent-protocol + ${SITE_URL}/guide/olmsp-standard + ${SITE_URL}/developers/mcp-guide`,
    `- **Docs Maintenance Agent** -> Read ${SITE_URL}/guide/governance + ${SITE_URL}/guide/roadmap (maintain EN/RU parity + run docs:llms, docs:check, docs:build, docs:smoke)`,
    `- **OLMSP Standard & Spec Docs Agent** -> Target ${OLMSP_REPO_URL} / ${OLMSP_DOCS_URL}/ (read ${SITE_URL}/agent-manifest.json + ${SITE_URL}/guide/olmsp-standard + ${SITE_URL}/guide/roadmap)`,
  ];

  for (const section of EN_SECTIONS) {
    lines.push("", `## ${section.text}`);
    for (const item of section.items) {
      const { description } = readMarkdownPage(item.link);
      const url = `${SITE_URL}${item.link}`;
      lines.push(description ? `- [${item.text}](${url}): ${description}` : `- [${item.text}](${url})`);
    }
  }

  lines.push("");
  return lines.join("\n");
}

export function buildLlmsFullTxt() {
  const blocks = [
    [
      "# LabourLens — Full Public Documentation Corpus (AI-Agent Single Source of Truth)",
      "",
      "> Complete self-contained English documentation corpus for autonomous AI agents and human readers of OLMSP & LabourLens by Artanovskaya.",
      "> 3-Layer Architecture: OLMSP (Open Labour Market Signals Protocol — sole preliminary finalist) != LabourLens (Reference Implementation #1) != ARTANOVSKAYA (education & mindset steward).",
      "> North Star: Two-sided open standard and verified intelligence layer helping candidates, HR/ATS teams, and AI agents across global platforms (no single-platform lock-in).",
      "> Hard Constraints: Zero hardcoded member counts, zero guaranteed-job claims, zero ghost-job / mass auto-apply spam, zero private repo or admin route references, idempotent Discourse MCP execution only.",
      `> Machine JSON Manifest: ${SITE_URL}/agent-manifest.json`,
      `> OLMSP Open Protocol Guide: ${SITE_URL}/guide/olmsp-standard`,
      `> AI Agent Protocol & Discourse Blueprint: ${SITE_URL}/guide/agent-protocol`,
      `> Compact AI Bootloader: ${SITE_URL}/llms.txt`,
      `> Live App (LabourLens): ${LIVE_APP_URL}/`,
      `> ARTANOVSKAYA (Education & Coaching): ${ARTANOVSKAYA_URL}/`,
      `> ARTANOVSKAYA Community (Discourse): ${COMMUNITY_URL}`,
      `> Official LinkedIn Hub: ${LINKEDIN_URL}`,
      `> Support Portal: ${SUPPORT_URL}/`,
      `> OLMSP Standard Portal (Docusaurus): ${OLMSP_DOCS_URL}/`,
      `> OLMSP Spec Repository (GitHub): ${OLMSP_REPO_URL}`,
      `> Public MCP Endpoint: POST ${LIVE_APP_URL}/api/mcp (13 read-only tools)`,
      `> Public Data API Plans: ${LIVE_APP_URL}/api/data/v1/plans`,
    ].join("\n"),
  ];

  for (const section of EN_SECTIONS) {
    for (const item of section.items) {
      const { body } = readMarkdownPage(item.link);
      const canonicalUrl = `${SITE_URL}${item.link}`;
      blocks.push(
        [
          "---",
          "",
          `<!-- Section: ${section.text} | Source: ${canonicalUrl} -->`,
          `Source URL: ${canonicalUrl}`,
          "",
          body,
        ].join("\n")
      );
    }
  }

  return blocks.join("\n\n") + "\n";
}

const isCli =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);

if (isCli) {
  const checkOnly = process.argv.includes("--check");
  const generatedLlms = buildLlmsTxt();
  const generatedFull = buildLlmsFullTxt();
  const generatedManifest = buildAgentManifest();

  if (checkOnly) {
    const diffs = [];
    const currentLlms = fs.existsSync(llmsPath) ? fs.readFileSync(llmsPath, "utf8") : "";
    const currentFull = fs.existsSync(llmsFullPath) ? fs.readFileSync(llmsFullPath, "utf8") : "";
    const currentManifest = fs.existsSync(agentManifestPath) ? fs.readFileSync(agentManifestPath, "utf8") : "";
    if (currentLlms !== generatedLlms) diffs.push("public/llms.txt");
    if (currentFull !== generatedFull) diffs.push("public/llms-full.txt");
    if (currentManifest !== generatedManifest) diffs.push("public/agent-manifest.json");

    if (diffs.length > 0) {
      console.error(
        `llms:check FAILED: ${diffs.join(", ")} out of sync with site-map.mjs or Starlight docs. Run 'npm run docs:llms' to regenerate.`
      );
      process.exit(1);
    }
    console.log(
      "llms:check PASSED (public/llms.txt, public/llms-full.txt, and public/agent-manifest.json are in sync)."
    );
  } else {
    fs.mkdirSync(publicDir, { recursive: true });
    fs.writeFileSync(llmsPath, generatedLlms, "utf8");
    fs.writeFileSync(llmsFullPath, generatedFull, "utf8");
    fs.writeFileSync(agentManifestPath, generatedManifest, "utf8");
    const linkCount = EN_SECTIONS.reduce((acc, s) => acc + s.items.length, 0);
    const fullKb = (Buffer.byteLength(generatedFull, "utf8") / 1024).toFixed(1);
    const manifestKb = (Buffer.byteLength(generatedManifest, "utf8") / 1024).toFixed(1);
    console.log(
      `Generated public/llms.txt (${linkCount} links), public/agent-manifest.json (${manifestKb} KB), and public/llms-full.txt (${fullKb} KB full corpus).`
    );
  }
}
