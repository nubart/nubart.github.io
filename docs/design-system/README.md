# Nubart design system workflow

This repository is the full static-site redesign worktree prepared for Rosa’s review; it is not a production release. The current checkout includes uncommitted and untracked changes that are not present on `origin/redesign`. See the [whole-repository handoff](HANDOFF.md) before transferring or integrating it. Rosa owns decisions about integration, commits, pushes, and deployment.

For the proposed rollout across all languages and the retirement of Bootstrap and Dewi, see the [sitewide migration plan](MIGRATION-PLAN.md).

## Work in small batches

1. Sync with `upstream/master` and record the upstream commit used for the batch. `upstream` is `nubart/nubart.github.io`; `origin` is `kyre58/nubart-website`.
2. Pick a few English reference pages. Make scoped layout and markup changes, keeping editorial copy, existing destinations, meta tags, JSON-LD (including dates), canonical and hreflang out of the handoff diff. Flag proposed copy or metadata changes for the maintainer rather than bundling them. Don't edit translations as part of a design batch.
3. Before editing a new page, inventory its sections and controls against the reference pages. Start from the closest matching shared component: full-viewport hero and logo sizing, main and product nav, buttons and link lines, feature badges and sprite icons, flat cards, comparison tables, customer grids, accordions, and pricing where applicable. Reuse the existing markup and states rather than recreating them in page CSS. Introduce a variant only for a different purpose, a distinct layout need, or an integration constraint; document why. Put reusable tokens and primitives in [`nubart.css`](../../assets/css/nubart.css) and shared landing patterns in [`nubart-chrome.css`](../../assets/css/nubart-chrome.css) and [`nubart-chrome.js`](../../assets/js/nubart-chrome.js). Keep page-specific composition and compatibility rules scoped. Leave legacy styles alone outside opted-in pages.
4. Test desktop, tablet and mobile. Every interactive element must use the shared motion tokens and the same easing and timing for equivalent interactions across pages. Compare the new page side by side with the references at identical viewport sizes. Verify visible hover feedback in both directions, press/open behavior, pointer and touch menus, keyboard focus, reduced motion, and that static cards do not move, tint, or gain a shadow. Exercise menus, forms (without submitting test leads), calculators, and page links. Store visual checks outside the repo. Record useful performance results with the test setup, separately from the handoff instructions.
5. Before integrating or releasing, compare against the latest upstream again. For a page-only handoff, bundle explicitly listed files and apply the design to the current HTML rather than replacing a page that may have changed since the reference was made. For the complete redesign worktree, follow [`HANDOFF.md`](HANDOFF.md).

See the [shared component contract](SHARED-COMPONENTS.md) for header/footer ownership, variants, and how to sync marked blocks without changing deployment. For approved marks, favicon provenance, and platform fallbacks, see [Brand Assets](BRAND-ASSETS.md).

## Preparing a page-batch handoff (optional)

This ZIP workflow is for a separately reviewed page batch, not for transferring the entire redesign repository. Build the ZIP outside the checkout. Put the filled-in [`APPLY.md`](APPLY.md) at the root so the recipient can read it without the fork. Use `files/` for installable files at their intended repo-relative paths, and `reference/` for example HTML only. The instructions must not depend on the preview URL or a script on this fork.

Ask the maintainer to extract the ZIP and start Claude Code in **her current Nubart repo**. She can paste this prompt with the actual extracted path:

> Read `/absolute/path/to/extracted-handoff/APPLY.md` first. Apply only the listed design changes to this checkout. Use the reference HTML as a guide, not a replacement. Keep my current content, metadata and existing edits. Stop and ask if something overlaps or isn't clear. Show me the diff and what you tested. Don't commit, push, or deploy.

Claude Code will not automatically read a ZIP or an `APPLY.md` outside its checkout. The explicit file path is the trigger; if the file is outside its accessible directories, the maintainer can paste its contents or grant access. She does not need to change her workflow or `CLAUDE.md`. If she wants a standing reminder, she can add one to her own `CLAUDE.md`: “For design handoffs, read the supplied `APPLY.md` before editing. Apply only the listed changes to the current pages.”

## Current references

### English TRANSLATE

- [Page-specific `APPLY.md`](pages/translate/APPLY.md) documents the earlier standalone TRANSLATE pilot. It predates the shared shell and is not a current delivery package; regenerate any page-only instructions from the current source before use. The current shared header and footer live in `partials/en/` and are described in [`SHARED-COMPONENTS.md`](SHARED-COMPONENTS.md).
- Page: [`ai-simultaneous-interpretation/`](../../ai-simultaneous-interpretation/). Reusable pieces include `.nb-wrap` (page gutters), `.nb-section` and `.nb-section-intro` (rhythm and headings), `.nb-grid` and `.nb-card` (layout and surfaces), and `.nb-button` and `.nb-link` (actions and states).
- In addition to the shared foundation and shell, the page uses `assets/css/nubart-translate-pilot.css`, `assets/js/translate-pilot.js`, `assets/img/icons/nubart-icons.svg`, and derivatives in `assets/img/translate/pilot/`. Keep existing Bootstrap, calculator, and lightbox resources that the pilot still uses.
- Before sending this page, retain upstream copy and schema rather than copying the pilot head or all its text. Omit the optional local quote-panel scroll tweak to `assets/js/translate-calculator.js` and its `data-calc-instant-scroll` hook unless approved. Retest with the upstream calculator script.
- [Performance results](../design-pilot/README.md). The standalone TRANSLATE ZIP prepared before the shared shell was extracted is an earlier snapshot; regenerate a batch from the current source before sending it.

### English GUIDE

- Page: [`audio-guides/`](../../audio-guides/). Uses the same shared shell with a separate GUIDE product menu and its original Terms route. See the [apply instructions](pages/guide/APPLY.md) and [performance results](pages/guide/PERFORMANCE.md).
### English GUIDE Multimedia Features

- Page: [`audio-guides/multimedia-features.html`](../../audio-guides/multimedia-features.html). Uses the solid inner shell, GUIDE bar, sticky contents, and flat feature cards. The 17 animated GIFs use still WebP previews and open only on request in the shared media lightbox. See the [GUIDE apply notes](pages/guide/APPLY.md#multimedia-features-reference).

### English GUIDE Content Production

- Page: [`audio-guides/content-production/`](../../audio-guides/content-production/). Reuses the GUIDE reference layout for the production phases and four scrollable service comparisons. See the [GUIDE apply notes](pages/guide/APPLY.md#content-production-reference).
- Page: [`audio-guides/content-production/customer-requirements.html`](../../audio-guides/content-production/customer-requirements.html). Uses the same reference layout with a five-section contents panel and 13 material checklists in shared heading-preserving accordions. See the [customer materials apply notes](pages/guide/APPLY.md#customer-materials-reference).

### English GUIDE Format Comparison

- Page: [`audio-guides/compare-digital-guide-solutions.html`](../../audio-guides/compare-digital-guide-solutions.html). Uses the shared GUIDE shell and wide comparison table for five formats, with frozen row labels and a scroll hint when needed. See the [GUIDE apply notes](pages/guide/APPLY.md#format-comparison-reference).

### English GUIDE Online Shop Integration

- Page: [`audio-guides/selling-guide-access-online-api.html`](../../audio-guides/selling-guide-access-online-api.html). Reuses the GUIDE shell, article contents panel, and numbered workflow. The existing `noindex` directive remains; it is not an access control. See the [GUIDE apply notes](pages/guide/APPLY.md#online-shop-integration-reference).

### English GUIDE for Zoos

- Page: [`audio-guides/zoo-guide.html`](../../audio-guides/zoo-guide.html). Reuses the split GUIDE hero, illustrated cards, video lightbox, and sample form. See the [GUIDE apply notes](pages/guide/APPLY.md#zoo-guide-reference).

### English GUIDE for Campus Tours

- Page: [`audio-guides/digital-campus-tour.html`](../../audio-guides/digital-campus-tour.html). Reuses the GUIDE split hero and photo bands, with nine feature cards and the original campus demos. See the [GUIDE apply notes](pages/guide/APPLY.md#digital-campus-tour-reference).

### English Panoramic Audio Guide

- Page: [`panoramic-guide/`](../../panoramic-guide/). Uses the centered full-viewport photo hero, shared product navigation, and the original custom-demo form. See the [GUIDE apply notes](pages/guide/APPLY.md#panoramic-audio-guide-reference).

### English GUIDE AI

- Page: [`audio-guides/nubart-guide-ai.html`](../../audio-guides/nubart-guide-ai.html). Uses the shared split hero, navigation, cards and accordions while keeping the product illustrations. See the [GUIDE apply notes](pages/guide/APPLY.md#guide-ai-reference) for the application fallback.

### English LIVE

- Page: [`digital-tour-guide-app/`](../../digital-tour-guide-app/). Reuses the product navigation, hero, logo grid, accordion and action styles. Keeps the guided-tour copy and original trial-kit form, calculator, media, and quote paths. See the [LIVE notes](pages/live/APPLY.md).
### English MOTION

- Page: [`audio-commentary-system/`](../../audio-commentary-system/). Uses the shared product shell, comparison table, illustrated cards, FAQs, and HubSpot form adapter. Keep prerecorded vehicle commentary and the live translation option distinct. See the [MOTION notes](pages/motion/APPLY.md).

### English GAME

- Page: [`audio-guides/ar-game-quiz.html`](../../audio-guides/ar-game-quiz.html). Reuses GUIDE’s feature layout and shared product menus, illustrated case studies, numbered steps, and form adapters. See the [GAME notes](pages/game/APPLY.md).

### English SYNC

- Page: [`sync/`](../../sync/). Reuses the split hero, the shared calculator layout, illustrated use cases and customer logo cards. It keeps its two-device demo; unapproved preview hosts show the existing new-tab video link instead of a blocked frame. See the [SYNC notes](pages/sync/APPLY.md).

### English homepage

- Page: [`index.html`](../../index.html). Reuses the shared hero and illustrated cards for a six-product overview. The existing legacy card-code form is linked from the hero and remains separate from product navigation. See the [homepage notes](pages/home/APPLY.md).
### English Customers

- Page: [`portfolio/`](../../portfolio/). Reuses the GUIDE product navigation and illustrated cards, with the solid inner-page header, native filters and shareable filter URLs. All 29 customer stories use the same inner shell and project-details layout, preserving their original content, metadata, links, and media. Gallery and lightbox exceptions are recorded in the [Customers notes](pages/customers/APPLY.md).
### English Contact

- Page: [`contact.html`](../../contact.html). Reuses the solid inner header, compact intro, and product icons. It groups existing request routes by product and keeps direct contact details separate. See the [Contact notes](pages/contact/APPLY.md).
### English About

- Page: [`about.html`](../../about.html). Uses the shared inner shell and product badges, a dated history list, and compact staff cards grouped by role. See the [About notes](pages/about/APPLY.md).
### English Blog Hub

- Page: [`x-blog/`](../../x-blog/). Reuses the solid inner header and illustrated cards, with the existing product filters and cover art. See the [Blog Hub notes](pages/blog/APPLY.md).
### English Article Pilot

- Page: [`audio-guides/qr-code-audio-guides-without-headphones.html`](../../audio-guides/qr-code-audio-guides-without-headphones.html). The first long-form article uses the shared blog shell, reading layout, native chapter and citation links, and a neutral comparison table with persistent row labels. See the [article apply notes](pages/article/APPLY.md).
- Page: [`ai-simultaneous-interpretation/why-ai-interpretation-gets-names-wrong.html`](../../ai-simultaneous-interpretation/why-ai-interpretation-gets-names-wrong.html). Uses the same reading layout for a TRANSLATE article with a numbered process, pull quote, and existing trial and newsletter routes. See the [article apply notes](pages/article/APPLY.md).
- Page: [`ai-simultaneous-interpretation/ai-interpretation-guest-notice.html`](../../ai-simultaneous-interpretation/ai-interpretation-guest-notice.html). The shared article layout adds direct contents links to the two original sample clauses. See the [article apply notes](pages/article/APPLY.md).
- Also migrated the two GUIDE revenue-share articles and the TRANSLATE comparison. Their diagrams, historical figures, multi-column tables, and trial or sample routes are documented in the [article apply notes](pages/article/APPLY.md).
- Page: [`digital-tour-guide-app/interpreter-booth-alternative.html`](../../digital-tour-guide-app/interpreter-booth-alternative.html). Compares traditional equipment and Nubart LIVE using the same article layout, numbered workflows, and a responsive table. See the [article apply notes](pages/article/APPLY.md).
- Page: [`audio-guides/audio-guide-facts-comparisons.html`](../../audio-guides/audio-guide-facts-comparisons.html). Keeps the dated fact check and verification links while reusing the article layout and keyboard-scrollable comparison table. See the [article apply notes](pages/article/APPLY.md).
- Page: [`audio-guides/monetise-museum-audio-guide.html`](../../audio-guides/monetise-museum-audio-guide.html). Uses the shared article layout, compact take-up tables, and flat calculator styling without changing the break-even formula. See the [article apply notes](pages/article/APPLY.md).
- Page: [`audio-guides/museum-audio-guide-app-adoption-rates.html`](../../audio-guides/museum-audio-guide-app-adoption-rates.html). Uses the shared reading layout with nested methodology links, the original figures, and readable country values in the chart caption. See the [article apply notes](pages/article/APPLY.md).
- Page: [`ai-simultaneous-interpretation/interpreter-shortage-ai-backup.html`](../../ai-simultaneous-interpretation/interpreter-shortage-ai-backup.html). Uses the shared TRANSLATE article layout with six contents links and the original trial route. See the [article apply notes](pages/article/APPLY.md).
- Page: [`ai-simultaneous-interpretation/ai-vs-human-interpretation.html`](../../ai-simultaneous-interpretation/ai-vs-human-interpretation.html). Reuses the TRANSLATE article layout, preserving the author's booth photo and nested contents links. See the [article apply notes](pages/article/APPLY.md).
- Page: [`audio-guides/content-production/pronunciation-guides-for-voice-artists.html`](../../audio-guides/content-production/pronunciation-guides-for-voice-artists.html). Uses the GUIDE article layout with seven chapter links, two production examples, and the original related articles. See the [article apply notes](pages/article/APPLY.md).
- Page: [`audio-guides/offline-mode-best-practices.html`](../../audio-guides/offline-mode-best-practices.html). Uses the GUIDE article layout and the shared responsive comparison for its offline-mode decision matrix. See the [article apply notes](pages/article/APPLY.md).
- Page: [`audio-guides/qr-codes-in-museums-visitor-experience.html`](../../audio-guides/qr-codes-in-museums-visitor-experience.html). Uses the GUIDE article layout, keeping eight chapters, three figures, and the original product link. See the [article apply notes](pages/article/APPLY.md).
- Page: [`audio-guides/pwa-for-visitor-insights.html`](../../audio-guides/pwa-for-visitor-insights.html). Uses the GUIDE article layout with two responsive comparisons, ten chapter links, and the original dashboard figures. See the [article apply notes](pages/article/APPLY.md).
- Page: [`audio-guides/remote-controlled-guides-solution.html`](../../audio-guides/remote-controlled-guides-solution.html). Uses the GUIDE article layout with nested chapter links and retains the Vimeo demo and activation email. See the [article apply notes](pages/article/APPLY.md).
- Page: [`audio-guides/content-structure-digital-guides.html`](../../audio-guides/content-structure-digital-guides.html). Uses the GUIDE article layout with nested contents, two navigation diagrams, and a summary callout. See the [article apply notes](pages/article/APPLY.md).
- Use English title case for the current-page breadcrumb label, even when the label is shorter than the article’s H1.
- The remaining eleven English hub articles and the unlisted [GPS trigger lines article](../../audio-commentary-system/gps-trigger-lines-vs-radius-circles.html) also use the shared layout. See the [English article rollout notes](pages/article/APPLY.md#remaining-english-articles).
- The shared component check covers the homepage, all six opted-in product pages, Customers, Contact, About, Legal Notice, Privacy Policy, the Nubart product data policies, the Thank You page, the English Blog hub, and all thirty English article references. It does not modify any unlisted page. The standalone Post-Event Transcript Authorization uses the shared foundation with a dedicated print stylesheet and intentionally has no site chrome. Keep these notes as design references; the whole-repository transfer and open review gates are summarized in [`HANDOFF.md`](HANDOFF.md).

## Cloudflare Git preview (fork only)

Create a separate Git-integrated Pages project connected to `kyre58/nubart-website`. If the existing demo project was created using Direct Upload, it cannot be converted to Git integration. Use no framework preset, leave the build command empty, and use `.` as the output directory. Deploy the fork branch that contains the review changes, not Nubart's repo or production domain.

The root `_headers` file adds `X-Robots-Tag: noindex, nofollow` to this fork's preview. It remains part of a complete repository transfer but must not be copied into a page-batch ZIP or deployed to Nubart production. Noindex does not make a public URL private or disable analytics. A direct build of the fork keeps production analytics and live third-party forms in the page code; for a shared demo where production metrics must stay untouched, use an isolated preview configuration before sharing. The old Direct Upload demo folder is not the source for handoff files.
