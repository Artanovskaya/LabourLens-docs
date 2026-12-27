# LinkedIn Share Kit

Every published Research Report and curated News Item includes a built-in **LinkedIn Share Kit** designed for high-trust, high-engagement LinkedIn distribution.

---

## How to Share a Report or News Item

1. Open a published report at `/reports/:slug` (or `/en/reports/:slug`), or open any curated article at `/items/:id`.
2. Locate the **LinkedIn Share Kit** card (below **Key Takeaways** on reports, or in the item detail view).
3. **Copy LinkedIn Post:**
   - Click **Copy LinkedIn Post**.
   - This copies the pre-formatted data-backed summary (`linkedin_post_en`) together with the canonical public URL (`SITE_URL`, e.g., `https://career.artanovskaya.com/reports/<slug>`).
   - Even if you are browsing the staging admin interface over a LAN IP (`192.168.x.x`), the server injects `SITE_URL` so the copied link always points to the public domain.
4. **Share on LinkedIn:**
   - Click **Share on LinkedIn** to open LinkedIn's share dialog pre-filled with the canonical report URL.

---

## Dynamic 1200×630 Open Graph Cards

Each published report automatically serves a dynamic PNG preview card for LinkedIn link previews:
- `/og/research/<slug>.png` (uses `SITE.locale`, English on LabourLens)
- `/og/en/research/<slug>.png` (explicit English edition)

The card renders the report period kicker, headline, summary, top KPI badge, and verified citation count, with `ETag` / `304 Not Modified` caching.
