# English Nubart GAME — design notes for the eventual site handoff

Do not package or send this separately. Apply the redesign to the maintainer’s current `audio-guides/ar-game-quiz.html` when the full site is ready. Preserve current content, head tags, JSON-LD, analytics, and translations.

- Reuse the shared full-viewport hero, product navigation, `.nb-feature-layout`, numbered `.nb-steps`, and illustrated `.nb-card--media` case studies. Install `assets/css/nubart-game.css` and `assets/img/game/pilot/hero-museum-*.webp`. The ImageGen JPEG master is `assets/img/game/pilot/hero-museum.jpg`; the page serves only the responsive WebPs, with a dedicated mobile crop. The product bar and its keyboard behavior are shared with GUIDE; GAME remains a gamification add-on for Nubart GUIDE.
- Preserve all in-page section IDs, GUIDE navigation and Terms destination, customer links, the existing Vimeo video used by all three controls, and the original Zoho quote form. Use the shared chrome script for the menu and dialog behavior.
- Use the shared HubSpot adapter with the original `na1` region, portal `2430134`, and form `51cf1ed6-57e5-48db-a818-54359e37adea` for sample codes. Verify the form mounts and retry works, without submitting.
- Test side by side with GUIDE at matching desktop and mobile widths, including desktop hover, keyboard and touch menus, link focus, portfolio-card feedback, reduced motion, quote/video dialogs, and the jump to the sample form.

## Local pilot check

In a local Chromium comparison at 390 px, DPR 1, fresh context, third-party traffic blocked and no scrolling, initial asset transfer excluding HTML went from 1,529 KiB to 657 KiB. The hero request fell from 224 KiB to 24 KiB. This is a one-run transfer check, not a production speed measurement.
