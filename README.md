# M-Tech — Updated Site (v2)

## What changed vs the live site
- **Arabic by default** (EN switch stays in the header; choice is remembered).
- **Pricing line**: "فحوصاتنا تبدأ من ٦٠٠ ج.م" in the hero + in Pre-Purchase section (EN: "Inspections start from EGP 600"). Final package is confirmed on WhatsApp — no other prices are published.
- **Real sample report**: `docs/sample-report.pdf` (18 A4 pages) — real report, customer name, plate, report no., verify code and QR are hidden; the car model/score/notes stay visible so the work is still credible. Linked from the Pre-Purchase section and from the AI-evaluation dialog.
- **Speed**: 978 KB single HTML → `index.html` (~50 KB) + `css/styles.css` + `js/app.js`; all 21 embedded images extracted to cached files; 5 videos re-encoded to 540p (e.g. battery video 9 MB → ~2.7 MB) with separate posters; Cairo font is now actually loaded (self-hosted, `fonts.css`).
- **SEO/social**: Arabic title/description, canonical, hreflang=ar, Open Graph + Twitter cards with a real 1200x630 cover (`images/og-cover.jpg`), LocalBusiness (`AutoRepair`) JSON-LD with address, geo, hours (Fri = pre-purchase by booking) and `priceRange: EGP 600+`; `robots.txt` + `sitemap.xml` added.
- **Services carousel** auto-advance slowed 1s → 3s (pauses on touch/scroll).
- **PWA that actually works**: `sw.js` (cache-first assets, network-first pages; bump `CACHE_VERSION` in sw.js on every deploy) + manifest with 192/512 PNG icons.
- Removed the stray `/_aistudio-iframe.js` script.
- `<noscript>` fallback + analytics hooks: WhatsApp/call/sample-report clicks are tracked IF you enable GA4 (below).

## Owner TODO (2 minutes, optional)
1. **Google Analytics (optional):** open the site, run in browser console: `localStorage.setItem('mtech_ga4','G-XXXXXXXXXX')` — or ask your developer to hard-code your GA4 ID in `js/app.js` (search `mtech_ga4`). Until then no tracking code loads.
2. **Every deploy:** bump `CACHE_VERSION` at the top of `sw.js` so returning visitors get the new files.
3. **Keep real:** Google rating "5.0" and "3200+ cars" claims are unchanged from your current site — make sure they match your Google profile before publishing.
4. Deploy = upload the whole `MTECH-UPDATED` folder contents to the repo root (keep the folder structure: `css/ js/ images/ media/ docs/ fonts/ icons/`).
   `index-original-backup.html` is your old site — do NOT upload it (or keep it out of the repo root).
