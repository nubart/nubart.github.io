# Nubart agent instructions

Read and follow [`CLAUDE.md`](CLAUDE.md) for project guidance. Before redesigning a page, read [`docs/design-system/README.md`](docs/design-system/README.md) and [`docs/design-system/SHARED-COMPONENTS.md`](docs/design-system/SHARED-COMPONENTS.md).

**Reuse before inventing.** Compare the new page with the closest existing reference pages. Reuse their layouts, shared classes, SVG icons, interaction states, and timing. Keep equivalent components in shared CSS; product CSS should handle composition or a real product requirement, not restyle the same component. Full-viewport product heroes, menu hover and touch/keyboard behavior, and flat static cards are established patterns. If a new variant is needed, document what it solves. Verify matching components side by side in the browser before reporting completion.

**Motion is required for every interactive UI element you add or change.** Use shared duration and easing tokens from `assets/css/nubart.css` rather than local timings. The same interaction must have the same speed across components and pages: no instant hover feedback in normal motion mode. Verify enter and leave, pressed/open states, keyboard focus, and reduced motion in the browser. See [`docs/design-system/SHARED-COMPONENTS.md`](docs/design-system/SHARED-COMPONENTS.md) for the motion rules and exceptions.
