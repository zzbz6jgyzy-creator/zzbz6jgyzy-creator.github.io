# FACTS: spacex-apollo-51b-gpu-lease-grok-compute (checked Sun 6 Dec 2026, ~17:00-18:00 Dublin / 12-1pm ET)
Free reads only. No Electrek. No paid X reads (publish.x.com oEmbed only).

## Primary
- SpaceX Form 8-K (period 1 Dec 2026), accepted 4 Dec 2026 4:13pm ET (EDGAR atom feed updated 2026-12-04T16:13:00-05:00), signed CFO Bret Johnsen, Item 2.03: https://www.sec.gov/Archives/edgar/data/1181412/000162828026077444/spcx-20261201.htm
  - "As previously announced on October 26, 2026" binding commitment letter; "On December 1, 2026, the Company entered into the definitive Master Equipment Lease Agreement" with "an entity managed by an affiliate of Apollo Global Management, Inc."
  - Lessor acquires "graphics processing unit pods and related equipment" for data centers selected by SpaceX, "aggregate purchase price of up to approximately $51.3 billion".
  - Tranches; each schedule term "approximately five years"; rent quarterly = one-nineteenth of financed cost + interest at "weighted-average rate of approximately 8.28%".
  - Financed-cost rent total "approximately $43.6 billion"; initial rent 15% of each tranche ("approximately $7.7 billion in total, out of $51.3 billion").
  - Buyout "for nominal consideration" at end; early termination with make-whole; customary defaults.
- SpaceX Form 8-K, 26 Oct 2026 (Item 8.01), https://www.sec.gov/Archives/edgar/data/1181412/000110465926118614/0001104659-26-118614-index.htm : commitment letter 24 Oct; term ~5 to 5.25 years; rent quarterly in advance, 1/20 of financed cost + fixed rate set at pricing; aggregate principal ~$40B; close expected before year end; schedules commence H1 2027 on GPU delivery.
- Musk on X 2129238004443009475, 5 Dec 15:34 UTC (10:34am ET / 7:34am PT), oEmbed checked; full text (MLQ.ai/everymegawatt quote, oEmbed truncates): "SpaceX is seeing GPU rental prices increase significantly for large blocks of GPUs with high-quality networking. Prices are decreasing for small blocks of GPUs below ~5000 and where network speed is not very important. We ourselves desperately want to rent AI/SI compute for Grok inference, so that we can focus all unrented Colossus 2 on training! Please reach out to us if you have any available right now."
- Musk 2129282755578020014, 5 Dec 18:32 UTC (1:32pm ET): "To be clear, it only matters if you have GB300s that are actually online right now, not at some point in the future, and you have good software and physical security" (oEmbed).
- Musk 2129507934644396418, 6 Dec 09:27 UTC (4:27am ET / 1:27am PT): "Colossus 2 will be ~double that number within ~30 days", quoting @teslaownersSV (Epoch 1,246 MW post).
- SemiAnalysis 2128883383258239007, 4 Dec 16:05 UTC: "GPU rental contract prices for B300s and GB300s eased 10% MoM in November. For many contracts, it's the first time we're seeing prices ease off MoM."
- Epoch AI data centers, https://epoch.ai/data/data-centers (read 6 Dec): Colossus 2 largest by IT power 1,246 MW; New Carlisle 1,037; Stargate Abilene 824; Meta Prometheus 676; Fairwater Atlanta 636. Colossus 2 compute 1,475k H100e (Abilene 1,019k).
- Own site: colossus-2-epoch piece (2 Nov) had ~1.11M H100e; spacex-compute-prices-google-more (28 Nov); anthropic-spacex-compute-3-1b.

## My math (labelled in copy)
- 51.3/40 = +28%. 15% x 51.3 = 7.7; 51.3 - 7.7 = 43.6 (matches filing). 19 quarters = 4.75 years. 1,475k/1,110k = +33%. 2 x 1,246 MW = ~2.5 GW.

## Caveats
- Lease signed, equipment not yet delivered; no delivery dates in the Dec 8-K. "Up to" = cap, not drawn. Musk's doubling = forecast. No price/size/duration in the rental ask. Hero is an illustrative Nvidia rack, not SpaceX hardware.

## Fact-check 6 Dec evening (packaging pass, Sun 6 Dec 2026 ~17:00-18:30 Dublin = ET+5)
Re-read both 8-Ks word for word, Epoch's Colossus 2 page and Musk's three posts via the X API (read-only get_posts_by_ids).
Corrected / dropped vs the XPR draft:
- "Apollo-managed fund" -> filing says "an entity managed by an affiliate of Apollo Global Management, Inc." (Oct 8-K: "an entity managed by Apollo Global Management, Inc.").
- "Its own lease of five years" -> separate lease SCHEDULE per tranche, term "approximately five years from the applicable commencement date".
- "Remaining financed cost ... $43.6B" -> filing: "the portion of rent attributable to the financed cost over their respective terms" ~ $43.6B.
- Buyout is "for nominal consideration, once all amounts due have been paid"; "in practice owns the GPUs" is our inference, now labelled.
- DROPPED "+28% / the $40B now looks like the financed part of a larger purchase": it compared $51.3B (equipment PURCHASE PRICE, never given in Oct) with $40B (aggregate PRINCIPAL payments). Like-for-like: $43.6B financed-cost rent vs $40B principal = +9% (my math). Table row relabelled.
- "Fixed-looking 8.28%" -> weighted-average rate over the life of the leases; Oct filing said fixed rate set at pricing. Dropped "fixed-looking".
- "Committed to about $51 billion" -> "up to approximately $51.3 billion" (a cap; filing does not say what is drawn).
- Table label "Principal per quarter" -> "Quarterly rent: 1/20 (Oct) / 1/19 (Dec) of financed cost, plus interest".
- "Next quarterly report should show the first tranche" -> dropped (speculation); filing gives no dates.
- "Told us" -> "said"/"posted" (28 Nov post was a reply, covered by us).
- "SpaceX rents part of Colossus 2 to Anthropic" -> Epoch (6 Dec) lists Anthropic, Cursor, SpaceXAI and Reflection as users; our Anthropic piece is about the S-1 compute deal, not tied to a cluster. Attributed to Epoch.
- Musk 2129507934644396418 (6 Dec 09:27 UTC = 4:27am ET) is a QUOTE post of a post (07:46 UTC) giving Epoch's 1,246 MW; "that number" is ambiguous (MW or H100e), so the 2.5 GW doubling is hedged ("if it's power", my math).
- Added Epoch's own Q1 2027 projection: 1,776 MW, 2,122k H100e, $67.3B cost (current: 1,246 MW, 1,475k H100e, $47.2B); +43% power (my math). Epoch's latest satellite image is dated 10 Nov 2026. Stamped "as of 6 Dec".
- Musk 2129238004443009475 / 2129282755578020014 are replies to SemiAnalysis 2128883383258239007 (4 Dec 16:05 UTC); SemiAnalysis wording "eased 10% MoM in November ... For many contracts, it's the first time we're seeing prices ease off MoM." Confirmed (also tags @farzyness).
- Hero: live asset /assets/dispatch/nvl72-rack-computex-2024.jpg (200 on prod, 480w/960w avif/webp/jpg present). Commons API 6 Dec: CC BY 3.0, 极客湾Geekerwan, attribution required. It is an ASUS ESC AI POD built around GB200 NVL72, caption now says so. No people, no plates.
My math (labelled in copy): 43.6/40 = +9%; 51.3 - 7.7 = 43.6; 19 quarters = 4.75 years; 1,475/1,110 = +33%; 2 x 1,246 = ~2.5 GW; 1,776/1,246 = +43%.
