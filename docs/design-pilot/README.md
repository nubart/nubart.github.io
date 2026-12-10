# Nubart TRANSLATE pilot: performance

English [TRANSLATE landing page](../../ai-simultaneous-interpretation/), compared with baseline `02cb1500`. Medians of three cold mobile Lighthouse 13.6.0 runs per version in Chromium 155, using the same uncompressed local HTTP server and simulated mobile throttling. These are lab results, not production or real-user measurements.

| Metric | Baseline | Pilot |
| --- | ---: | ---: |
| Lighthouse performance score | 54 | 71 |
| Largest Contentful Paint | 14.14 s | 5.87 s |
| First Contentful Paint | 4.06 s | 3.47 s |
| Total Blocking Time | 408 ms | 17 ms |
| Cumulative Layout Shift | <0.001 | <0.001 |
| Initial transfer | 2.70 MiB | 0.86 MiB |
| Requests | 59 | 33 |

Initial transfer fell **68%**, and lab LCP improved by **8.27 s**. The mobile hero image fell from **214 KiB to 38 KiB**. Render-blocking legacy CSS remains the next performance target.
