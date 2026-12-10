# Full redesign repository handoff

**Prepared for:** Rosa  
**Snapshot:** 2026-12-08  
**Purpose:** Review and continue the redesign from this complete working tree. This is not a production release or a per-page change package.

## Transfer boundary

- The redesign branch is `redesign`; `HEAD` and the last committed `origin/redesign` revision are `12c8769e`. The upstream content baseline is `upstream/master` at `e194a818`.
- The checkout contains additional uncommitted and untracked changes, including site edits, audit scripts, documentation, and generated reports. They are part of this handoff. **A fresh clone or checkout of `origin/redesign` alone will omit them.** Transfer the complete working directory or include the full working-tree diff and all untracked files, then verify `git status` at the destination.
- No commit, push, merge, or production deployment was made for the current working-tree changes. Follow the repository owner’s normal review and release process.
- The site is static HTML/CSS/JS and has no build step. Local browser results are not a production/CDN audit.

## Read first

1. [`../AGENTS.md`](../../AGENTS.md) and [`../../CLAUDE.md`](../../CLAUDE.md) – project rules, content/SEO safeguards, ownership, and commit policy.
2. [`README.md`](README.md) – design-system workflow and page references.
3. [`SHARED-COMPONENTS.md`](SHARED-COMPONENTS.md) – shared markup, component ownership, and motion rules.
4. [`MIGRATION-PLAN.md`](MIGRATION-PLAN.md) – sitewide sequence and execution history.
5. [`ENGLISH-LEGACY-EXIT.md`](ENGLISH-LEGACY-EXIT.md) – English-only Bootstrap/Dewi scope and remaining work.
6. The generated reports linked from [`SITE-INVENTORY.md`](SITE-INVENTORY.md), [`SITE-LINK-AUDIT.md`](SITE-LINK-AUDIT.md), and [`TRANSITIVE-ASSET-AUDIT.md`](TRANSITIVE-ASSET-AUDIT.md).

`docs/design-system/APPLY.md` is a blank template for a separate page-batch ZIP, not the instructions for this whole-repository transfer. The `pages/*/APPLY.md` files are design references and, in some cases, older batch-specific notes; check them against the current HTML and upstream before using them. They are not approval to overwrite live content or metadata.

## Current state

The redesign has a shared Nubart design system and shell, selected English page-family migrations, controlled FAQ accordions on approved English and localized routes, and route-level dependency/link/runtime audits. Recent English Bootstrap-free work includes the public GUIDE articles and feature pages listed in [`ENGLISH-LEGACY-EXIT.md`](ENGLISH-LEGACY-EXIT.md). The monetisation article’s calculator was compared against seven baseline scenarios; content, schema, links, and layout were preserved. Shared media-card link behavior was also made independent of Bootstrap.

The Bootstrap/Dewi exit is **not complete**:

- The inventory covers 571 tracked HTML files, 378 sitemap routes, and 120 English/root files.
- 443 routes still directly reference Bootstrap sitewide. In English/root, 32 files still directly reference a legacy dependency: nine sitemap-indexed, one indexable outside the sitemap, and 22 `noindex`. The current English dependency detail is in the generated inventory.
- 35 routes still have static `data-bs-*` hooks globally; none of the sitemap-indexed English routes has such a hook. Do not infer that a `noindex` page is private: `noindex` is not access control.
- The English-only exit plan and the sitewide plan remain open. No vendor assets have been deleted as part of these presentation migrations.

## Review gates and known findings

- **Owner decisions:** indexing/access dispositions, noindex and internal routes, contractual pages, print/signature materials, and other owner-review routes remain open. The inventory report lists the specific routes. Do not change legal copy or access policy as part of styling work.
- **TRANSLATE upstream drift:** copy/section differences, video source and schema, logo selection, and related metadata need Rosa’s approval before reconciliation. The current redesign deliberately preserves this drift; see the TRANSLATE section in [`MIGRATION-PLAN.md`](MIGRATION-PLAN.md).
- **External integrations:** forms, consent, analytics, and hosted video were not fully verified because outbound requests were blocked. Do not submit live leads or treat local blocked-vendor errors as proof of a production failure.
- **Local runtime audit:** the latest full checkout crawl reached an interactive/complete state on all 571 routes. It recorded 50 pages with local request errors and 31 uncaught exceptions while external services were blocked. Seven `GLightbox is not defined` errors occur on Terms routes; other listed HubSpot/Plausible exceptions are blocked-vendor paths. Two missing legacy background-image paths and malformed Portuguese (Brazil) vendor CSS URLs are documented in [`TRANSITIVE-ASSET-AUDIT.md`](TRANSITIVE-ASSET-AUDIT.md). This report is local and does not audit production output or CDN behavior.
- **Static link audit:** 33,867 references were scanned. It still finds the known `[IHK-LINK]` placeholder and four broken fragments on the German GPS article; no duplicate IDs were found. These were not changed because destinations require review.
- **Preview safety:** root `_headers` applies `X-Robots-Tag: noindex, nofollow` to this fork only. Do not deploy that file to production or mistake `noindex` for access control. The HTML still contains production analytics and live form destinations; use isolated preview configuration before sharing a public demo.

## Verification commands

Run from the repository root after changes:

```sh
python3 .claude/scripts/audit-site-dependencies.py --check
python3 .claude/scripts/audit-site-links.py --check
python3 .claude/scripts/audit-asset-graph.py --check
python3 .claude/scripts/sync-design-components.py --check
git diff --check
```

The current snapshot passes these checks. If a migration intentionally removes a direct legacy dependency, review the route diff and then regenerate the inventory/allowlist with `python3 .claude/scripts/audit-site-dependencies.py --update-legacy-allowlist`. Regenerate the link and asset reports with their scripts (without `--check`) when source changes make them stale. `node .claude/scripts/audit-runtime-site.mjs` performs a full local crawl; it blocks all off-site requests and is not a production test.

## Suggested next steps

1. Confirm the transferred working tree includes the uncommitted and untracked files, then compare the current redesign with the latest upstream before integrating anything.
2. Decide the route-access, noindex, legal, print, and internal-tool questions with their owners. Keep those routes behind their review gates.
3. Continue low-risk English migrations in small batches; request approval before any further locale rollout.
4. Reconcile the TRANSLATE upstream differences only after approval; separately review local runtime findings and determine a safe production/CDN verification plan.
5. Commit, push, and release only through Rosa’s normal repository workflow after content, browser, accessibility, integration, SEO, and production checks are accepted.
