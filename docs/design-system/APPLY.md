# Design handoff — [batch and date]

<!-- Blank page-batch template only. This is not the whole-repository handoff; use HANDOFF.md for that. Fill every bracket and put this file at the root of a reviewed batch ZIP. -->

- **Nubart revision used for this batch:** `[hash]`
- **Live files in scope:** `[exact repo-relative paths]`
- **Goal:** [One or two sentences on what changed.]

## Start here

Work from the current Nubart checkout, not the revision above. Read that checkout's `CLAUDE.md` and inspect any existing edits to the affected files. Do not replace a live HTML file with the bundled reference. If the current markup or existing edits conflict with these instructions, ask before proceeding. Do not commit, push, or deploy as part of this task.

## Files to install

| File in this handoff | Destination in the Nubart repo | Action |
| --- | --- | --- |
| `[files/assets/…]` | `[assets/…]` | [Add or update; what uses it] |

List all required CSS, page-specific JS, icons, fonts, and image variants. List existing dependencies separately; do not overwrite shared scripts or styles unless explicitly approved in this batch. Nothing under `reference/` is a file to install. Do not copy screenshots, performance artifacts, `_headers`, or other preview-only files into the site.

## Apply to the current pages

Repeat this section for each page. Include a short snippet or focused diff if the markup change is not obvious.

- **Target HTML:** `[path in current checkout]`
- **Reference HTML:** `[reference/path]`
- **What to change:** [Sections or marked component blocks and new classes.]
- **Styles and scripts:** [Exact paths, load order, and dependencies to retain.]
- **Behavior to preserve:** [Relevant IDs, JS hooks, form URLs and calculator actions.]
- **Differences to flag:** [Known upstream edits or proposed exceptions that need approval.]

Reuse the matching shared component as shown in the reference pages. Do not introduce a one-off layout, icon style, or motion variant without a documented functional reason. Preserve current text, URLs and link destinations, meta tags, canonical, hreflang, JSON-LD (including dates), and analytics. Add or remove stylesheet and script includes only as specified. Do not apply the changes to other pages or languages unless they are listed. If your normal project rules require a metadata change, flag it for the maintainer rather than making an unlisted edit.

## Verify before reporting back

- [ ] Review the diff: only the listed design changes and files are in scope. Compare the protected copy, links, and metadata with the page as it was immediately before applying the handoff.
- [ ] Check desktop, tablet and mobile. Every interactive element must use the shared duration and easing tokens in `assets/css/nubart.css`: 220 ms for visible hover feedback (including link underlines) and panel fades, 260 ms for disclosure chevrons. Verify hover in and out, press/open, immediate keyboard focus outlines, and reduced motion. Report any inaccessible third-party controls separately.
- [ ] Open and close forms and lightboxes; exercise calculator steps, estimates, and print where present. Do not submit live forms.
- [ ] Check for missing assets and JavaScript errors. Report the changed files and tests run, plus anything not verified. Leave the changes for the maintainer to review.
