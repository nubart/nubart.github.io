# Apply the English Nubart GUIDE design

- **Nubart baseline:** `8dfb6967` (`nubart/nubart.github.io`, `master`).
- **Only page in scope:** `audio-guides/index.html`.

Use the current Nubart page as the source of truth. Apply the structural and class changes from the reference rather than overwriting the live HTML. Keep current copy, destinations, title/meta tags, canonical, hreflang, analytics, and JSON-LD. The fork's `dateModified` is not part of the handoff. Do not edit other pages or languages, commit, push, or deploy during the apply task.

## Files and order

| File | Role |
| --- | --- |
| `assets/css/nubart.css` | Shared design tokens and primitives |
| `assets/css/nubart-chrome.css` | Shared header, footer, and landing patterns |
| `assets/css/nubart-guide.css` | GUIDE-specific styles |
| `assets/js/nubart-chrome.js` | Shared native menu, video lightbox, and Zoho focus behavior |
| `assets/js/nubart-hubspot.js` | Shared deferred sample/demo forms and submit-button styling |
| `assets/img/icons/nubart-icons.svg` | Shared local icon sprite, including GUIDE icons |
| `assets/img/guide/pilot/hero-480.webp`, `hero-768.webp`, `hero-1280.webp` | Responsive versions of the existing museum hero |
| `assets/img/guide/pilot/hero-product-trim.webp` | Unframed product cutout with its outer transparency trimmed |

Keep `style.css`, `custom.css`, Bootstrap CSS, GLightbox (CSS and JS), the Zoho lightbox (CSS and JS), and cookie consent. The six FAQ controls use the shared heading-preserving accordion; do not load the Bootstrap JavaScript bundle. Load the three Nubart CSS files above in order after the existing styles; load deferred Nubart scripts in order after GLightbox. The rest of the imagery is already present in Nubart's repo. Do not copy `_headers`, screenshots, fork settings, or this page's full reference as a replacement.

## Apply to the current page

1. Add `nb-theme nb-chrome nb-guide` to the body, with the reference's `data-nb-form-*` labels. Adopt the shared `nubart:header` and `nubart:footer` blocks and the adjacent skip/back-to-top controls. Keep GUIDE's original footer Terms link (`terms-conditions.html`), its active product entry, and GUIDE's mobile product links inside `nubart:mobile-items`. Keep the mint GUIDE product bar separate from the header.
2. Apply the reference hero `<picture>`, the `.nb-section` and `.nb-grid` layouts, the delivery and capabilities cards, and the closing business-model section. Keep the two closing actions in the `nb-guide-end__actions` stack. Use the shared `.nb-accordion--controlled` in the two GUIDE FAQ groups, with labels and icons in their own slots and each panel assigned to its single-open group. Carry all current headings, labels, links, and copy into the new structure. The existing sample link moves into the hero; portfolio tiles combine duplicate image/details links while keeping each destination. Reviews use a scrollable layout on phone widths, with all original reviews present.
3. Preserve `#main`, `#samples`, `#delivery-options`, `#concerns`, `#business`, and the existing FAQ targets. Keep both Vimeo destinations and `ZohoLightbox.init()` with GUIDE's existing URL; apply `data-nb-quote` to its triggers. For `#samples`, keep HubSpot region `na1`, portal `2430134`, and form `ffc6d291-6706-43bd-9a9b-32d6292f9602` and use the reference's `data-nb-hubspot*` hooks instead of a second inline form initialization. Keep the same-origin form styling hook so the actual HubSpot submit uses the shared button and motion tokens. Keep the break-even calculator destination `monetise-museum-audio-guide.html`; the calculator page and its scripts are out of scope.
4. Remove only this page's old AOS, Swiper, Isotope, lazysizes, icon-font, and `main-min.js` includes once the old markup is replaced. Retain the existing HubSpot tracking, Plausible/GTM, and cookie preference behavior. Keep one copy of the existing cookie consent module. The component sync tool is optional and does not change how the site publishes.

## Verify

Every interactive element must use the shared duration and easing tokens in `assets/css/nubart.css`: 220 ms for hover feedback (including underline lines) and panel fades; 260 ms for disclosure chevrons. Verify both hover directions, press/open behavior, keyboard focus, and reduced motion. Report inaccessible third-party controls separately.

Compare protected content and metadata against the current checkout. Check desktop, tablet, mobile, keyboard menus, accordion answers, quote and video lightboxes, the sample form loading when reached, and the break-even link. Do not submit forms. Report the diff and anything not verified for maintainer review.

## Multimedia Features reference

Apply separately to `audio-guides/multimedia-features.html` (upstream checked at `06038f8e`). Keep all 23 feature IDs and their order, descriptions, fee labels, original Vimeo links, and GUIDE quote form. Keep current metadata, canonical, hreflang, and analytics. The reference CollectionPage’s `dateModified` records the redesign. The existing title says “25+” while the page lists 23 sections; leave that editorial discrepancy for separate review.

Reuse the inner shell, GUIDE product bar, article contents panel, shared flat cards, and shared GLightbox adapter. Load `assets/css/nubart-guide-features.css` after `nubart-article.css`; it only arranges the catalog, contents, and media. Install the 17 static WebP posters in `assets/img/tivfl/previews/`, derived from the first frame of the original GIFs. Leave the original GIFs in place: each card has a Play Animation button (`assets/js/nubart-guide-features.js`) that swaps the GIF into the same frame as the still and back again, so the GIF is not loaded or animated until clicked. The shared chrome script supplies an accessible name for the media dialog. In-player Vimeo controls stay with the provider.

Checked five viewport widths, all 23 anchors, the shared dialogs, keyboard focus return, reduced motion, and automated accessibility on desktop and mobile. No animated GIF requests occur before activation. Vimeo playback and form submission were not exercised.

## Content Production reference

Apply separately to `audio-guides/content-production/index.html` (upstream checked at `06038f8e`). Reuse the solid GUIDE shell and the shared `.nb-article__layout--reference` contents/body composition, also used on Multimedia Features. Preserve the seven original anchors, customer requirements link, all production phases, all eleven service rows and their revision limits, the terms and customer area links, plus the production page’s original form, newsletter, and social destinations. Use the neutral comparison pattern for the four tables, with keyboard-scrollable regions and persistent row labels. Preserve the catalog and FAQ data; the reference WebPage’s `dateModified` records this redesign. No new page stylesheet or script is needed.

## Customer Materials reference

Apply separately to `audio-guides/content-production/customer-requirements.html` (upstream checked at `06038f8e`). Reuse the solid GUIDE shell and reference layout. Keep the two intro paragraphs, the basic-materials callout, all five section IDs, and the original 13 questions, answers, images, and links. Use the shared heading-preserving `.nb-accordion--controlled` variant with a single-open `data-nb-accordion` group per section, native button triggers, and linked hidden panels; do not add Bootstrap collapse hooks or its JavaScript bundle. Keep the existing customer-area upload route and printed-card warranty link. This page is a customer reference and has no quote form. The reference WebPage’s `dateModified` records the design change; preserve the other metadata and schema.

## Format Comparison reference

Apply separately to `audio-guides/compare-digital-guide-solutions.html`. Reuse the solid GUIDE shell, compact title band, and neutral comparison table. The shared `.nb-comparison--wide` variant replaces the legacy color-coded grid with a focusable, horizontally scrollable region and a narrow sticky label column, giving the five prose-heavy format columns room to wrap. Keep all eight criteria, values, citations, and the original GUIDE quote destination. The five column heading IDs match the existing schema fragments. No page-specific CSS or JavaScript is needed.

## Online Shop Integration reference

Apply separately to `audio-guides/selling-guide-access-online-api.html`. Preserve `noindex, nofollow` and do not add the page to the sitemap. Use the GUIDE shell and the shared article layout, with the original developer documentation link above the 11-section contents panel. The prerequisites reuse the tinted callout and the five-step ticket workflow reuses the numbered process pattern instead of the fixed-width diagram. Keep the three original screenshots and captions, the developer and contact destinations, and the GUIDE quote dialog.

## Zoo Guide reference

Apply separately to `audio-guides/zoo-guide.html`. Reuse the full-viewport GUIDE split hero, product navigation, illustrated cards, and sample form styling. Keep the zoo photo, the original Vimeo video at both entry points, all eight feature cards, both business models, and the SEA LIFE customer link. `assets/img/guide/zoo/` contains a small hero derivative and a transparent crop of the existing phone-and-card artwork. Keep the existing HubSpot portal, region and form ID, and the original Zoho quote destination. No new page stylesheet or script is needed.

## Digital Campus Tour reference

Apply separately to `audio-guides/digital-campus-tour.html`. Reuse the Zoo/Guide split hero, the shared photo bands and feature layout, and GUIDE's media and form adapters. Keep all the existing section IDs, nine feature cards, two customer examples, and the intro, geo-scrolling and interactive-map videos. `assets/img/guide/campus/` holds a mobile hero derivative and a transparent crop of the existing product artwork. Keep the original sample and quote destinations and the existing page metadata.

## Panoramic Audio Guide reference

Apply separately to `panoramic-guide/index.html`. Use the shared centered photo hero because the original does not have separate hero artwork. Reuse GUIDE's palette for the Nubart PANORAMA navigation, with the original multimedia, content production and custom-demo destinations. Preserve the four feature cards, both demos, visitor statistics checklist, Atenea Sky case study, and the existing HubSpot form (not the GUIDE sample form). `assets/img/guide/panorama/hero-640.webp` is a mobile derivative of the existing rooftop photo. No new page stylesheet or script is needed.

## GUIDE AI reference

Apply separately to `audio-guides/nubart-guide-ai.html`. Reuse the shared GUIDE split hero, scroll-aware header, product menu, cards and FAQ accordion. Keep the original `noindex`, metadata, page anchors, and the phone, catalogue, portal, collection and pronunciation illustrations. The static GUIDE AI styles now live in `assets/css/nubart-guide-ai.css`, separated from the legacy `custom.css` rules. The mobile hero derivative reuses the existing museum photo. The dedicated Zoho URL was a placeholder; leave the general Contact route in place until the real founding partner application URL is supplied.
