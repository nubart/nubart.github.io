# English Nubart GUIDE: pilot performance

[GUIDE landing page](../../../../audio-guides/) compared with upstream `8dfb6967`. Median of three cold mobile Lighthouse 13.6.0 runs per version on Chromium 155, using the same local uncompressed HTTP server and simulated mobile throttling. Some runs warned about host CPU speed; use these as lab comparisons, not production metrics or field Core Web Vitals.

| Metric | Before | After |
| --- | ---: | ---: |
| Lighthouse performance score | 34 | 71 |
| Largest Contentful Paint | 11.60 s | 6.31 s |
| First Contentful Paint | 5.15 s | 3.32 s |
| Total Blocking Time | 2,183 ms | 9 ms |
| Cumulative Layout Shift | <0.001 | <0.001 |
| Initial transfer | 1.99 MiB | 0.95 MiB |
| Network requests | 68 | 35 |

Initial transfer fell **52%**, and median LCP was **5.29 s earlier**. The page now uses responsive hero variants, native image lazy loading, and a sample form that loads only when reached. It no longer downloads AOS, Swiper, Isotope, lazysizes, or the Bootstrap icon font. Bootstrap and the older styles still support legacy pieces; render-blocking CSS is a remaining optimization target.
