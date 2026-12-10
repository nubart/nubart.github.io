# English Customers catalog – design notes for the eventual site handoff

The catalog instructions below apply to the maintainer’s current `portfolio/index.html` only. Do not replace it with the reference HTML. Individual story references are listed separately below. Keep all current cards in their existing order, including their destinations, image assets and alt text, descriptions, `filter-*` classes, and optional `data-name`, `data-locality`, and `data-region` overrides. Preserve existing copy, canonical, hreflang, analytics, consent, and schema. Keep publication dates untouched; the reference updates its CollectionPage `dateModified` only.

- Use the shared solid `inner` header and footer and the GUIDE product bar. Keep the existing Request a Quote link as a direct link to Zoho at both desktop and mobile widths. Install `assets/css/nubart-customers.css` and `assets/js/nubart-customers.js`, plus the shared shell updates. Bootstrap CSS supplies `stretched-link`; no Bootstrap JS, AOS, Isotope, Swiper, GLightbox or legacy template CSS/JS is required on this page. Do not remove those files or the legacy `portfolio-customers.css` and `portfolio-filters.js`; translations still use them.
- Use the shared illustrated-card grid with fixed column tracks so a single filtered card stays the same width. Show descriptions at rest, with one stretched title link for linked cards and no hover effect on unlinked cards. Give images intrinsic dimensions and use native lazy loading. No new image files are required.
- Native Country and Type of site selects replace the old chip rows. Keep one filter active at a time, match every old `#value` URL to its option, and announce result counts below the controls. “All Countries” or “All Site Types” clears the filter. Keep all cards accessible without JavaScript, with the unavailable filters hidden.
- Keep the generated CollectionPage/ItemList and stats count markers. The updated `.claude/scripts/generate-portfolio-schema.py` supports both the redesigned `h3` titles and legacy localized `h4` titles, and preserves existing schema dates. Run it after editing the catalog; review any warnings and confirm the structured list matches the visible inventory and links.

## Individual customer story references

The following GUIDE customer pages use the same inner shell and GUIDE navigation, with a shared project-details composition. Keep each page's title, descriptions, customer link, Vimeo URL/title, image, metadata, canonical, hreflang, and BreadcrumbList JSON-LD. The old embedded video is third-party content; it may show a privacy-block screen until Vimeo consent is available.

- `portfolio/albertina-audioguide.html`
- `portfolio/atenea-valencia-audioguide.html`
- `portfolio/sea-life-arizona-audioguide.html`
- `portfolio/alcazar-segovia-audioguide.html`
- `portfolio/antikenmuseum-basel-audioguide.html`
- `portfolio/audioguide-altenberg.html`
- `portfolio/audioguide-johan-cruyff-arena-amsterdam.html`
- `portfolio/bourscheid-castle-audioguide.html`
- `portfolio/british-cemetery-madrid-audioguide.html`
- `portfolio/caesarea-accessible-audioguide.html`
- `portfolio/casa-colorada-chile-audioguide.html`
- `portfolio/caves-campanet-audioguide.html`
- `portfolio/dornier-audioguide.html`
- `portfolio/fc-barcelona-immersive-exhibition-audioguide.html`
- `portfolio/imagine-royal-museums-belgium-audioguide.html`
- `portfolio/koge-museum-audioguide.html`
- `portfolio/ktm-motohall-audioguide.html`
- `portfolio/kunsthaus-kollitsch-audioguide.html`
- `portfolio/musme-audioguide.html`
- `portfolio/national-museum-slovenia-audioguide.html`
- `portfolio/ohio-state-reformatory-audioguide.html`
- `portfolio/polish-aviation-museum-krakow.html`
- `portfolio/state-hall-austrian-library-audioguide.html`
- `portfolio/straat-museum-audioguide.html`
- `portfolio/train-de-la-rhune-audioguide.html`
- `portfolio/tsuruga-port-of-humanity-audioguide.html`
- `portfolio/university-gloucestershire-audioguide.html`
- `portfolio/weegee-espoo-audioguide.html`
- `portfolio/weizmann-house-audioguide.html`

Johan Cruijff ArenA retains its Vimeo lightbox and two original gallery images, including the photographer credit. Keep the GLightbox resources only on that page. The Bourscheid Castle Gumlet iframe remains third-party content.

Install `assets/css/nubart-customer-detail.css` after the shared article styles. Keep the project facts in a static card; use the shared article prose class for existing links and paragraph spacing. Retain each page's GUIDE Terms destination in the footer. No translations or other portfolio details are in scope.

## Verification

Local Chromium checks covered nine viewport widths from 320 to 1920 px, all 40 filters, old deep links, the mobile browse jump, keyboard navigation, hover enter/leave, reduced motion, and desktop/mobile axe. All 228 card records and schema items matched the original. In a fresh 390 px Chromium context with third-party traffic blocked and no scrolling, initial local transfer fell from 7,175 KiB to 586 KiB, including HTML. This is a transfer comparison, not a production speed benchmark.
