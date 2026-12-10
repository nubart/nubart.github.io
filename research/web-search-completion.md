# Google and Bing search discovery completion

**Status: complete.** The 60 accepted AI prompt runs were not rerun. The ten Google and ten Bing pilot listings for `real-time AI translation tools for events` were reused, bringing the search total to 120 listings: 100 new logged-out listings and 20 pilot listings. Search listing counts remain separate from logged-out and signed-in AI mention counts. This is discovery data, not evidence for vendor claims. Eligibility and final selection remain unverified.

## Query × engine matrix

`New` counts are new logged-out organic listings captured toward the 100 requested. `Total` includes the 20 reused pilot listings toward the 120 overall target.

| Exact query | Google new / total | Bing new / total | Notes |
|---|---:|---:|---|
| `real-time AI translation tools for events` (pilot reused) | 0 / 10 | 0 / 10 | Existing pilot retained; Google pilot's Vietnam locale note preserved. |
| `best instant AI translation tool for live events` | 10 / 10 | 10 / 10 | Bing ranks 5–10 began on page two. |
| `AI simultaneous interpretation for conferences without interpreters` | 10 / 10 | 10 / 10 | Bing page one had five organic listings; ranks 6–10 came from page two. |
| `KI Simultanübersetzung für Veranstaltungen` | 10 / 10 | 10 / 10 | Bing page one had two organic listings; continued across pages two and three. |
| `traducción simultánea con IA para eventos` | 10 / 10 | 10 / 10 | Bing page one supplied ten listings; ranks 9–10 had no visible title or snippet. |
| `traduzione simultanea IA per conferenze` | 10 / 10 | 10 / 10 | Bing page one had four organic listings; ranks 5–10 came from page two. |
| **Engine totals incl. pilot** | **50 / 60** | **50 / 60** | **100 new / 120 total out of 100 / 120.** |

Ads, Bing answer cards/AI summaries, related queries, and non-web modules were skipped. Each query has ten organic listings in rank order. When a listing did not expose a title or snippet, those fields were left blank. Captures identify page numbers and run IDs; direct result destinations are recorded where exposed by the result link.

## Locale and session notes

- The in-app Browser did not expose private browsing. Fresh tabs were used; logged-out status was checked from the visible `Sign in` account control after Bing was signed out.
- Google showed a German interface. Germany was shown by IP on queries 1–3; the saved visible state for queries 4–5 did not expose region. The query text was submitted exactly, without quotes or filters.
- Bing showed an English interface, with German, Spanish, or Italian result text for the corresponding localized queries. Search region was not shown or confirmed for the new searches. Bing pilot was English UI with region unconfirmed.
- The reused pilot remains as recorded: Google was Vietnamese UI with Vietnam shown; Bing was English UI with region unconfirmed.

## Unsuccessful attempts and remaining work

Initial Bing tabs for queries 2–5 showed a signed-in profile and were excluded. After signing out, fresh tabs showed `Sign in` and the searches were captured. No verification challenge was bypassed, and no search was substituted. There are no missing query slots.

Validation found 26 pre-existing AI rows pointing to `captures/pilot-2026-12-04-signed-in.txt`, which is absent in this branch. Those off-protocol signed-in Claude/Copilot pilot records remain unchanged. All new search capture references resolve.

## Leading tools by search-listing count

Counts are distinct normalized tool mentions per organic listing across the reused pilot and all 100 new listings. Multiple tools in one listing each count once; repeated mentions in a listing do not add counts. A blank tool field remains a listing but is not included in tool counts.

| Tool | Search listings |
|---|---:|
| Wordly | 15 |
| Maestra Live | 10 |
| Nubart TRANSLATE | 9 |
| Interprefy | 8 |
| Google Translate | 4 |
| ChatGPT | 3 |
| DeepL | 3 |
| DeepL Voice | 3 |
| KUDO | 3 |
| Talo | 3 |
| Boostlingo | 2 |
| Events.Studio | 2 |
| Interactio | 2 |
| Link3rs | 2 |
| LiveTranslation.ai | 2 |
| LiveVoice | 2 |
| Onsite | 2 |
| Palabra.ai | 2 |
| Simultando | 2 |
| Syntalgo | 2 |
| Transync AI | 2 |

`research/selection-draft.csv` recounts the 60 accepted AI runs once per normalized tool per answer, excludes off-protocol runs and citation-only leads from AI mention totals, and keeps logged-out AI mentions, signed-in AI mentions, and search-listing counts in separate columns. Final eligibility and selection are unverified.