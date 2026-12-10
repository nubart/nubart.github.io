# English Nubart LIVE — design notes for the eventual site handoff

Do not package or send this page as a separate delivery. Apply these notes to the maintainer’s current `digital-tour-guide-app/index.html` when the site-wide redesign is ready. Use the redesigned HTML as reference markup, not a replacement for current content, head tags, JSON-LD, or analytics.

## Files and behavior

- Reuse `assets/css/nubart.css`, `assets/css/nubart-chrome.css`, `assets/js/nubart-chrome.js`, the shared icon sprite, and the English header/footer partials. Install `assets/css/nubart-live.css` and the responsive hero variants, stills, and user-controlled clips in `assets/img/live/pilot/`.
- Keep Bootstrap CSS, GLightbox, cookie consent, and Zoho. The six FAQ groups use the shared controlled accordion and no longer need the Bootstrap JavaScript bundle. Preserve the trial-kit URL and initialize Zoho once. All trial-kit CTAs open the same dialog. Preserve original video destinations and the embedded translation demo. The short Participant/Guide demos no longer autoplay.
- Keep `assets/css/live-calculator.css`, calculator IDs, all pricing formulas and validation rules, quote recipients/destinations, and print markup. `assets/js/live-calculator.js` now keeps keyboard focus in newly opened steps/quote panel and announces selected options. Review those small JS changes against the maintainer’s current script rather than replacing it wholesale.
- Keep existing section and FAQ targets, canonical, hreflang, and the general English Terms link. The visible FAQ now labels a previously blank question about tracking translation hours. Preserve that clarification only if the current FAQ still needs it. The redesign FAQ `dateModified` was updated to 2026-12-08; preserve a newer target date and review metadata under the maintainer’s normal workflow.

## Verify

Compare against GUIDE and TRANSLATE at desktop and mobile widths. Every interactive element must use the shared duration and easing tokens: 220 ms for hover feedback and panel fades, 260 ms for disclosure chevrons. Verify hover in and out, press/open states, keyboard focus, and reduced motion. Exercise all calculator steps, print, the trial form, and the video dialogs without submitting a lead. Check all FAQ groups’ one-open behavior and customer logos.

## Local pilot check

Chromium, fresh context, 390 px viewport at DPR 1, same local server, third-party requests blocked, no scrolling. Compared the original HTML at `eed6c8e9` with the redesigned page. In a single run per version, the initial local asset transfer fell from 1,987 KiB to 687 KiB (excluding HTML); the hero image fell from 178 KiB to 23 KiB. This is a transfer comparison, not a production speed or Core Web Vitals measurement.
