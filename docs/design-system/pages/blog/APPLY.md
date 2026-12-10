# English Blog Hub – design notes for the eventual site handoff

Apply to the maintainer’s current `x-blog/index.html` only. Keep all published article cards in their existing order and preserve their links, summaries, covers, product assignments, canonical, hreflang, metadata, analytics, and consent configuration. The reference updates only the Blog entity’s `dateModified`; its `https://www.nubart.eu/x-blog/#blog` ID must stay the same so existing articles continue to reference it. Do not migrate blog articles or translations as part of this step.

- Keep `<header id="header" class="fixed-top header-inner-pages">` as the sole header landmark and reuse the solid inner Nubart shell inside it. Keep the shared footer and back-to-top control. The blog’s existing mobile GUIDE quote uses the same Zoho URL and shared lightbox, with a real fallback link.
- Reuse `.nb-grid--three` and `.nb-card--media` with a single stretched title link per article. Preserve the 2:1 cover artwork without cropping; its product tags belong below it, where their contrast does not depend on the photo. Load the covers lazily with intrinsic dimensions. Use English Title Case for article card titles without rewriting the editorial copy.
- Keep the existing All, GUIDE, TRANSLATE, LIVE and MOTION filters, `data-product` assignments (including multi-product cards), and the `#guide`, `#translate`, `#live`, and `#motion` deep links. The shared `assets/js/blog-filter.js` still supports the legacy localized markup. If JavaScript is unavailable, the English controls are hidden and the complete catalog remains visible.
- Install `assets/css/nubart-blog.css` and the shared chrome, form, and filter assets listed in the reference. Keep Bootstrap CSS for the stretched links and utility classes. Drop unused template CSS/JS, AOS, Swiper, GLightbox, Isotope and lazysizes includes on this page only.

## Verification

Local Chromium checks covered 29 cards in the original order, all four product filters, direct/hash navigation, no-JS fallback, one legacy localized filter, stretched links, keyboard focus and reduced motion, axe on desktop and mobile, the mobile quote dialog with mocked navigation, and 95 local targets and assets. In a fresh 390 px context with third-party traffic blocked, initial local transfer dropped from 2,201 KiB to 427 KiB including HTML. This is not a production speed benchmark.
