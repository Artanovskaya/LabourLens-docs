# LabourLens Overview

**LabourLens** by Artanovskaya is an evidence-backed labour-market intelligence platform designed for HR leaders, recruiters, executives, analysts, and the LinkedIn community.

---

## Core Intelligence Surfaces

- **News & Stories (`/`, `/hot`, `/stories`, `/topics`)**: Curated workforce, hiring, layoff, compensation, and regulatory updates clustered into stories with daily, weekly, and monthly briefings.
- **Market Indices (`/indices`)**: Hourly rolling 0–100 directional indicators computed from tracked labour-market publications.
- **Country Intelligence (`/countries`)**: Hiring, policy, compensation, and layoff signal dossiers grouped by country and region.
- **Research Reports (`/reports`)**: Grounded weekly analytical briefs with clickable `[C#]` citations, methodology, limitations, dynamic 1200×630 Open Graph cards, and the **LinkedIn Share Kit**.
- **Data API (`/developers`)**: Authenticated JSON endpoints (`/api/data/v1/*`) with RPM sliding windows and atomic monthly UTC quotas.

---

## Public vs Admin Access

- Public reading pages require no login.
- Administrative operations live behind `/admin` (**Admin MSP**) and governed **Admin MCP** tokens.
