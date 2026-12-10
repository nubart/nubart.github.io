# English homepage – design notes for the eventual site handoff

Do not package or send this separately. Apply the design to the maintainer’s current `index.html` when the full site is ready. Preserve the homepage’s locale routing script, canonical and hreflang, metadata, schema, analytics and consent configuration. Only the design reference’s `dateModified` changed.

- Reuse the shared main header/footer and full-height split hero. Do not add a secondary product bar to the homepage. Install `assets/css/nubart-home.css` and the WebPs in `assets/img/index/pilot/`. They are responsive derivatives of the existing homepage background and product image, not new creative assets. Use the trimmed `guide-kit-trim-*.webp` cutout without a frame.
- Use the shared illustrated-card grid for the six product destinations. Put the use-case label next to each product’s name so readers can distinguish self-guided GUIDE, event interpretation with TRANSLATE, guided groups with LIVE, MOTION for vehicles, GAME for GUIDE, and SYNC for on-site video. Preserve the maintainer’s current product copy. Each illustrated card uses one stretched-link target; do not add duplicate focus stops.
- Keep the homepage’s existing four statistics; show them without a count-up animation and make them readable on mobile. The Customers link belongs directly under those figures: readers who want to know which venues use Nubart can see the customer projects in `portfolio/`.
- Keep “Enter a Card Code” visible in the hero. Preserve the existing card-code form’s `GET https://www.nub.art/external`, input name `token`, and new-tab destination. Do not autofocus the input on arrival or send actual codes during testing.

## Verify

Compare with the existing product pages at desktop and mobile widths. Check the six card destinations, hover/focus states and reduced motion, both hero jumps, keyboard and touch navigation, browser-language redirect behavior, and cookie preferences. Intercept the card-code request in the browser to verify its URL without sending a real code.

Local Chromium run at 390 px, DPR 1, fresh context, no scrolling and third-party traffic blocked: initial local asset transfer (excluding HTML) fell from 1,421 KiB to 487 KiB; the hero request fell from 137 KiB to about 8 KiB. This is a transfer comparison, not a production speed benchmark.
