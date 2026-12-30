---
title: Design System & Brand Standard (Light / Dark)
description: Canonical LabourLens design system covering Inter typography, Light
  and Dark hex tokens, Hero gradient, card surface rules, and promo card
  standards for agents.
---

This is the single canonical visual standard shared across **LabourLens** and **LabourLens Docs** (`https://labourlens.artanovskaya.com/`), designed so agents and sibling sites apply identical colors, typography, and gradients with zero drift.

---

## 1. Typography Standard

- **Primary UI Font:** `Inter` (weights `400`, `500`, `600`, `700`, `800`, Latin + Cyrillic, `display=swap`).
- **Monospace Font:** `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", monospace`.
- **Loading (HTML `<head>`):**

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" />
```

- **CSS Font Stacks:**

```css
--font-sans: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
--font-sans-ru: "Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans", Arial, sans-serif;
--font-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", monospace;
```

- **Key Type Rules:**
  - Use `tabular-nums` on every metric, counter, delta, rank, and table number.
  - Keep promotional/badge copy at **`>= 11px`** (never sub-`11px` micro text on clickable cards).
  - Body text stays readable at `14px–15px` (`line-height: 1.5–1.6`); Hero titles use `font-bold` with `tracking-[-0.025em]` and `text-balance`.

---

## 2. Color Tokens (`LabourDocs` Preset)

Exact tokens matching Astro Starlight `src/styles/labour-docs.css` (`preset id: "labour-docs"`):

| Token | Role | Light | Dark |
|---|---|---|---|
| `--bg` | Page Background | `#FFFFFF` | `#1B1B1F` |
| `--surface` | Card Surface | `#F6F6F7` | `#202127` |
| `--sidebar` | Sidebar Background | `#F6F6F7` | `#161618` |
| `--accent` | Primary Brand Accent | `#1D4ED8` | `#60A5FA` |

Additional brand ramp (Docs / Astro Starlight):

| Variable | Light | Dark |
|---|---|---|
| `--sl-color-text-accent` | `#1D4ED8` | `#60A5FA` |
| `--sl-color-accent` | `#1D4ED8` | `#3B82F6` |
| `--sl-color-accent-high` | `#1E40AF` | `#93C5FD` |
| `--sl-color-accent-low` | `rgba(37, 99, 235, 0.12)` | `rgba(96, 165, 250, 0.16)` |

**Mandatory Card Surface Rule:**
- Every neutral content or summary card (including homepage callouts like `Workplace signals`) MUST use **`bg-surface` (`--surface`)** for its background so **Card Surface** theme updates apply uniformly.
- Never replace `--surface` with low-opacity `bg-accent-softer/60` or `bg-accent-soft/25` (invisible at ~3% alpha). Reserve `--accent` for left stripes (`border-l-4 border-l-accent`), icons, active tabs, and primary CTAs.

---

## 3. Hero Title Gradient

Applied to the primary Hero heading (`.hero-gradient-title` in app, `--ll-hero-gradient` in Docs):

```css
/* Light mode */
.hero-gradient-title {
  background-image: linear-gradient(120deg, #1e3a8a 20%, #0f766e 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* Dark mode */
:root[data-theme="dark"] .hero-gradient-title,
html[data-theme="dark"] .hero-gradient-title {
  background-image: linear-gradient(120deg, #93c5fd 20%, #5eead4 100%);
}
```

---

## 4. Promotional Sidebar Card Rules

- **Dimensions:** `156 × 200+ px` single prominent rotating card (Carbon/IAB sidebar standard).
- **Rotation:** `10s` interval (`prefers-reduced-motion: reduce` respected, pause on hover and keyboard focus).
- **Typography:** Badge `11px`, highlight callout (`-30%`, `LIVE`, `NEW`) `18px` bold `tabular-nums`, title `15px` bold (`line-clamp-3`), subtitle `13px` (`line-clamp-4`), full-width CTA `12px`.
- **No noisy `Ad` text** inside the card; external links emit `rel="noopener noreferrer sponsored"`.
- **7 Built-in Contrast Themes:** `indigo` (`#4F46E5`), `emerald` (`#059669`), `amber` (`#F59E0B`), `rose` (`#E11D48`), `dark` (`#171717`), `accent` (`var(--accent)`), `surface` (`--surface`), plus custom `#RRGGBB` with automatic WCAG text contrast (`luminance > 0.58`).

---

## 5. Accessibility & QA Checklist for Sibling Sites

- Support both `Light` and `Dark` themes via `data-theme="dark"` / `.dark`.
- Every interactive control has `focus-visible:ring-2` and semantic HTML (`<section aria-label>`, `aria-pressed`, `aria-current`).
- Zero horizontal overflow on mobile (`375px`) and desktop (`1440px`) across `EN` and `RU` labels.
- Test longer `RU` strings visually before shipping.

**Related Guides:** [How to Contribute & Cite](/guide/community) · [Public Roadmap](/guide/roadmap)
