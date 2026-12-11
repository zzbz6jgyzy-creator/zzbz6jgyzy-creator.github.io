# Decisions

Why each major choice was made. Newest first. Add an entry whenever a real choice is made.

## 2026-11-29 · xAI is now SpaceXSI: headings first, not a site-wide replace

- **Decision:** rename xAI to SpaceXSI only in the homepage and Grok hub headings, titles and share text (owner: "just change the main heading etc"). Use "SpaceXSI", not "XSi": SpaceX renamed xAI to SpaceXAI in July 2026 and Musk said in October it would become SpaceXSI (the account handle is @SpaceXSI), and the site's stories already use SpaceXSI. The Grok hub keeps "(formerly xAI)" in its description so searches for xAI still find it.
- **Why not everything:** about 3,000 visible mentions on 281 pages include dated stories that report what the company was called at the time (rule: names as sources use them), about 560 links to `?topic=xai` (a live URL: ask before changing), and 200 links to x.ai and docs.x.ai, which are real outside addresses.
- **Left for a decision:** the footer line and its "not affiliated" wording, the newsletter box, the Grok menu entries, the RSS description, the About and editorial pages, and `build-seo.py`'s site description.

## 2026-11-24 · CSS cleanup: delete dead rules, don't split styles.css

- **Decision:** remove the rules in `styles.css` and `theme.css` that no page can use, instead of moving single-page rules out of `styles.css` as the plan proposed. A rule counts as dead only if no page that loads the file can match it: its HTML, every script it loads, data files, templates and markup builders, and class names scripts build from a prefix; every removed selector was then confirmed unmatched in Chromium on all pages in both themes.
- **Why:** the audit's "about 54 KB serves single pages" turned out to be 60 KB that serves no page at all (old hero, updates, FSD, gear and calendar layouts that moved to page stylesheets). Only about 3.7 KB serves exactly one page, so moving it would save little and touch many files.
- **Deferred:** replacing `theme.css` patches with token swaps and dropping the `theme.js` reorder (a visual refactor of light mode that needs its own before/after review), the `.sd-table` rules inlined in 103 articles (about 0.4 KB gzipped each), the two identical viewer stylesheets (one rarely visited page each), sharing the live-data requests across homepage scripts.

## 2026-11-23 · Navigation: six menus, no repeats, Menu button below 1280px

- **Decision:** the proposed nav (`scripts/nav.next.json`, shown on every preview) keeps each link in one menu list (feature cards aside), renames "Robotaxi tracker" to "Cybercab fleet", adds a Grok menu and drops the phone "Quick access" list. To fit six menus the bar loses its "Ctrl K" hint, tightens the menu buttons and switches to the Menu button below 1280px.
- **Why:** 8 of the 44 menu links appeared in two menus, Grok (one of the site's three topics) had no menu of its own, and the Quick access list repeated four menu links on phones. A sixth menu overflowed today's bar by up to 68px at 1280px and 28px at 1440px.
- **Rejected:** merging Explore into another menu (not asked for; it keeps explainers, wallpapers and games), icon-only Members or Your Daily (both are key entry points), a horizontally scrolling menu bar.

## 2026-11-23 · Articles: the reading tools move below the lead photo

- **Decision:** on article pages the reading tools and "On this page" move from between the standfirst and the byline to just after the lead photo or video. The approved plan said "CSS only, DOM unchanged"; this is the one exception, and it only moves page furniture.
- **Why:** measured over the 40 newest stories on a 390×844 phone, CSS-only compaction put the lead photo at a median of 746px (26 of 40 below 700px; live is about 1,100px). Moving the two blocks puts it at about 615px (10 of 40 below 700px, all with very long headlines or standfirsts). The headline, standfirst, byline and photo then share the first screen, which is what readers arriving from X see.
- **Safe because:** `editorial-dates.py` strips `sd:article-wayfinding` already and will strip `rs:tools` once step 3 adds it to `BLOCKS`; from then on moving the two blocks changes no article's fingerprint (a test checks the article text and media are otherwise identical). `article-reader.js` finds its toolbar by selector, not position.
- **Step 3 is still a visible date change, on purpose:** adding `rs:tools` to `BLOCKS` stops the 9 Nov 2026 toolbar relabel (PR #307, "Share" to "Post on X / Copy link / Share…") counting as an edit, so about 83 of 166 stories lose a wrong "Updated 9 Nov 2026" and `dateModified` (editorial rule 6). Step 3 ships that correction on its own, with the list of pages and their corrected dates.
- **Rejected:** shrinking the disclosure to 12px or clamping the standfirst (hides or shrinks editorial text); a fixed bottom toolbar (covers text and fights Safari's bottom bar); a grid or flex article (breaks margin collapsing across every article body).

## 2026-11-22 · News-first redesign: preview pages first, one switch, shared ds layer

- **Decision:** a news-first redesign (same logo, red and dark look, section colours kept) for the homepage, articles, hubs and Dispatch list, and trackers. It is built as one shared layer (`ds.css` tokens and components, `ds-components.js` renderers) and shown first on hidden `/preview/` pages composed from the live pages, then switched site-wide in one PR. Every page and URL stays.
- **Why:** on phones the first story sat 1.5 to 2 screens down under slogan banners; about 29 separate hero implementations and 2,204 distinct colours (168 reds, the core red failing AA as text) made consistency impossible. Previews built from live pages let the owner judge the real design with real data without touching readers, bots or the other builders.
- **Rejected:** a design flag on live pages (duplicate markup shipped to every reader and two h1s per page during the preview), a long-lived redesign branch (bots rewrite generated pages every 30 minutes, so it would conflict constantly), and the paused Astro move (the owner chose the current stack).

## 2026-11-09 · Event pages: flat URL, one launch time, data-driven

- **Decision:** `/starship-flight-15.html` (flat, like every other page) built from `data/event-pages/*.json`; the time comes only from `data/events.json`.
- **Why:** the site has no extensionless URLs and Cloudflare is set to `html_handling: none`, so `/starship/flight-15` would need new routing. One source for the time means a slip is a one-line edit.
- **Also:** the saved countdown shows the absolute time (correct without JavaScript, never a stale "in 2d"); a featured-event strip counts as first-screen showcase content in the homepage test.

## 2026-11-06 · Refresh cadence comes from a Cloudflare cron, not GitHub's schedule

- **Decision:** a Worker (`workers/sd-refresh/`) dispatches the refresh workflows with `workflow_dispatch`. The GitHub `schedule:` triggers stay as a fallback.
- **Why:** GitHub's scheduler ran our "every 30 minutes" jobs every 4 to 8 hours, so trackers lagged on busy news days. Cloudflare is already in front of the site. Cost: one fine-grained token (this repo, Actions write) that expires and must be renewed.
- **Rejected:** removing the GitHub schedules (no fallback if the token lapses); polling from the browser (cannot commit data).

## 2026-10-31 · Earth explorer: dots stay on the world

- **Decision:** occupancy may shift a planet’s name, never its tap dot. Inner worlds that project onto the Sun lose their label.
- **Why:** from 95 AU the inner planets sit on the star. Sliding the whole button hid Jupiter and broke tap-to-travel.
- **Rejected:** dropping any label after 120 px of shift, or enlarging the pick radius to chase a drifted dot.

## 2026-10-31 · Earth explorer: illustrate the Sun, do not claim a live feed

- **Decision:** animate the Sun with a photosphere overlay and an additive corona (streamers and flare jets). Keep the sourced surface map. Say in credits that this is an illustration.
- **Why:** a static yellow ball is dead next to the tour’s close Sun pass. A live SDO texture would be a new feed, a lie if we faked timestamps, and a mobile-weight problem.
- **Rejected:** volumetric raymarching (too heavy on phones), a real-time solar observatory API, and blooming the whole scene.

## 2026-10-31 · Earth explorer: the tour is a sequence of shots

- **Decision:** keep one button and the same autopilot. Rebuild the itinerary as establishing shots, close passes, orbit slides and look-at-another-world frames (Earthrise; Io/Ganymede with Jupiter; the Sun from Pluto). End at home, not on a dim 55 AU Sun.
- **Why:** one similar close-up per world was a slideshow. The interesting pictures are relationships and changing angle, not a roll-call.
- **Rejected:** a scored cinema overlay, invented moons, or a free-look camera that leaves the floors.

## 2026-10-30 · Earth explorer: a Solar System tour, not a cinema overlay

- **Decision:** one panel button plays a 15-stop close tour (Sun to Pluto, including the Moon and the Galilean moons). No HUD on the canvas, no scored “cinema mode”, no invented worlds.
- **Why:** the path player already existed for tests. The missing piece was a sourced itinerary and a way to start it. Distances sit above the same floors as free flight. Jupiter’s moons only appear as themselves, not as a fake Saturn-moon set.
- **Stop:** any movement input cancels, same as a single-world fly-to, including Esc during the pause at a stop. Reduced motion jumps to Pluto.

## 2026-10-30 · Earth explorer: draw the eclipse cone, do not invent a path

- **Decision:** when the Moon’s or Earth’s shadow actually falls on the other body, draw umbra and penumbra from Astronomy Engine’s cone. Do not stroke a path of totality, do not invent historical clouds for 8 Apr 2024, and do not change the shared Starship Earth shaders.
- **Why:** the clock already jumps to sourced eclipse peaks. The missing piece was the shadow. `CalcShadow` is not exported, so the explorer repeats that published formula (Montenbruck & Pfleger; same `k`/`p`/`r` as the vendored 2.1.19 source) on `GeoVector`/`GeoMoon`.
- **Look:** a multiply overlay on Earth (above the cloud shell, dayside only) and a copper tint on the Moon. Classification is a spherical-Earth read of the cone (`u > 0`, then umbra/penumbra vs body radius). The library’s published kind can differ on hybrid eclipses because it uses the flattened geoid.
- **Rejected:** a hand-drawn totality track, a downloaded NASA eclipse map, or darkening the Sun’s mesh.

## 2026-10-30 · Earth explorer: only bodies Astronomy Engine can place

- **Decision:** add Pluto and Jupiter’s four large moons, with glow sprites for unresolved discs. Do not add Ceres, Titan or other moons this engine cannot position.
- **Why:** the explorer’s ephemerides are Astronomy Engine 2.1.19. Inventing Keplerian Ceres or Saturn-moon paths would break the sourced-figures rule. Pluto is a first-class `Body`; the Galilean moons have `JupiterMoons`. Their IAU rotation is not in the library, so those four moons keep identity axes and no texture.
- **Sprites:** a sub-pixel mesh is unpickable. A glow billboard (additive point, sized in pixels, hidden when the disc is already large) plus the existing 28 px pick radius and label dots keep distant worlds selectable without inflating radii.
- **Rejected:** downloading uncredited moon maps, or a simplified Ceres ellipse from memory.

## 2026-10-30 · Vendor MotionSites and elephant/goldfish as project files

- **Decision:** install both as committed project skills/commands, not as user-global plugins or an npm CLI on the container.
- **Why:** cloud sessions do not load Claude plugins, and this repo already vendors `.claude/skills/`. Cursor discovers `.cursor/skills/`. Elephant/goldfish's official Cursor bootstrap writes customized `/eg-*` skills plus a CLAUDE.md/AGENTS.md snippet; MotionSites' official manual install is "copy the skill folder".
- **Rejected:** `npx motionsites` as the only install (that CLI pulls individual slugs; the user asked for Motionsites the skill). Google's `elephant-goldfish-model` plugin (different product; no Cursor harness). User-only `~/.claude/skills/` (dies with the session).
- **Licence:** MotionSites instructions/scripts are MIT and are committed. `examples/` and `media/` remain © MotionSites ("may not redistribute as a prompt or media collection"). This repo is also the public GitHub Pages source, so those two folders are gitignored and fetched locally with `scripts/fetch-motionsites-shelf.sh`. Elephant/goldfish templates are customized for this static-site stack. We do not duplicate the Motionsites tree under `.cursor/skills/` — Cursor already reads `.claude/skills/`.

## 2026-10-30 · Earth explorer: a simulated UTC clock, clouds stay live

- **Decision:** time is a separate module (`earth-time.js`), like the flight camera. Live follows the wall clock. Speeds, reverse, a picked date and eclipse jumps are simulated UTC. Existing Pause still only stops the camera.
- **Why:** sunlight and ephemerides already take a Date; the missing piece was a clock the panel can drive. Jump-to-next eclipse uses Astronomy Engine search (already vendored) so the date is sourced, not invented. Shadow drawing is a later PR.
- **Clouds:** the EUMETSAT infrared frame is a real observation at a real time. Simulated time does not invent a historical cloud map. The provenance chip on Earth/Moon reads `Simulated time · … · clouds not for this time` (or `· illustrative clouds` if the feed is down); the Clouds row says the same.
- **1× from Live stays Live.** Taking 10× (or a date, or reverse) leaves Live. Live is the only way back to the wall clock.
- **Picker is UTC.** `datetime-local` has no zone, so the field is labelled UTC and parsed as UTC.
- **Speed uses monotonic elapsed time.** Live still reads `Date.now`. Browser tests freeze `Date.now` for the cloud fixtures, so 1000× would otherwise stand still.

## 2026-10-30 · Earth explorer: Ground mode removed, orbital zoom floor

- **Decision (owner, 30 Oct 2026):** remove Ground mode and the street map entirely. In the owner's words it "zooms into a flat map, it looks terrible". The camera stops well above the surface. First cut 400 km (ISS-like); the owner then chose **2,500 km** on 30 Oct 2026 after seeing 400, 1,000 and 2,500 km samples, because the imagery is only crisp from there. To be lowered when sharper imagery lands.
- **Why:** the handoff from a photographic globe to a flat vector map broke the experience at exactly the moment of highest attention, and the data on either side of the join (2K to 16K historical imagery vs OpenStreetMap vectors) does not match. It also cost a 1.6 MB engine, three third-party map hosts and an attribution burden for a feature the owner did not want.
- **What we kept:** the place picker, because flying the globe to Manhattan or Starbase still does something useful in space view.
- **How the floor works:** one constant (`MIN_ORBIT_ALTITUDE_KM`), one soft-approach function, one clamp in `setZoom()` plus a per-frame guard. See `docs/earth-cosmos.md`, "Zoom floor".
- **Consequence:** we do not offer anything closer than 2,500 km. If street-level is ever wanted again it needs real photographic data (it would need its own approval and licence review), not a styled map.

## 2026-10-30 · Earth explorer: a clean canvas, one modal panel, auto-hiding controls

- **Choice:** the 3D view carries no text by default. An opening overlay holds the headline; a native modal `<dialog>` (side panel or bottom sheet) holds every control and credit; a four-button HUD fades when idle.
- **Why:** on a phone the old hero, place card, caption and dock covered most of the Earth. A modal dialog gives the focus trap, Esc, inert background and focus return for free, which is safer than a hand-rolled disclosure. The cost is that the canvas is not interactive while the panel is open.
- **Pause stays reachable (WCAG 2.2.2):** the fade is opacity only, the button stays focusable and in the accessibility tree, and any activity brings it back. On touch devices an idle HUD has pointer-events off, so the first tap is not swallowed: it passes through to the canvas (it may select a place) and also wakes the HUD; the next tap reaches the buttons. Invisible buttons are never hit by accident.
- **Labels:** kept as real buttons (keyboard, screen reader, tap-to-travel) but transparent until hover/focus or the "Show labels" switch. The headline and distance are spoken through a live region instead of shown.
- **Credits:** a short credit paragraph is in the panel itself, with the full notes one tap further. Map attribution is MapLibre's compact control plus the panel credits.
- **Camera:** removed the globe's view offset (14% right on desktop), which only existed for the old text column. Rendering and lighting are otherwise untouched; stage 2 and 4 own those.
- **Theme:** this page is dark only by design (`color-scheme: dark`); there is no light variant to test.

## 2026-10-29 · Gear second pass: a need-based list, CSS-only filters, two disclosures, no photographs in the list

- **Choice:** replace the shop-by-shop banners and photo grids with one list of equal cards grouped by what people want (interior, screen and glass, wheels, exterior and performance), with radio-button chips as the filter and a plain sticky three-link nav.
- **Why:** readers shop by need ("floor mats", "screen protection"), not by retailer; the first redesign was image-heavy and repeated the same Cybertruck photos. Icons instead of photos remove the duplicates and about half the page weight, and keep the cards the same size.
- **Filters without JS:** radio inputs plus `:has()` (supported in current Chrome, Safari and Firefox). Older browsers simply show every card. JavaScript only adds a count and deep links.
- **Editorial rule 7 ("a visible note next to" affiliate links):** the note sits immediately beside the first affiliate links (the two shop-all buttons, directly above the model picker) and again directly after the list; every card also carries its source label, an external arrow and a screen-reader "affiliate link" name. Repeating the full sentence on every section was judged noise rather than extra disclosure.
- **Categories:** assigned in `data/gear.json` (a card may belong to more than one, e.g. Sunshades are Screen and glass and Interior). No new products, prices or claims; descriptions are the existing ones.
- **Trade-off:** icons are generic line drawings, not product photos; if photos return they should be product-accurate and credited.

## 2026-10-28 · Gear: a builder and data file, a picker instead of a card wall, no new fonts or libraries

- **Choice:** give `gear.html` its own builder (`scripts/build-gear-studio.mjs`) and data file (`data/gear.json`), restyle it as a dark car-led hero with a "Choose your Tesla" picker, and keep every product, price-free description, partner link and credit as published.
- **Why:** the page was hand-edited HTML (`build-buying-studio.mjs` builds the buying guide, not Gear), so a redesign would have been unreviewable and easy to break. The model picker is the real job of the page (readers arrive knowing their car), so it is the hero, not the fifth section.
- **Partner links:** the picker links only to URLs already on the page. EV Bandit has no per-model collection URL in our content, so the tile's second action jumps to the on-page EV Bandit shelf rather than a guessed link.
- **Header:** dark glass over the stage in both themes, scoped to `.gx-page` by pinning the navigation's `--sdn-*` tokens (the Roadster page does the same by overriding selectors). Worth moving into one shared class later.
- **Motion:** CSS scroll-driven reveal only (off under reduced motion, absent where unsupported); no hero animation so LCP is not delayed. One 20-line script only highlights the quick-nav.
- **Accent:** Tesla red, not the Roadster page's amber; this is a shopping page and red is the brand's single sharp accent.
- **Trade-off:** images are now generated by a local script (needs sharp) and committed, like the existing `build-images.mjs`; the CI check rebuilds markup but not images.

## 2026-10-28 · Roadster: a hidden preview first, new data file, no animation library

- **Choice:** build the rebuilt Roadster page at `/roadster-preview.html` (noindex) from a new data file and builder, and swap it into `/roadster.html` only after the owner approves it.
- **Why:** the Roadster page is one of the busiest. A preview lets the owner judge it on a phone, and a separate builder and data file leave the live page and its tests untouched. Official sources only, as chosen: Tesla's CDN, the official YouTube replay and outlets we opened.
- **Motion:** native CSS scroll-driven animations with an IntersectionObserver fallback rather than GSAP or Lenis. GSAP ScrollTrigger is now free but adds weight we do not need, and Lenis hijacks native scrolling. Firefox lacks scroll-driven animations by default, so it gets the fallback.
- **Trade-off:** until the swap there are two Roadster pages; the preview is hidden, so readers only see the live one.

## 2026-10-28 · Teslascope 689 vs 94 stays all-hardware, not HW3-only

- **Choice:** keep the audit’s 689 vs 94 figures as Teslascope’s all-hardware snapshot of 2026.38.5.11 vs 2026.38.5.10, the two builds that carry v14.3.13 (HW4) and HW3 v14.3 Lite.
- **Why:** those counts mix hardware. Calling them HW3-only would overstate how many HW3 cars are on that build. A separate Teslascope HW3 sample showed 267 vs 16. Calling 2026.38.5.11 the most widespread Lite-carrying build is also false: 2026.38.5.1 had 1,029 cars in the same snapshot.
- **Rejected:** swapping in 267 vs 16, or ranking 2026.38.5.11 as the most widespread Teslascope build that carries HW3 v14.3 Lite.

## 2026-10-28 · Promise ledger: Flight 15 and add-your-car stay In progress

- **Choice:** add the 25 Oct B22 fire and 26–27 Oct Ship 42 fires, plus Elluswamy’s Q3 “Q2 next year” line, as evidence. Leave both statuses In progress.
- **Why:** the 28 Oct audit listed the evidence as required and the status change as an editorial call. Q2 2027 is later than “in 2026”, but reclassifying as Revised is a judgment, not a sourced outcome.
- **Rejected:** rewriting the original 2025 Musk wording, or copying the StockAnalysis transcript onto this record. The audit named TeslaNorth for this quote.

## 2026-10-28 · Launch refresh: cached rows lose ties so a changed NET is kept

- **Choice:** `merge_rows(cached_rows(...), rows, previous_rows)` so a later group wins when ranks tie. Terminal statuses (rank 4) still beat Go.
- **Why:** PR #220 merged cache last. `merge_rows` keeps the last row on a tie, so any NET change that did not also change status was frozen at the 27 Oct 11:21 GMT snapshot (Starlink 15-21 stayed at 05:14 UTC).
- **Rejected:** dropping the cache entirely. It still supplies backfill and done rows when LL2 omits them.

## 2026-10-28 · Rebuild JS bundles: own concurrency group

- **Choice:** `js-bundle-main` instead of sharing `data-push-main`. Still `cancel-in-progress: false`, still `ci-push-retry.sh` for push races.
- **Why:** GitHub keeps one pending run per group, so a newer data-push job cancelled the bundle rebuild after #246–#248.
- **Rejected:** re-dispatch on cancel. A separate group is simpler and does not wait on another workflow.

## 2026-10-28 · FSD tracker: safety claims shown as Tesla's claims, never as our conclusion

- **Choice:** show Tesla's crash-rate comparisons with what each group is, the window, and the caveats; label all of it Reported; draw no safety conclusion.
- **Why:** tesla.com is not reachable by our fetcher, so we cannot call anything Disclosed, and the comparison groups differ. Promises are read from the ledger by id so there is one copy of the wording.
- **Trade-off:** the numbers depend on secondary reports until someone can open Tesla's page; the next refresh should check it.

## 2026-10-27 · FSD tracker: a separate page, charts without a library

- **Choice:** build `/fsd-tracker.html` beside `/fsd.html` instead of rewriting it.
- **Why:** the owner wants to compare the two and delete whichever loses. A separate page, builder and data file make that a one-file removal.
- **Charts:** plain SVG drawn at build time, with a table view and about 1 KB of script for tooltips. It matches the Optimus and Cybercab pages and keeps phones free of a chart library. Revisit if a chart needs dense time-series interaction.
- **Scope:** the independent "miles per critical disengagement" block from the plan is dropped at the owner's request.

## 2026-10-27 · Cybercab guide: draw only what is known

- **Choice:** an original illustration with markers only on features whose position is public; the charge port and battery are listed under "Known, but not placed".
- **Why:** a convincing X-ray would invent internals Tesla has not published. The Optimus guide's X-ray follows Tesla's own 2022 description; there is no equivalent for Cybercab.
- **Rivals:** only figures opened from the company (Waymo's blog, Tesla's deck, Zoox's site). Third-party weekly ride counts conflict, and Baidu's site refused access, so they stay out.
- **Capacity:** shown as arithmetic with a visible "not a forecast", because Tesla has published no output and "installed capacity" is routinely misread as production.

## 2026-10-27 · Cybercab guide: a new page, not a rebuild of the tracker

- **Choice:** a separate guide page with its own data file, builder and workflow; `cybercab.html` stays the live tracker.
- **Why:** bots rewrite `cybercab.html`, `cybercab-cities/` and the mobility snapshot twice a day. A rebuild there would collide with them and risk the live counters. A new page has no overlap.
- **Promises:** referenced by id from `data/promises.json` instead of copied, so the ledger stays the one place wording and status change.
- **No 3D model:** the only free scan was poor and the good one is paid. Part 2 uses an original illustration, labelled as ours.
- **Labels:** Disclosed means Tesla or a regulator said it in a document we opened. Spec numbers from news reports are Reported even when the outlet read an official filing.

## 2026-10-27 · Optimus 3D: a fan model, cut at the joints

- **Choice:** use Michael's CC BY 4.0 Sketchfab model (the most detailed downloadable Optimus) and cut its single fused mesh into 17 parts ourselves, rather than wait for an official model (none exists) or hand-build a low-detail one.
- **Why:** the Cybertruck and Model 3 explorers set the pattern: a licensed exterior plus illustrative internals in code. A fused mesh cannot explode, so the cuts sit where the real robot has joints.
- **Honesty:** the author titles it Gen 3, but it resembles Gen 2, so the page calls it fan-made, not Tesla CAD. Internals follow Tesla's 2022 description; Gen 3's are unpublished.
- **Cost:** 2.1 MB, loaded only on request. The 100 MB source zip stays on the `optimus-model-source` GitHub release and is not served.

## 2026-10-27 · Optimus guide: label every number, never fill gaps

- **Choice:** every figure on `/optimus.html` carries one of three labels (Disclosed by Tesla, Target, Reported) plus a source opened on the review date. The generations table shows "Not published" instead of combining figures from different years into a made-up current spec.
- **Why:** Optimus coverage elsewhere mixes 2021 concept targets, 2022 prototype figures, patents and leaks into one "spec sheet". Our edge is being the page people trust, per the editorial rules.
- **Kept the stack:** the existing data → validator → builder pattern (`data/optimus-studio.json`, `optimus-model.js`, `scripts/build-optimus-studio.mjs`), no framework or new dependency. The page stays readable with JavaScript off.
- **Trade-off:** the page shows fewer numbers than rival sites. Rivals' figures are their makers' own, labelled as such.

## 2026-10-27 · Robotaxi Boss: windows, tokens and a real way to lose
- **Decision:** campaign and daily resolve each day in four windows with a short dispatch pause; interventions cost dispatch tokens; the week can end early on low reputation (under 15) or negative cash. Training stays on the original single-shot day and never fails.
- **Why:** the old game had no lose state, one dominant strategy and a campaign identical on every replay. Windows give timing decisions (rush hours, concert let-out, airport delay), tokens limit them, contracts and the shop add trade-offs, and weeks escalate.
- **Tuning:** a scripted bot with no interventions: doing nothing is suspended by day 3, a fixed sensible plan nearly finishes the daily week and completes campaign week 1, and a plan that buys routing, care and ops completes the week. Real play with surge and rebalance should do better than the bot. All numbers (token count, surge effect, permit floor 15, repair costs) are single constants in `robotaxi.js`.
- **Test safety:** `runDay` stays synchronous under reduced motion (windows resolve in a loop), resume snapshots are unchanged, and week 1 uses the same seed as before.

## 2026-10-27 · Hot Staging gets Max-Q, gusts and Raptor-outs in campaign and daily only
- **Decision:** the new mechanics (seeded gust schedule, one mid-flight engine failure from flight 2 / in daily, Max-Q load with a throttle-down control) apply to campaign and daily. Training keeps its exact timings, no wind and no Max-Q. Gusts and the engine event are generated at reset from the seeded rng, after the existing draws, so daily seeds stay fair and the old determinism test still holds.
- **Why:** the browser tests pin training timings, and the first minute should stay simple. The throttle trade-off (65% steering, 0.6x clock) gives a real decision instead of a button to hold.
- **Tuning:** a crude tap-bot with 150 ms reaction clears 2 to 5 campaign flights and full daily sets, so the ramp is playable. All values (`GUST_AV`, load rates 0.46 and 0.05 per second, Max-Q band 0.34 to 0.62) are single constants in `staging.js`; tune from player feedback.

## 2026-10-27 · Hot Staging stays on Canvas 2D (no PixiJS/WebGL)
- **Decision:** the overhaul keeps Canvas 2D and adds `staging-fx.js` (pure drawing helpers). The planet surface is rendered at half resolution into a cache canvas and blitted; heavy static parts are cached rather than redrawn.
- **Why:** a WebGL engine would add a large dependency to a page that must keep Core Web Vitals green, and WebGL is riskier in the headless CI browser. Measured cost of the new scene is about +4 ms per frame in software rasterisation (much less on a GPU).
- **Rejected:** PixiJS v8 / Phaser 4 for now. Revisit if a later phase needs thousands of particles or shaders.

## 2026-10-27 · PRs do not carry bot-generated studio output
- **Decision:** Feature PRs change source only (builders, models, hand-edited `data/events.json`, article HTML, tests). Saved pages, `data/*-studio.json`, hashed `assets/js` bundles, `index.html` prerender and `data/launches.json` stay as main last wrote them. Studio CI still *runs* the builder on the PR (so browser tests see the new logic) but skips the `git diff` ownership check. That check still runs on push/schedule/`workflow_dispatch`. After merge, `home-build.yml` and `js-bundle.yml` (triggered by `*.js`, `data/events.json`, the tesla/calendar models) commit the rebuilt output. News/Starlink/newsletter jobs no longer `git add *.html`.
- **Why:** news-snapshot (`:12/:42`), updates-snapshot (`:20/:50`) and launches-refresh (`:17`) rewrite the same HTML/JSON every half hour. A PR that committed a snapshot of those files became unmergeable before it could be reviewed. Rebasing just restarted the race.
- **Rejected:** keep committing generated files and hope a rebase lands in a quiet window. The jobs are too frequent. Also rejected: `merge=ours` on generated files — GitHub’s mergeable check does not honour a custom merge driver.

## 2026-10-27 · Newest software build is highest version on the newest first-seen day
- **Decision:** homepage and Tesla overview pick the newest Teslascope build by UTC first-seen *day*, then numeric version. 2026.38.5.11 beats 2026.38.5.6 when both were first seen on 24 Oct, even if `.6` has a later timestamp.
- **Why:** “newest build reporting” means the later point release, not whichever row Teslascope logged a few minutes later. The software tracker already compared versions this way.

## 2026-10-26 · Claude Code project setup (agents, commands, hooks, skills)
- **Decision:** five subagents (`designer`, `frontend`, `seo`, `reviewer`, `content-ops`), six slash commands (later plus five `/eg-*` commands), three hooks, two skills (later plus MotionSites) and
  two rules files live in `.claude/`; helper scripts in `scripts/audit/`, `scripts/new-article.py`, `scripts/newsletter-draft.py`.
  Details in `docs/claude-code-setup.md`.
- **Why:** repeatable work (publishing, auditing, shipping) should be one command from a phone session, and the mistakes this
  week (broken meta tags, builders overwriting each other, a hard-coded launch time in a test) should be caught before commit.
- **Adapted to today's stack.** The research recommended Biome/Prettier, `astro check` and lint hooks for an Astro project. The site
  has none of that yet, so hooks check what exists: secrets, JSON/JS/Python syntax, `<head>` hygiene, DRAFT markers and the unit
  tests. They are written so `astro check` and lint can be added when the migration happens.
- **Auto-format is deliberately narrow.** Much of this repo is generated or minified (one-line CSS and JS, built pages, data JSON).
  Reformatting it would bury real changes in huge diffs, so only Markdown and short-line CSS/JS/JSON are formatted.
- **Plugins don't load in cloud sessions**, so skills are files in `.claude/skills/`, not plugins.

## 2026-10-26 · Keep the static stack for now; migrate to Astro on Cloudflare only with approval
- **Decision:** fix the audit's P0/P1 issues on the current stack first. Astro 7 + Cloudflare Workers is the recommended migration,
  done page by page with the current site served unchanged from `public/` on day one. Not started.
- **Why:** the site already scores well; the problem is the cost of change (generator scripts that overwrite each other, 65
  stylesheets, no shared components, publishing from a phone). See `docs/audit.md` §7 and `docs/research.md`.

## 2026-10-26 · Theme follows the device until the reader chooses
- **Decision:** `theme-boot.js` applies the light theme from `prefers-color-scheme` unless `sd-theme` is saved; only the toggle saves.
- **Why:** the brief requires system-preference support; the old code saved "dark" on every load, so a choice could not be told
  from a default. Returning visitors who already have "dark" saved keep it until they toggle.

## 2026-10-26 · Headlines are never cut mid-sentence
- **Decision:** `<title>` ends at a whole clause (suffix only when it fits); `og:title`, `twitter:title` and the NewsArticle
  `headline` carry the full headline (`seo_lib.headline_title`, `seo_lib.social_headline`).
- **Why:** share cards and search results read "SpaceX's $40 billion GPU deal is four".

## 2026-10-26 · Migration starts as a packaging layer, not a move
- **Decision:** `astro/` builds the existing root into `dist/` for Cloudflare Workers static assets, with a parity test. Pages move into Astro one at a time via `astro/ported.json`.
- **Why:** the root can't be restructured while ~80 builders and 12 bots rewrite it in place. This gives real cache and security headers and a preview URL now, with zero live change and a one-folder rollback. Details in `docs/migration.md`.

## 2026-10-27 · Markdown authoring on the existing pipeline, not an Astro-emitted article
- **Decision:** `content/dispatch/*.md` renders to `dispatch/*.html` in the repo (`scripts/render-article.py`); the seven generators keep running over it.
- **Why:** an Astro-built article would skip related stories, contents, SEO graph, feed and sitemap until all seven generators are rewritten (P6). This gives phone publishing now with no change to existing pages.

## 2026-10-27 · Homepage client refresh kept, but only swaps when stories changed
- **Decision:** `home-v2.js` reads Dispatch card titles from `h2, h3` and compares the fetched lead and supporting stories with what is already rendered. If hrefs and titles match, it leaves the DOM alone.
- **Why:** the pre-render (`scripts/build-home.js`, ~30 min) normally already holds the newest stories, so the refresh is a no-op and cannot shift layout. It only swaps when a story landed since the last build, which is the case the refresh exists for. Removing it would delay new or pinned leads by up to 30 minutes.

## 2026-10-30 · Earth explorer: Neutral tone mapping, analytic atmosphere, stay on three r170
- **Decision:** Khronos PBR Neutral at exposure 1.2 for the explorer renderer (was ACES 1.08). The atmosphere is a per-pixel single-scattering integral with the Chapman function for the Sun path, evaluated in linear light inside the surface and cloud shaders (the shell only draws the limb). Three.js stays at r170.
- **Why Neutral over AgX and ACES:** same scene, same views (day glint, terminator, sunset limb), after the haze was moved into linear light. Deep ocean (sRGB): AgX 1.25 (52,83,114) is a washed grey-blue; Neutral 1.0 (11,48,81) and 1.2 (15,53,89) are deep blue, closer to DSCOVR EPIC. Sahara: AgX (193,178,159) desaturated, Neutral 1.2 (219,187,144) keeps its colour with no channel at 255; clouds reach about (230,233,234), not clipped. City lights stay saturated warm under Neutral and go grey under AgX. ACES clipped clouds and desert to flat white in the first pass. Moon and Solar System views were checked and show no regression.
- **Engine and method:** r170 has Neutral, AgX, `textureGrad` and WebGL2; r186 has nothing we need, so an engine change is risk without a visual gain. Hillaire-style LUTs need extra passes and textures that pay off for ground-level skies, not one planet from space; bloom would need an HDR composer on phones for one highlight. The Starship replay deliberately keeps the legacy shaders and ACES.

## 2026-10-30 · Earth explorer: a flying camera (orbit + free flight + autopilot) instead of a zoom slider
- **Decision:** the camera is its own module, `earth-flight.js`: anchor + km offset + quaternion, critically damped springs, speed proportional to the altitude above the nearest surface, an orbit mode and a free-flight mode, and an autopilot on a curved, obstacle-clearing path paced in log distance. Owner approved "Free flight + autopilot".
- **Why this shape:** (1) positions as (nearest anchor, small offset) keep float32 precision at every scale without a logarithmic depth buffer or a rebuild of the cosmos renderer. (2) The exact closed-form critically damped spring makes inertia identical at 15 and 144 fps (tested), where the old per-frame lerps and fixed-duration fly-to were not. (3) Speed = rate x altitude is uniform on a log scale, which is what made the old linear zoom feel wrong. (4) The autopilot separates the curve (Bezier, radial departure and arrival, swing searched against the exact polyline) from the pace (log ratio of travelled to remaining distance), so a trip leaves and arrives exponentially and a short hop and a trip to the galaxy use the same code.
- **Choices to review:** scrolling out in orbit mode is not cut off at a body's sphere of influence (the scale rail and "zoom to the galaxy" keep working); free flight is entered explicitly (F, right-drag, the panel, or cancelling an autopilot) and scroll then sets the cruise speed, as asked. Other worlds' floor is 0.4 radii altitude (Earth stays 2,500 km, owner decision). No thumb pad: two-finger drag moves on touch. Pure-maths module with no three.js so it is unit-testable in node; positions come from the cosmos module through one function.
- **Rejected:** Rewriting the cosmos renderer around a camera-relative origin (the anchor scheme does the same job for far less risk); log-depth buffer (not needed once near/far follow altitude); hard-coded per-pair waypoints for the autopilot (the search covers any pair, and any future body).

## Open: review ratings
Reviews deliberately replaced unexplained numeric scores with recommendations (`docs/reviews-studio.md`). Google's review rich
results require a rating. Adding one is an editorial decision for the owner, not a technical one; until then no `Review` schema.

## 2026-11-05 · A page-flip book edition of "Tesla: The Plan", as a hidden preview
- **Decision:** build `tesla-the-plan-book.html` (noindex, unlinked) with StPageFlip 2.0.7 vendored under `vendor/page-flip/`, paginating the article text in the browser. Not wired into CI or the sitemap. The standard article stays the canonical, accessible version.
- **Why:** the owner asked to test a book format for the long read. Research on 5 Nov 2026: MIT, no dependencies, 904 stars, 43 open issues, last npm release April 2021, a 2024 issue asking for it to be marked abandoned, and 2026 issues (destroy() leaves the render loop running; HTML-mode boundary bugs). It still works, so it is used as asked, self-hosted and pinned, and designed around the known problems (no destroy(); reload on layout change; text-only buttons because its click check reads the target's own tag).
- **Rejected:** turn.js and flip libraries with licence or maintenance problems were not evaluated further because the owner named StPageFlip. CSS-columns pagination (one clone of the whole article per page) was rejected: about 45 copies of 60 KB of HTML and the same text duplicated for screen readers.
- **Revisit before going public:** accessibility, find-in-page, text size, and whether an unmaintained library is acceptable on a page we want indexed.

## 2026-11-09 — One homepage signup, phone bar instead of a second form

The homepage had two full signup forms. We keep the hero form as the only one and drop the bottom band. On phones (most readers arrive from X), a slim bar in `grow.js` (`data-bar`, homepage only) appears once the hero form has scrolled away and jumps back to that form rather than adding another form. It hides while a form is on screen, never shows to someone marked subscribed in this browser, and stays closed for 14 days after "×". Desktop keeps no bar: the hero form and the nav "Subscribe" link are enough, and the scroll pop-up still never fires where an inline form exists.

## 2026-11-09 — A site integrity check before every bot push

On 9 Nov a publish commit cut `dispatch.html` off mid-tag (118 story cards lost) and a Starlink refresh pointed `starlink.html` at bundles it never committed; both were live within minutes. `scripts/check-site-integrity.py` now refuses a change that leaves a page cut off, points a page at a missing script, stylesheet or `/assets/` file, breaks a JSON data file, empties the Dispatch list (fewer than 10 cards, or under 80% of the base) or leaves the homepage lead slot without a story. It runs in `scripts/ci-push-retry.sh` (every bot), in `.github/workflows/site-integrity.yml` (pull requests and pushes to main) and in the Claude pre-commit hook. Problems that are already on the base never fail it, so an old problem cannot freeze the bots; it only stops new ones.

## 2026-11-23 — How the redesign switch is wired
- **Builder-owned layouts stay builder-owned.** Pages a studio builder re-renders (the hubs, FSD, Cybercab, calendar, Starlink, production) get the new layout from a transform in `scripts/ds-pages.mjs` that the builder applies to its own fresh output before writing. The transforms are the ones that built the approved previews. Applying them to fresh view output (never to an already-switched page) keeps every builder idempotent and leaves one writer per page.
- **Marker-filled pages were restructured once.** The homepage, Dispatch list and Starship page are hand-made shells whose builders only fill marked blocks, so their new layout was committed once and every marker moved intact. `build-home.js` gained `hv:mast` and `hv:latest`; `build-articles.py` keeps Dispatch's "Latest story" date and its first image.
- **No static "enhanced" flags.** Calendar and production set their JavaScript flags with a tiny inline script while the page parses, which avoids layout shift, and drop them at load if the page script never started, so a no-JavaScript or failed-script visit keeps the readable static view.
- **CSS weight.** `ds.css` adds about 3 KB (gzip) to every page until the cleanup step moves the single-page rules out of `styles.css`; the switch already cut 311 dead old-hero rules.

## 2026-12-11 — Homepage as a photo front page with a Mission control panel

The owner found the news-first homepage "boring": a column of headlines. We chose three of six mocked-up ideas: a photo front page (lead plus two side stories), a Mission control panel of the five trackers with small sourced charts, and dropping "What changed".
- **Why photos and not a hero:** the 23 Nov news-first rule still holds (lead headline on the first phone screen, five headlines within 1.5 screens); a photo front page adds visual weight without a slogan hero. Credits sit on the photos.
- **Why the trackers are drawn, not just numbers:** each card shows what the number is (a step chart for registrations, flight outcomes, an orbit split, EU tiles, a sample share) next to the label that limits it. The renderers live in `home-tracker-data.js` so the builder and the browser print the same card, and a card that fails validation keeps the last good one.
- **Why "What changed" went:** it duplicated the tracker pages, and cost a bundle and a 134 KB JSON fetch on every visit.
- **Later, not now:** a launch timeline, grouping Latest by beat and a newsletter band (ideas 3 to 5).

