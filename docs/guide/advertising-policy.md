# Advertising & Promo Slots Policy

LabourLens keeps editorial intelligence strictly separated from promotional offers. This document defines placement rules, visual standards, technical safeguards, and governance for the **single rotating promo card (up to 5 slots)**.

## 1. Placement & Carousel Logic
- **Single prominent card (156 × 200+ px):** rendered directly above the **`More`** button in the left desktop sidebar (`SidebarPromoSlots.tsx`), aligned to Carbon Ads / IAB readable sidebar proportions (`11px` badge, `15px` title, `13px` subtitle, `12px` full-width CTA button).
- **0 active slots:** renders nothing (clean sidebar).
- **1 active slot:** displayed permanently (no rotation dots, no timer).
- **2–5 active slots:** automatically cycles every **10 seconds** (IAB / NN/g reading window), pausing on hover/focus and respecting `prefers-reduced-motion: reduce`, with clickable dot indicators for manual selection.
- **Zero feed interruption:** no popups, interstitials, sticky bottom banners, or fake news cards disguised as articles inside `/`, `/all`, `/daily`, `/items/:id`, or `/reports`.
- **Disabled by default:** slots ship `enabled = false`. Empty or disabled slots never render.

## 2. Clean Visual Presentation & Link Integrity
- Cards show a clear category **badge** (`Course`, `Club`, `Offer`, `Tool`, `Event`), a concise 2-line **title**, an optional 2-line **subtitle**, and a subtle external arrow icon (`↗`) — **no noisy `Ad` tag** inside the card.
- Every external link uses `rel="noopener noreferrer sponsored"` and `target="_blank"` so search engines cleanly distinguish promotional links from editorial citations.
- Promotional links **never** influence article scoring, rankings, `labor-indices`, `country-intelligence`, `industry-intelligence`, `profession-intelligence`, or `research-reports` citations.

## 3. Allowed Content & Security
- Allowed categories: Artanovskaya courses, discounts/promotions, career clubs/communities, vetted HR/career diagnostics, events, and partner tools relevant to the LinkedIn workforce audience.
- **Strict URL validation:** `isSafePromoUrl()` allows only `https://`, `http://`, or site-relative `/path` URLs (`javascript:`, `data:`, and protocol-relative `//` URLs are rejected).
- **Length limits:** Badge `≤ 24` chars, Title `≤ 60` chars, Subtitle `≤ 90` chars to stay readable across `EN`, `RU`, and `中文` locales.

## 4. Governance & Audit Trail
- All placement changes require authenticated editorial approval and are logged in the audit trail.
- Every change is logged to the hash-chained `audit_log` under action `promo_slot.update` (`promo:1` .. `promo:5`).
- Optional locale targeting (`all` / `en` / `ru` / `zh`) ensures readers only see offers in an appropriate language.
