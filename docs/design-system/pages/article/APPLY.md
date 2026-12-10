# English Article Pilot – design notes for the eventual site handoff

Apply to the maintainer’s current `audio-guides/qr-code-audio-guides-without-headphones.html` only. Keep editorial copy, images and alt text, author, citations, source numbering, anchor IDs, related destinations, canonical, hreflang, analytics, and Article, FAQ, and BreadcrumbList data. Preserve `datePublished`, `isPartOf`, and the translation references; only the reference Article’s `dateModified` changed. Do not roll out the design to other articles or languages without review.

- Reuse the same solid blog shell as the English hub and keep `<header id="header" class="fixed-top header-inner-pages">`. Retain the GUIDE product menu and existing quote form using its exact Zoho URL, the shared dialog, and a real fallback link. Keep the Huggins pitch demo request as the existing `mailto:` link rather than adding or simulating a listening test.
- Install `assets/css/nubart-article.css` after the shared CSS. Use the shared byline, reading layout, static summary, and native chapter/citation links. The table of contents is inline on small screens and sticky beside the article only on wide, tall viewports. Keep the browser’s native fragment navigation so the article remains usable without JavaScript. The `x-blog/` shell stylesheet update moves shared blog-header positioning into chrome without changing the hub's content or behavior.
- Reuse the focusable `.nb-comparison` region and sticky row labels. The neutral modifier keeps all options visually equal. Do not duplicate a second mobile table or change its data. Keep the existing body figures and related links, with lazy loading below the fold and intrinsic image dimensions.

## Second reference: names in AI interpretation

Apply separately to `ai-simultaneous-interpretation/why-ai-interpretation-gets-names-wrong.html`. Reuse the same article styles, the red `.nb-product-nav--translate` treatment from the product page, and a real fallback link to the existing TRANSLATE Zoho trial. Preserve the article’s distinct newsletter and social destinations, all seven section anchors, citations, and the three-step explanation. Its structured data retains publication, citations, FAQ, and translation links; update `dateModified` and keep the `speakable` selectors tied to the actual title, introduction, and editorial headings.

This reference passed nine viewport widths, keyboard navigation, all seven contents links, mobile and desktop axe, no-JS fragment navigation, 50 local destinations or assets, and trial-dialog checks with mocked navigation. Initial local mobile transfer under the conditions below fell from 1,125 KiB to 362 KiB.

## Third reference: what to tell guests and clients

Apply separately to `ai-simultaneous-interpretation/ai-interpretation-guest-notice.html`. Use the same TRANSLATE shell and trial URL. Keep both existing sample clauses verbatim in `blockquote` elements, styled with `.nb-article__sample`; do not treat them as changes to the published Terms. The contents list links directly to the existing `#guests` and `#own-client` headings. Preserve the rest of the editorial text, metadata, publication date, and all article links. Keep the updated `speakable` selectors scoped to the article.

Verified nine viewport widths, seven contents links, exact sample wording, axe, no-JS fragment navigation, 49 local destinations or assets, and the trial dialog with mocked navigation. Initial local mobile transfer under the conditions below fell from 1,109 KiB to 364 KiB.

## Comparison and revenue-share references

- `audio-guides/revenue-share-for-audio-guides.html`: keep the three original schematic diagrams and `assets/css/revenue-share-figures.css`. Preserve the highlighted GUIDE column, all commercial terms as written, the GUIDE quote, the sample link, and both related article cards.
- `audio-guides/revenue-share-history.html`: keep the concession figures and revenue-model comparison exactly as published. The compact two-column figures table fits without horizontal scrolling; the wider comparison retains row labels while scrolling. Keep the existing inline quote, samples and related links.
- `ai-simultaneous-interpretation/nubart-translate-comparison.html`: keep the compact feature table and original phone screenshots at a sensible reading width. Retain the TRANSLATE trial in the product bar and the inline trial in the article, plus the article’s newsletter and social destinations. Keep `speakable` selectors scoped to the live title, headings, and introduction.

Chromium checks covered nine widths per page, original table cells and editorial copy, 25 contents links, 173 local links or assets, keyboard scrolling in the wider tables, mocked form dialogs, and mobile/desktop axe. Initial local mobile transfer was 1,237 → 379 KiB, 1,218 → 399 KiB, and 1,168 → 366 KiB, respectively, under the conditions below.

## LIVE interpreter-booth reference

Apply separately to `digital-tour-guide-app/interpreter-booth-alternative.html`. Reuse the article layout and the LIVE bar’s shared `.nb-product-nav--live` palette and original trial-kit URL. Keep the distinction between relaying a human interpreter’s voice and using optional AI translation; the article does not claim to replace acoustic isolation. Preserve both original workflows as numbered lists, six comparison rows, five FAQs, the example, and the call to action. Use a scrollable comparison with sticky row labels; keep the five answers visible without requiring JavaScript. Preserve the full metadata and schema except for the reference Article’s `dateModified`.

Verified nine viewport widths, 12 section links, keyboard scrolling, original workflow and comparison copy, 51 local links or assets, mobile and desktop axe, and the trial links with mocked navigation. Initial mobile transfer under the conditions below fell from 1,134 KiB to 371 KiB.

## GUIDE fact-check reference

Apply separately to `audio-guides/audio-guide-facts-comparisons.html`. Keep the visible **Last fact-checked: 2 November 2026** date and all pricing, customer and feature claims as written. The reference’s structured `dateModified` records the design change, not a new fact-check. Preserve the eight table rows and their verification links, the GUIDE quote and sample destinations, both related cards, and all six existing section IDs. Use the shared comparison with row headers and a focusable horizontal scroll region.

Verified nine viewport widths, all six contents links, original table cells and editorial copy, keyboard table scrolling, mobile/desktop axe, 57 local targets, and mocked quote dialogs. Initial local mobile transfer under the conditions below fell from 1,268 KiB to 379 KiB.

## GUIDE monetisation and calculator reference

Apply separately to `audio-guides/monetise-museum-audio-guide.html`. Keep both take-up datasets, the worked example, the calculator’s input/output IDs and `assets/js/breakeven-calculator-nubart-guide.js` unchanged. The new `#break-even-calculator` link jumps directly to the existing calculator. Reuse compact comparison tables, the flat pricing panel and focus styles, and the original GUIDE quote, samples, and editorial destinations. A separate existing postcard image replaces the repeated cover on the related postcard card. Calculator CSS additions are scoped to the redesigned theme; do not alter localized calculators.

Verified ten widths and ten contents links, 65 local targets, original table cells, equivalent outputs for the default and six scenarios (including zero visitors and no margin), keyboard input, reduced motion, automated accessibility, no-JS guidance, and a mocked quote. Initial local mobile transfer under the conditions below fell from 1,244 KiB to 381 KiB.

## GUIDE museum app adoption study

Apply separately to `audio-guides/museum-audio-guide-app-adoption-rates.html` (upstream checked at `06038f8e`). Reuse the GUIDE article shell, byline, related cards, and original quote and newsletter destinations. Keep all ten section IDs and the published study, including its methodology, figures, and limitations. Nest the six methodology headings in the contents; use the shared numbered list for the three-step calculation. Link the existing sample image at full size and include the chart's existing country values as text in its caption. Preserve publication metadata and schema; update the reference ScholarlyArticle's `dateModified` and repoint its `speakable` selectors to the redesigned markup. The pre-existing FAQ schema is not reflected as an on-page FAQ; leave that editorial/schema decision out of the design handoff.

Verified three viewport widths, all ten contents links, mocked quote opening, and axe on desktop and mobile. No new CSS or JavaScript.

## TRANSLATE backup interpretation

Apply separately to `ai-simultaneous-interpretation/interpreter-shortage-ai-backup.html` (upstream checked at `06038f8e`). Reuse the TRANSLATE article shell and add contents links to the six existing section IDs. Keep the original cover, byline, fallback advice, trial and instructions routes, Blog breadcrumb, and footer destinations. Only `dateModified` and the markup-dependent `speakable` selectors change in the reference schema. No new CSS or JavaScript.

## TRANSLATE AI vs. human interpretation

Apply separately to `ai-simultaneous-interpretation/ai-vs-human-interpretation.html` (upstream checked at `06038f8e`). Reuse the TRANSLATE article shell and keep the cover, booth photo and caption, byline, trial and newsletter destinations, and published copy. Preserve all nine contents links, including the four nested fallacies. Only `dateModified` and the markup-dependent `speakable` selectors change in the reference schema. No new CSS or JavaScript.

## GUIDE pronunciation briefs for voice artists

Apply separately to `audio-guides/content-production/pronunciation-guides-for-voice-artists.html` (upstream checked at `06038f8e`). Reuse the GUIDE article layout and add seven chapter links. Keep the Content Production breadcrumb, both production figures and captions, the related reading cards, and the original GUIDE quote route. Preserve the published wording and reference schema except for `dateModified`. No new CSS or JavaScript.

## GUIDE offline mode

Apply separately to `audio-guides/offline-mode-best-practices.html` (upstream checked at `06038f8e`). Reuse the GUIDE article layout, six existing chapter links, and neutral comparison with a keyboard-scrollable region and sticky row labels. Keep all five decision-matrix rows and the published advice, cover, byline, and quote destination. Preserve the reference schema except for `dateModified`. No new CSS or JavaScript.

## GUIDE QR codes in museums

Apply separately to `audio-guides/qr-codes-in-museums-visitor-experience.html` (upstream checked at `06038f8e`). Reuse the GUIDE article shell, the eight existing contents links, and the shared product button. Preserve Theres Preißler’s byline, the three images and captions, the usage figures, the existing links, and the quote route. Only `dateModified` changes in the reference schema. No new CSS or JavaScript.

## GUIDE museum visitor analytics

Apply separately to `audio-guides/pwa-for-visitor-insights.html` (upstream checked at `06038f8e`). Reuse the GUIDE layout with ten chapter links. Convert the existing visit/visitor graphic to a shared comparison with text equivalents for its checks and crosses, and retain the three access-format rows in a neutral comparison. Preserve the four images, existing copy, byline, quote route and schema except for `dateModified`. Use English title case in the current-page breadcrumb, retaining deliberately short labels. No new CSS or JavaScript.

## GUIDE remote-controlled audio guides

Apply separately to `audio-guides/remote-controlled-guides-solution.html` (upstream checked at `06038f8e`). Use the GUIDE article shell and nest five subsection links under the original three chapters. Preserve the two figures, the Vimeo demo in a responsive, lazy-loaded iframe, the GUIDE quote, and the activation email’s original recipients and subject. Leave Vimeo’s in-player controls to the provider. Only `dateModified` changes in the reference schema.

## GUIDE audio guide navigation

Apply separately to `audio-guides/content-structure-digital-guides.html` (upstream checked at `06038f8e`). Reuse the GUIDE reading layout, all 16 existing section links, the two navigation diagrams, and the shared summary callout. Preserve the published wording, original cover, captions, and quote route. Only `dateModified` changes in the reference schema. No new CSS or JavaScript.

## Remaining English articles

Apply these individually against upstream `06038f8e`, preserving existing titles, copy, bylines, editorial links, figures, captions, and metadata. Keep original chapter IDs and add stable IDs only where chapters lacked them. Update the reference articles’ `dateModified` and repoint existing `speakable` selectors where needed. Do not change translations or add cards to the blog hub.

- `ai-simultaneous-interpretation/qr-code-security-gap-ai-interpretation.html`: use the shared TRANSLATE bar and the existing Zoho trial, newsletter, and social routes.
- `audio-commentary-system/gps-triggered-commentary-sightseeing-vehicles.html` and `audio-commentary-system/gps-trigger-lines-vs-radius-circles.html`: keep the MOTION pricing, FAQ, and demo routes. Share the existing charcoal MOTION bar palette with the product landing page via `.nb-product-nav--motion`. Keep the trigger-lines article’s original six comparison rows in the shared keyboard-scrollable table with row headers.
- `digital-tour-guide-app/tips-usage-field-trips.html`: keep the original LIVE instructions, pricing, and both in-article trial links, using the shared form adapter.
- `audio-guides/implementing-pwa-museum-guide.html`, `audio-guides/content-production/translation-guidelines-audio-guides.html`, and `audio-guides/content-production/writing-museum-guide-scripts.html`: keep the existing related stories in shared media cards.
- `audio-guides/inclusive-museum-qr-codes.html`: retain the existing nested contents, accessibility images, and responsive Vimeo embed. Provider controls stay with Vimeo.
- `audio-guides/content-production/ai-voices-for-museums.html`, `audio-guides/content-production/writing-scripts-for-children.html`, `audio-guides/tsuruga-museum-hebrew-voiceover.html`, and `audio-guides/postcard-qr-code-souvenirs.html`: keep original editorial images and author credits, the children’s article author biography, and both postcard detail views. Retain the GUIDE quote route on all GUIDE articles.

## Verification: headphones reference

Local Chromium checks covered nine viewport widths, all nine contents links, direct fragment URLs, citation links, a keyboard-scrollable mobile table, sticky row labels, axe on desktop and mobile, 69 local targets or assets, and the existing quote dialog with mocked navigation only. Initial transfer in a fresh 390 px context with third-party traffic blocked was 1,450 KiB before and 373 KiB after, including HTML. This is not a production speed benchmark.
