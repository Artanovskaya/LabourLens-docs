# Advertising & Promo Slots Policy

LabourLens keeps editorial intelligence strictly separated from promotional offers. This document defines placement rules, labeling standards, technical safeguards, and governance for the **3 sidebar promo slots** managed via `/admin/promos`.

## 1. Placement & Layout Rules
- **Single fixed zone:** up to **3 compact cards** rendered directly above the **`More`** button in the left desktop sidebar (`SidebarPromoSlots.tsx`).
- **Zero feed interruption:** no popups, interstitials, sticky bottom banners, or fake news cards disguised as articles inside `/`, `/all`, `/daily`, `/items/:id`, or `/reports`.
- **Disabled by default:** slots ship `enabled = false` in migration `0325_promo_slots.sql`. Empty or disabled slots render nothing.

## 2. Transparency & Link Integrity
- Every visible card MUST display both its category **badge** (`Course`, `Club`, `Tool`, `Event`) and an explicit **`Ad`** disclosure tag.
- Every external link uses `rel="noopener noreferrer sponsored"` and `target="_blank"` so search engines and readers clearly distinguish sponsored links from editorial citations.
- Promotional links **never** influence article scoring, rankings, `labor-indices`, `country-intelligence`, `industry-intelligence`, or `research-reports` citations.

## 3. Allowed Content & Security
- Allowed categories: Artanovskaya courses, career clubs/communities, vetted HR/career diagnostics, events, and partner tools relevant to the LinkedIn workforce audience.
- **Strict URL validation:** `isSafePromoUrl()` allows only `https://`, `http://`, or site-relative `/path` URLs (`javascript:`, `data:`, and protocol-relative `//` URLs are rejected).
- **Length limits:** Badge `≤ 24` chars, Title `≤ 60` chars, Subtitle `≤ 90` chars to prevent wrapping or overflow in the `180px` sidebar under `EN`, `RU`, and `中文` locales.

## 4. Governance & Audit Trail
- All edits require an authenticated admin session + CSRF token at `PUT /api/admin/promos/:slot`.
- Every change is logged to the hash-chained `audit_log` under action `promo_slot.update` (`promo:1`, `promo:2`, `promo:3`).
- Optional locale targeting (`all` / `en` / `ru` / `zh`) ensures readers only see offers in an appropriate language.
