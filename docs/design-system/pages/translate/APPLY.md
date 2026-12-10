# Historical page-batch notes: English Nubart TRANSLATE

> This instruction set targets the older `8dfb6967` baseline and predates the current shared-shell integration. It is not a ready-to-apply package; its referenced `files/` and `reference/` delivery folders are not part of this repository. For this full working-tree transfer, start with [`../../HANDOFF.md`](../../HANDOFF.md). Rebuild page-only instructions from the current source and latest upstream before using them.

- **Nubart baseline used for this reference:** `8dfb6967` (`nubart/nubart.github.io`, `master`).
- **Only page in scope:** `ai-simultaneous-interpretation/index.html`.
- **Goal:** Apply the reviewed layout, typography, responsive styles, and image improvements without changing the product copy or replacing shared site files.

## Start in the current Nubart checkout

Read the current `CLAUDE.md` and inspect the target page and any local edits. Use `reference/ai-simultaneous-interpretation/index.html` to see the design, **not** to overwrite the page. Apply the changes below to the current HTML. If a block or behavior has changed since the baseline, preserve the change and ask before replacing that block. Don't commit, push, deploy, or apply the design to translations during this task.

## Install only these files

Copy from `files/` to the same relative path in the Nubart checkout. If a destination already exists with independent edits, review it rather than overwriting it.

| Path | Purpose |
| --- | --- |
| `assets/css/nubart.css` | Shared `.nb-theme` tokens and reusable components |
| `assets/css/nubart-chrome.css` | Shared header, footer, and landing patterns |
| `assets/css/nubart-translate-pilot.css` | TRANSLATE layout, responsive rules, and page-specific compatibility styles |
| `assets/js/nubart-chrome.js` | Shared menu, video lightbox and Zoho focus behavior |
| `assets/js/translate-pilot.js` | Focus and room-field labels for the existing TRANSLATE calculator |
| `assets/img/icons/nubart-icons.svg` | SVG icons used by the new markup |
| `assets/img/translate/pilot/` | Three responsive hero variants, 14 optimized customer logos, and two optimized access illustrations |

Keep the current shared `translate-calculator.js`, `zoho-lightbox.js`, Bootstrap, GLightbox, legacy CSS, and cookie consent code. The original hero photograph, product and site logos, existing fonts, and other media are already in Nubart's repo. Do not copy anything from `reference/`, preview settings, or fork documentation into the live site.

## Apply the design

1. **Stylesheets and scripts.** Add `nb-theme nb-chrome nb-translate` to the body with the reference's `data-nb-form-*` labels. Load `nubart.css`, `nubart-chrome.css`, and then `nubart-translate-pilot.css` after the existing page styles. Keep `bootstrap.min.css`, `glightbox.min.css`, `style.css`, `custom.css`, `zoho-lightbox.css`, and `translate-calculator.css` in their current relative order. For this page only, remove the AOS, Swiper, and icon-font styles and the AOS, Swiper, Isotope, lazysizes, and `main-min.js` script includes once their markup is replaced. Add deferred `nubart-chrome.js` and `translate-pilot.js` in that order after the deferred Bootstrap bundle and GLightbox. Keep the existing calculator and Zoho script/init, and the analytics and cookie-consent includes. Remove the old page-only hash scroll handler and preloader; the new page uses regular anchor scrolling with a sticky-header offset. If there were two identical cookie module includes, one is enough at the existing head location.
2. **Header and footer.** Adapt the markup between the `nubart:header:*` and `nubart:footer:*` comments in the reference, also extracted into `reference/components/`. These are reference blocks for this page, not instructions to sync other pages. Carry over the adjacent skip link, scroll marker, and back-to-top control. Preserve Nubart's current navigation destinations, footer copy, cookie preferences, and login. Keep the red TRANSLATE product menu outside the shared header block. The compact breadcrumb still retains the current desktop description.
3. **Main sections.** Reference the `nb-hero` image, `nb-section`, `nb-grid`, `nb-card`, and `nb-layout-example` markup for section spacing and layouts. Keep the text from the current page. In the comparison table, move the Nubart column and its matching cells together, keeping the row/column associations and all cell copy. Use the original customer list in the logo grid. Leave the numbered steps, pricing copy, all FAQ text, and existing CTA destinations intact. Use the shared `nb-accordion` and `nb-accordion__label` markup for the FAQ so typography, state colors and motion stay consistent with GUIDE. Keep any new content from the current live page even if the reference has no matching block.
4. **Sensitive interactions.** Keep `id="main"`, `#pricing`, `#faq`, `#preparation`, every FAQ collapse target/ID, all calculator IDs and `calc…()` handlers, `window.CALC_I18N`, the print markup, and current lead URLs. Keep `data-nb-trial` on trial triggers and their existing Zoho click handlers. Do not add `data-calc-instant-scroll` or replace the shared calculator. Preserve the existing Vimeo link on both video triggers. Check links and behavior rather than assuming the old JavaScript can be removed globally.

### Protected content and metadata

The bundled reference uses the baseline's meta tags, canonical, hreflang and JSON-LD unchanged, including `dateModified`. Leave the current site's metadata, link targets, copy, and tracking logic intact. The reference has a visible-on-focus skip link and accessibility names for controls and logos; these are UI/accessibility additions, not marketing copy. The optional new comparison-table instruction from the preview is **not** included. Flag any copy, URL, or metadata change for the maintainer rather than making it implicitly.

## Verify before reporting back

Every interactive element must use the shared duration and easing tokens in `assets/css/nubart.css`: 220 ms for hover feedback (including underline lines) and panel fades; 260 ms for disclosure chevrons. Verify both hover directions, press/open behavior, keyboard focus, and reduced motion. Report inaccessible third-party controls separately.

The earlier standalone reference was tested in an isolated copy of `8dfb6967` with the original shared calculator. Rebuild the package from the current shared-shell source before sending it, and retest with the maintainer's current checkout.

- Compare the diff against the HTML immediately before applying this handoff. Confirm only the listed page and dependencies changed and existing copy, links, meta tags, JSON-LD, canonical and hreflang were preserved.
- Check the page on mobile, tablet and desktop. Verify menu disclosures, keyboard focus and Escape, product jump links, responsive images, and table scrolling.
- Check that FAQ panels open, estimate and print controls work with the shared calculator, cookie preferences open, and the Zoho and video lightboxes open and close. Do not submit a live form or send a test quote.
- Report changed files, tests run, and anything not verified. Leave the diff for the maintainer to review.
