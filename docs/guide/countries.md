# Country Intelligence

**Country Intelligence** (`/countries`) groups tracked labour-market signals by country and region so HR teams, recruiters, and leaders can compare markets quickly.

---

## How Signals Are Tagged

- Articles are matched deterministically using country/region keyword and entity detectors across **14 tracked jurisdictions** (`US`, `GB`, `EU`, `DE`, `FR`, `CA`, `AU`, `JP`, `IN`, `SG`, `EG`, `AE`, `SA`) with a safe `GLOBAL` fallback when no single country dominates.
- Each country dossier (`/countries/:code`) displays the currency, region, signal count, and recent tagged public publications (`NOT suppress_original AND visibility = 'public'`).

---

## Caveats

- Coverage volume varies by country depending on tracked English-language sources.
- Signal counts reflect media/source activity, not absolute job-posting volume.
