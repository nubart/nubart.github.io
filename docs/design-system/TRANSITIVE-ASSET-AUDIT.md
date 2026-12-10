# Transitive asset and runtime audit

**Snapshot:** 2026-12-08 · Branch `redesign` · Upstream baseline `e194a818`

See the tracked-route baseline in [`SITE-INVENTORY.md`](SITE-INVENTORY.md). The generated static graph is [`asset-dependency-audit.json`](asset-dependency-audit.json), produced from [`site-inventory.json`](site-inventory.json) by [`.claude/scripts/audit-asset-graph.py`](../../.claude/scripts/audit-asset-graph.py).

```sh
python3 .claude/scripts/audit-site-dependencies.py
python3 .claude/scripts/audit-asset-graph.py
python3 .claude/scripts/audit-asset-graph.py --check
```

## Findings

- The graph follows direct HTML stylesheet/script tags into **40 local CSS and 31 local JS sources**. It scans CSS `@import`/`url()`, static JS module/worker/literal `script.src`/`fetch` references, inline `<style>` blocks/attributes, and inline script URL literals. The scan found **no missing local HTML stylesheet/script references** (excluding Cloudflare-injected `/cdn-cgi/`), but did find two broken legacy theme background URLs, below.
- High-use direct assets remain widespread. Counts are unique routes, not occurrences; consumers overlap.

| Asset | Routes | Notes |
| --- | ---: | --- |
| `assets/vendor/bootstrap/css/bootstrap.min.css` | 441 | Two RTL/alternate Bootstrap CSS references bring the grouped count to 443 routes. |
| `assets/vendor/bootstrap/js/bootstrap.bundle.min.js` | 368 | 35 of these routes contain static `data-bs-*` hooks; the other 333 have no detected HTML hooks. This is a cleanup lead, not proof against runtime-generated use. |
| `assets/vendor/bootstrap-icons/bootstrap-icons.min.css` | 410 | Another 9 routes reference the unminified stylesheet. |
| `assets/css/style.css` | 426 | Legacy Dewi theme; contains shared URL errors. |
| `assets/css/custom.css` | 418 | Site-specific rules remain; do not remove before rule-by-rule migration. |
| `assets/js/main-min.js` / `main.js` | 356 / 29 | Dewi initialization remains; scripts call AOS, GLightbox, Swiper and Isotope. |
| `assets/css/mdb.min.css` / `assets/js/mdb.min.js` | 0 / 14 | The JS bundle remains on a small group; the CSS file has no direct HTML references in this snapshot. |
| `assets/js/nubart-chrome.js` | 96 | Existing Nubart-owned shell behavior and the shared controlled-accordion controller. |
| `assets/js/zoho-lightbox.js` | 153 | Zoho form adapter. |
| `assets/js/nubart-hubspot.js` | 6 | Lazy HubSpot form adapter. |

### Broken CSS URL references

`assets/css/style.css` has two legacy references resolved from its actual directory to nonexistent `assets/assets/img/...` paths:

- `../assets/img/about-boxes-bg1.jpg` → missing image; the rule is used by **34 pages** with `.about-boxes`.
- `../assets/img/testimonials-bg2.webp` → wrong relative path; the image exists at `assets/img/testimonials-bg2.webp`, and the rule is used by **43 pages** with `.testimonials`.

A browser smoke check confirmed 404s on `de/index.html` and `fr/index.html` for the first path, and `de/audioguides/index.html` for the second. No replacement image was guessed and `style.css` was not changed; handle these with the legacy-theme/page-family visual migration.

### External services discovered in source

These figures count source references by route, not successful runtime requests. CTA links are not equivalent to loading an integration.

| Service/host | Referencing routes | Source/role |
| --- | ---: | --- |
| `cdn.jsdelivr.net` | 488 | Cookie-consent CSS/ES module plus QR-code library on a few trial pages. |
| `plausible.io` | 437 | Direct analytics script. |
| `www.googletagmanager.com` | 437 | Inline GTM loader; the cookie config updates consent-mode/data-layer state. |
| `js.hs-scripts.com` | 419 | HubSpot tracking script. |
| `js.hsforms.net` | 31 | HubSpot embed script: direct and lazy-loaded adapter paths. |
| `share.hsforms.com` | 412 | HubSpot form CTA destinations, not necessarily network loads. |
| `forms.zohopublic.eu` | 288 | Zoho form CTA/config destinations. |
| `player.vimeo.com` | 86 | Video links/frames. |
| `play.gumlet.io` | 7 | Video frames. |
| `fonts.googleapis.com` | 1 | External font stylesheet. |
| `www.nubart.eu`, `www.nub.art`, `nubart-sync.com` | 14 / 4 / 1 | Other referenced domains; classify/retain links deliberately. |

`js/cookieconsent-config.js` imports CookieConsent 3.0.1 as an ES module from jsDelivr on 459 routes; the hosted CookieConsent stylesheet appears on 440. The static scan also identified HubSpot's lazy `https://js.hsforms.net/forms/embed/v2.js` loader in the Nubart adapter. Preserve these as explicit, owner-approved vendor integrations or replace them deliberately; they are not Bootstrap/Dewi assets.

## Runtime sample

A headless Chromium smoke pass loaded 15 representative pages at **390, 780 and 1440 CSS pixels** (45 page/viewport loads). It covered the English home/contact, TRANSLATE, accordion, trial, customer-story and GPS pages, plus German, Spanish, Hebrew, Japanese and localized home/article pages. Third-party requests were intercepted and blocked before leaving the local preview; no forms were submitted and no tracking/video/form service received a request.

- Every page reached `readyState=complete`; first-party requests returned successfully except the three confirmed CSS background 404s. No first-party network failures were recorded.
- At 390px and 1440px the sample had no horizontal overflow. At **780px**, three article routes overflow because the legacy `.secondary-menu-list` remains a single long row: German `de/audioguides/als-postkarte-im-museumsshop.html` by 564px, Spanish `es/audioguias/audioguia-codigo-qr-sin-auriculares.html` by 338px, and Hebrew `he/ai-simultaneous-interpretation/nubart-translate-comparison.html` by 184px. `de/audioguides/index.html` has the same 564px menu overflow. Record these as baseline header issues for the locale-shell pilot; no navigation CSS was changed here.
- With external scripts deliberately blocked, `de/audioguides/index.html` throws `ReferenceError: hbspt is not defined` from its inline `hbspt.forms.create()` call. This documents an integration failure path when the HubSpot embed does not load, not a reproduced failure with the vendor available. Do not treat blocked-vendor console errors as local asset failures.
- The blocked outbound request sample included jsDelivr, Plausible, Google Tag Manager, Vimeo and HubSpot Forms. This test was intentionally non-submitting and privacy-isolated.
- A follow-up public English accordion pilot converted the 13 customer-requirements questions to shared heading/button/panel controls, removed that page's Bootstrap bundle, and removed its 13 `data-bs-*` hooks. Headless Chromium checks at 390, 780 and 1440px found no overflow or local request failures; Space/Enter, focus, touch, group exclusivity, the accessibility tree, full-height open/close fades and reduced motion passed. The RTL and forced-colors smoke also passed. Side-by-side screenshots of this component and GUIDE AI's legacy accordion are stored outside the checkout; this records the initial English interaction pilot, not a production audit.
- **Approved accordion rollout:** six localized customer-requirements pages (DE, ES, FR, IT, NL and PL) now use five shared controlled groups each, and the Hebrew TRANSLATE FAQ uses one RTL group for 20 questions. The English GUIDE landing page also uses two controlled groups for its six FAQs. The locale rollout removed seven Bootstrap bundles. The English GUIDE, MOTION, SYNC and LIVE follow-ups have since removed four more. The Hebrew page keeps Bootstrap for its client carousel. At 390, 780 and 1440px, baseline/current comparisons showed no new accordion overflow or local request failures; legacy page-level 780px menu overflow persisted unchanged on six localized pages. Copy, destinations, canonical/hreflang, indexing and structured data were preserved except for the approved `dateModified` updates. Hover enter/leave, press/open, keyboard focus, Enter/Space, touch, reduced motion, forced colors, RTL direction and the accessibility tree passed. The Hebrew carousel still changes slides; with outbound analytics blocked, its existing `plausible is not defined` error also reproduces on baseline.
- **Localized SYNC FAQ batch:** German, Spanish, French and Italian SYNC pages now use ten shared controlled accordion items each, with localized text, FAQ schema, routes, metadata and indexing unchanged. Bootstrap stylesheets remain for other legacy classes; unused bundles were removed after confirming no remaining static hooks or Bootstrap JS API calls. Current/baseline layout comparisons at 390, 780 and 1440px match; existing 780px page overflow is unchanged. Mouse click/open, single-open state, Enter/Space, focus-visible, press state, panel fade-in/fade-out, and reduced-motion behavior passed. Hover enter/leave was verified in headed Chrome because the headless browser did not expose a hover-capable media state. A visual comparison with the English shared SYNC FAQ is stored outside the checkout. The current inventory has 35 routes with static `data-bs-*` hooks: 30 sitemap-indexed localized routes and five `noindex` routes, including three English routes.
- **English MOTION FAQ follow-up:** `audio-commentary-system/index.html` now uses one controlled group for five questions, with its Bootstrap bundle and collapse hooks removed. Baseline/current checks at 390, 780 and 1440px found unchanged page geometry, no local request failures, and working exclusive state. Enter/Space, focus, hover in/out, reduced motion and touch activation passed; GLightbox and the HubSpot adapter remain loaded.
- **English SYNC FAQ follow-up:** `sync/index.html` now uses one controlled group for ten questions; its bundle and collapse hooks were removed. Layout and local assets matched baseline at 390, 780 and 1440px. Keyboard, touch, exclusive state, reduced motion, hover, the calculator/quote fallback, and the accessible BrightSign lightbox dialog passed. Bootstrap CSS, the Zoho and GLightbox integrations, calculator, demo and its forms remain.
- **English LIVE FAQ follow-up:** `digital-tour-guide-app/index.html` now uses six controlled groups for 28 questions; its bundle and all collapse hooks were removed. The formerly misnested first answer panel is now inside its question item, and the in-answer link to the Wi-Fi hotspot question opens the target and restores focus to its heading trigger. Baseline/current geometry matched at 390, 780 and 1440px; all six groups’ exclusive state, fragment navigation, keyboard, touch, reduced motion, accessibility semantics and calculator/quote fallback passed. Bootstrap CSS and the existing GLightbox, cookie-consent, calculator, and Zoho integrations remain.

## Full local tracked-route runtime crawl

The generated [`runtime-site-audit.json`](runtime-site-audit.json), produced by [`.claude/scripts/audit-runtime-site.mjs`](../../.claude/scripts/audit-runtime-site.mjs), crawled all **571 tracked HTML files** from the checkout's static root at **1440 × 1000 CSS px**. All 571 reached `interactive` or `complete`; the crawl scrolled each page to trigger lazy resources. Off-site requests were blocked before they left localhost. This is a full local tracked-route crawl, **not** a production CDN/edge crawl; it does not validate vendor-hosted forms, consent, analytics, or videos.

- **50 pages recorded at least one local request error** (some categories overlap). The biggest groups are the missing `.about-boxes` background path on 34 pages and the malformed `.testimonials` background path on 12 pages. The original image exists for the latter; the former has no approved replacement. Both remain as visual migration decisions.
- Eight Portuguese (Brazil) pages dynamically request duplicate Bootstrap Icons, GLightbox and Swiper styles from malformed relative URLs. Each already has direct, valid stylesheet links in its head. The affected routes are `pt-br/audioguia/acessivel.html`, `pt-br/audioguia/index.html`, `pt-br/audioguia/recursos-multimidia.html`, `pt-br/audioguia/veiculos-turisticos.html`, `pt-br/blog/index.html`, `pt-br/sobre-nos.html`, `pt-br/traducao-simultanea-ia/expectativas-interpretacao-ia-versus-humana.html`, and `pt-br/traducao-simultanea-ia/index.html`. No copy or page redesign was made; obtain locale approval before changing these localized documents.
- `card-design-instructions.html` requests Cloudflare's `/cdn-cgi/scripts/.../email-decode.min.js`, which the static preview does not provide. This edge-generated route needs a production/Cloudflare check.
- The crawl recorded 31 uncaught `ReferenceError`s while third parties were blocked: 23 `hbspt` and one `plausible` error are expected blocked-vendor paths (not tests of successful integrations); seven `GLightbox is not defined` errors originate in local `main-min.js` on Terms pages in English, Spanish, French, Hebrew, Italian, Polish and Brazilian Portuguese. Leave those contractual routes unchanged pending review; their local script dependency/order needs a deliberate fix.
- The runtime JSON records every affected file, status, request URL and exception. A nonzero local request/error count is a finding, not evidence the same failure occurs on production; compare with the actual deployed output before release.

## Limits and next actions

This is a static graph plus a **representative**, not exhaustive, runtime crawl. Literal scans cannot discover constructed URLs, every browser-injected import, requests made inside third-party code, consent-gated requests after user choice, or all page-specific interactions. The headless run blocks external services, so it does not verify successful form/video/consent operation. It must not be described as a production network audit.

1. Keep the external hosts above in an explicit integration allowlist with an owner and purpose; review the analytics/consent behavior before changing it.
2. Audit `.about-boxes` and `.testimonials` layouts while replacing Dewi; decide the intended image treatment rather than restoring old appearance by guesswork.
3. Replace the legacy secondary-menu layout in the localized shell and re-test intermediate tablet widths, especially RTL.
4. The sitemap-indexed English route with remaining Bootstrap collapse hooks, TRANSLATE, now uses the shared controller. No other sitemap-indexed English route has static `data-bs-*` hooks. Do not migrate noindex, private/internal or contractual routes without owner approval. The approved SYNC locale batch leaves 30 public sitemap-indexed localized routes with static hooks; ask before any further locale propagation.
5. Retain `custom.css`, Dewi JS and vendor files until route-level/runtime consumers are migrated and the final production-output crawl proves them unused.
