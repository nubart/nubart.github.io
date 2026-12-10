# Nubart website redesign worktree

This is the complete static-site redesign worktree prepared for Rosa’s review. It is a working redesign snapshot, **not a production release**.

**Start with [`docs/design-system/HANDOFF.md`](docs/design-system/HANDOFF.md)** for the transfer boundary, current status, verification commands, and unresolved owner decisions. Read [`AGENTS.md`](AGENTS.md) and [`CLAUDE.md`](CLAUDE.md) before changing the site.

- Upstream content baseline: `e194a818` (`upstream/master`)
- Redesign branch: `redesign`, last committed revision `12c8769e`
- The current checkout also contains uncommitted and untracked changes. A clone of `origin/redesign` alone will **not** include the complete handoff; transfer the full working tree or explicitly include those changes.
- Static HTML/CSS/JS site; no build step. The Cloudflare preview configuration and live third-party integrations are not production-safe defaults.

See [`docs/design-system/README.md`](docs/design-system/README.md) for page references and design-system guidance, and [`docs/design-system/MIGRATION-PLAN.md`](docs/design-system/MIGRATION-PLAN.md) for the longer rollout plan. No commit, push, or production deployment was made for the current working-tree changes.
