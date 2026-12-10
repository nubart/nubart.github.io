# Nubart Website - Claude Code Guidance

## Multilingual Structure
Our website in Bootstrap 5 is multilingual. English is canonical and lives in the root (www.nubart.eu). All other languages have a subdirectory: /de/, /es/, /fr/, etc. Not all languages have exactly the same content.

Some products/languages have a subdirectory for a specific product. Reference links as "personenfuehrungsanlage-app/" not "personenfuehrungsanlage-app/index.html" unless there is a solid technical reason to add index.html.

## Product Distinctions (Important — do not conflate)
Write the brand as **Nubart** in all text, including navigation and product names (e.g. **Nubart GUIDE**, not **NUBART GUIDE**). Keep product suffixes uppercase; do not change logo artwork, URLs, or identifiers to enforce casing. Use the en dash in the shared footer’s city line: **Barcelona – Berlin**.

## Page Titles and Punctuation
Use a spaced en dash (` – `) instead of an em dash in page copy, headings, and metadata. Leave unspaced en dashes in numeric ranges and preserve hyphens in words and identifiers.

Use Title Case for English page titles (`<title>`, the main `<h1>`, and corresponding social and structured-data titles). Capitalize principal words and the first and last words; otherwise lowercase short prepositions, articles and coordinating conjunctions. Preserve the spelling of names and acronyms. In other languages, follow the language’s own capitalization conventions rather than importing English Title Case.

- **Nubart LIVE**: Tour guide system with optional AI translation for GUIDED tours
- **Nubart TRANSLATE**: AI simultaneous interpretation for EVENTS (conferences, etc.)
- **Nubart GUIDE**: Digital prerecorded multimedia PWA audio guide for self-guided tours
- **Nubart MOTION**: Digital audio guide for touristic vehicles (boats, buses, trains). Either a) prerecorded PWA with auto-triggered tracks, or b) if a human guide is present, a special application with a different price structure of Nubart TRANSLATE
- **Nubart SYNC**: Audio synchronization for on-site video installations

## Technical Stack
- Bootstrap 5 (no jQuery)
- Template: Dewi - Free Multi Purpose HTML Template
- Static HTML/CSS/JS
- Responsive design principles
- WCAG accessibility compliance required
- Browser support: Modern browsers

## CSS Hierarchy
- Primary: Bootstrap 5 classes
- Secondary: Template's existing CSS (Dewi)
- Last resort: Custom overrides in `custom.css` only when Bootstrap/template CSS insufficient
- Avoid inline styles unless absolutely necessary
- Always place all new dedicated CSS files in assets/css/
- **Polish exception — do NOT use the `lead` class on Polish pages.** It renders some Polish diacritics incorrectly (certain characters appear bold/broken). On Polish (`/pl/`) pages use inline `style="font-size: 18px;"` instead. Affects Polish only, and only the `lead` class.

## Interactive UI motion (required)
- Every interactive element must use shared tokens for animation/transition duration and easing. Use the same timing for the same interaction everywhere: 220 ms for visible hover feedback (including link underlines) on pointer enter and leave, and for panel fades; 260 ms for disclosure chevrons. Do not hardcode timings or use instant hover changes in normal motion mode.
- Reuse `--nb-feedback`, `--nb-fade`, and `--nb-disclosure` from `assets/css/nubart.css`. Keep keyboard focus outlines immediate and disable nonessential motion through the shared `prefers-reduced-motion` tokens. Leave inaccessible third-party iframes to their providers and report any exceptions.
- Before shipping, verify real hover-in and hover-out, pressed/open states, keyboard focus, and reduced motion across the changed components and reference pages. A declared transition alone is not proof that it runs.

## Design pilot and handoffs (fork only)
- Before design work on an opted-in reference page, read `docs/design-system/README.md` and `docs/design-system/SHARED-COMPONENTS.md`. Compare existing reference pages and reuse their components, layouts, and icon styles. Introduce a new pattern only when it serves a different purpose or the existing pattern cannot meet a real requirement. Use opted-in styles instead of changing legacy styles for unrelated pages.
- Do not add hover styling to static cards or other non-interactive surfaces. Compare matching components side by side before calling a new page ready.
- For a **page-batch** handoff, fill out `docs/design-system/APPLY.md` and put it at the root of that delivery. The maintainer applies its listed changes to her current pages; reference HTML is not a replacement. Do not transfer this fork's `CLAUDE.md` or preview settings as part of a page batch.
- For a **whole-repository** transfer, use `docs/design-system/HANDOFF.md`; include the full intended working-tree state, including uncommitted and untracked changes. Keep this repository's project guidance with the repository, but never treat the fork's `_headers` or preview configuration as production settings.

## Images & Media
- For Nubart logos and favicons, use the approved SVG-derived artwork documented in `docs/design-system/BRAND-ASSETS.md`. Match the variant to the background: white on dark navigation, black on light surfaces, and mint only where it remains clear. Do not substitute a customer, product, or favicon mark for the Nubart wordmark.
- Location: `/assets/img/` (with subdirectories)
- Format priority: WebP first, keep JPG/PNG as reference files
- Both formats should exist in same directory

## URLs & Linking
- Never use `/index.html` in links — use directory path only (e.g., `/digital-tour-guide-app/`)
- Exception: when technically necessary
- All internal links should be relative

## Internal Cross-Linking Standards
When proposing or applying links between pages, hold every link to these two standards. Drop the link if it fails either.

1. **Semantic precision** — the two concepts must actually be the same thing. Surface similarity (shared words, shared directory, adjacent topic) is not enough. If two concepts share a substrate but answer different questions for the reader, do not link them.

2. **Real reader value at that exact sentence** — a link only earns its place if a reader, at that specific moment in the paragraph, would actually benefit from the destination. Generic noun-phrase links near intros or closings feel formulaic.

When proposing cross-links, write a one-sentence justification for each naming (a) the exact question the reader has at that moment, and (b) how the destination answers it. Prefer fewer high-value links over many borderline ones.

## Translation Workflow
- ALWAYS start with English (canonical)
- ALWAYS ask before propagating changes to other languages
- Some products not available in all markets — verify before translating
- Maintain same Bootstrap structure across all language versions

## Hreflang Tags
- ALWAYS update hreflang tags when adding or modifying pages
- Ensure consistency across all language versions

## Schema.org Structured Data (CRITICAL)
- MUST review and update Schema.org/JSON-LD when page content changes
- Schema structure must remain consistent across all language versions
- Always verify schema matches actual page content after edits
- For detailed schema rules (isPartOf, BreadcrumbList, translationOfWork patterns): see `.claude/rules/schema-rules.md`

## Updating Dates on Content Changes (CRITICAL)
- Every time we make a RELEVANT improvement to a page (substantive content, structure, or messaging change — not typo fixes), update its `dateModified` in the Schema.org/JSON-LD to the current date.
- Do this PROACTIVELY without being asked, as the final step of any meaningful edit.
- Apply the SAME new `dateModified` across ALL language versions that received the change.
- Leave `datePublished` untouched — it records the original publication date.
- Today's date is available in the session context.

## Contact & Business Information
- Currently hardcoded in each language file
- Ask before changing any contact info (addresses, phones, emails)
- Nubart operates through Spanish (Digital Tangible SL) and German (Nubart GmbH) entities

## Terms & Conditions — Contracting Entities & Authoritative Language (CRITICAL)
Nubart operates two sister companies with the same founders, both selling the same products. This split is intentional and is **not** an error to be corrected.

- **Digital Tangible SL (Barcelona)** — Spain, Portugal, Andorra, Italy, LATAM (incl. Brazil).
  - Governing law: Spain / Catalonia. Jurisdiction: Barcelona. **Authoritative contract language: SPANISH.**
- **Nubart GmbH (Berlin)** — all other territories, including France, Germany, Poland, Japan, Israel, Greece.
  - Governing law: Germany. Jurisdiction: Berlin. **Authoritative contract language: ENGLISH.**

The authoritative language follows the **CONTRACTING ENTITY, never the language of the file.** A French customer contracts with Nubart GmbH, so the English version is authoritative for them, even though the file they read is French. An Italian customer contracts with Digital Tangible SL, so the Spanish version is authoritative for them.

Consequently **§12.9 states the SAME rule in every language version** — it is not file-specific. If a §12.9 appears to point at its own file's language, that is a **bug, not a localisation**.

**§3.6 (VAT) is different and does NOT follow this rule:** it names each entity's country of establishment (Spain for Digital Tangible SL, Germany for Nubart GmbH) for tax purposes only, not the territories each entity covers. (Andorra is outside the EU and the EU VAT area, so an Andorran customer of Digital Tangible SL already falls under the existing "Non-EU customers" paragraph of §3.6 — no clause needed.)

## Analytics & Tracking
- Using Plausible Analytics (not GA4)
- Respect GDPR requirements

## Git Commits & Pushes
- The user ALWAYS commits and pushes themselves. Never run `git commit` or `git push` unless explicitly asked in that specific instance.
- Make and verify the file changes, then stop and let the user handle version control.
- **Never rewrite git history on this repo**, and never hand-edit a Terms & Conditions file outside the normal deploy flow. The commit history of the T&C files is the only record of which text was in force on any given date — treat them as **append-only**.

## Creating Blog Articles & Blog Hubs
- **Header class (CRITICAL):** every blog article and every blog hub page uses `<header id="header" class="fixed-top header-inner-pages">`. Never `class="fixed-top header"`: that is the home-page/product-page hero header and is wrong on blog pages. When copying the header/nav from a product page (e.g. a landing page), change the class.
- **File location:** the article file lives in its product directory (e.g. `he/ai-simultaneous-interpretation/`, `de/simultan-uebersetzung-ki/`), like EN and DE. `<lang>/blog/` holds only the hub (`index.html`); articles are reached from a card on the hub.
- **Zoho form buttons (trial, quote, demo):** open the form in the lightbox, never in a new tab. Include `assets/css/zoho-lightbox.css` and `assets/js/zoho-lightbox.js`, call `ZohoLightbox.init('<form URL>')` on `DOMContentLoaded`, and give every CTA `onclick="ZohoLightbox.open(); return false;"` (no `target="_blank"`, no `zforms_open_window`, which is not defined anywhere in the repo). Use the language variant of the form URL (`?zf_lang=xx`) where the form supports it.
- **Hub linkage:** the article declares `isPartOf` → that language's `#blog` entity (see `.claude/rules/schema-rules.md`); the hub has a card for it, newest first.

## Before Finalizing Changes
- Test responsive layout (mobile/tablet/desktop)
- Verify all internal links work
- Check forms submit correctly
- Validate HTML
- Confirm accessibility (WCAG)
- Review and update Schema.org if content changed
- Update `dateModified` (all language versions) if a relevant improvement was made
- Update hreflang tags if pages added/modified
- Add any new indexable page to `sitemap.xml` (plain `<url><loc>…</loc></url>` entry). For new blog articles this also means: add a card on the blog hub, register the page in `.claude/rules/page-index.md`, and add justified contextual cross-links from related pages.

## Customers Page Schema
After adding, removing or editing a customer card on any customers page (EN `portfolio/index.html` and its 8 translations, listed in the script's `PAGES`), run `python3 .claude/scripts/generate-portfolio-schema.py` from the repo root: it regenerates the CollectionPage/ItemList JSON-LD and the project count in the stats line on every page (fix any WARNING it prints). New cards need the same filter classes and the "Description · Country" hover line in every language.

## Page Index & URL Map
For all page paths across languages (blog articles, product pages, instructions, trial kits, etc.): see `.claude/rules/page-index.md`
