# Market Indices Methodology

LabourLens **Market Indices** (`/indices`) are rolling 0–100 directional indicators recomputed hourly from curated public publications.

---

## Available Indices

- **Hiring Momentum Index (`hiring-momentum`)**: Signals reflecting expansion, new openings, and recruitment demand.
- **Layoff Pressure Index (`layoff-pressure`)**: Signals reflecting workforce reductions, restructuring, and hiring freezes.
- **Remote & RTO Friction Index (`remote-rto-friction`)**: Signals reflecting return-to-office mandates, hybrid policy changes, and remote work trends.
- **AI & Skills Shift Index (`ai-skills-shift`)**: Signals reflecting AI adoption, automation impact, and changing skill requirements.

---

## Calculation & Limitations

- Scores are bounded to `0–100` alongside a `7-day delta` (`delta_7d`) and explicit `sample_size`.
- Empty windows safely return `0` without `NaN`.
- **Important limitation:** Media-signal indices measure direction and intensity across tracked sources; they are leading/directional indicators and **do not** replace official government statistics (e.g., BLS, Eurostat, ONS).
