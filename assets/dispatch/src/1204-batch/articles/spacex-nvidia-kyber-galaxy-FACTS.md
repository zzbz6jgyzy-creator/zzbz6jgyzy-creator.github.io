# FACTS — spacex-nvidia-kyber-galaxy (checked Tue 1 Dec 2026, ~17:00–18:00 Dublin / 12–1pm ET)

Free reads only (web fetch/search, publish.x.com oEmbed, Wikimedia Commons API). No Electrek. No paid X credits.

## Primary
- Nvidia newsroom release, 1 Dec 2026 (GTC Washington, D.C.): "NVIDIA Launches Vera Rubin NVL72 Space Computing Platform in Partnership With SpaceX". https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex (also GlobeNewswire / investor.nvidia.com)
  - Kyber Galaxy: Vera Rubin NVL72, 72 Rubin GPUs + 36 Vera CPUs, NVLink, "one accelerated system".
  - Space-qualified: radiation tolerance, single-event upset recovery, low outgas materials, compact cableless design; "same compute density of its terrestrial counterpart in one-third the size".
  - Solar-powered, radiatively cooled: integrated with SpaceX satellites "100% solar powered", LEO; liquid-cooling loops and deployable radiators.
  - One CUDA platform; GeoNeMo, cuGeo, cuRF, TensorRT-LLM, cuDNN.
  - Reference architecture for partners across the space ecosystem.
  - Ian Buck quote; Musk quote: "The most economically compelling place to put compute will be space. Unlocking full rocket reuse with Starship will make it possible to deliver SpaceX's Starmind satellites with super-compute to orbit at a scale that was once unimaginable."
  - Release itself gives no launch date.
- @SpaceX 2084723854534951218, 4 Aug 2026 (oEmbed-checked 1 Dec): partnering with Nvidia on the Starmind AI1 satellite compute payload; each Starmind satellite to include Rubin GPUs and Vera CPUs. EMBEDDED.
- SpaceX/Grok post "Cursor is now Grok Build", 30 Nov 2026 (grok.com/news/cursor-is-now-grok-build, datePublished 2026-11-30): "Looking ahead to 2027, we plan to bring online an additional 10 GW of compute capacity and launch our first Starmind satellite." (plan)
- FCC 25 Nov 2026 Starmind authorization (up to 1,000,000) — on live site /dispatch/fcc-starmind-1-million.html.

## Reported (attributed)
- CNBC (Kif Leswing), 1 Dec 5:00am ET: launch into orbit next year with SpaceX (Nvidia said); "redesigned for space", ~1/3 size of Kyber rack; CNBC printed 32 Vera CPUs (conflicts with release's 36 — article uses 36 and notes it). SpaceX builds compute "exclusively on Nvidia" (Musk, per CNBC); Nvidia a major SpaceX shareholder; Huang reinstated last week, to testify Tue and Thu; FT: lenders sought protections against GPU collateral going to space; startup Nvidia backed launched an H100 last year.
- Reuters (Cai, Cherney) via Investing.com, 1 Dec: Buck Monday briefing; ~3x smaller in size and weight than ground racks; ~0.5 metric tons, "typical commercial satellite payload"; Nvidia says launch in 2027; experts: years away (radiation, debris, heat, latency, economics); Huang closed-door interview with House Foreign Affairs + Select Committee on the CCP; not expected at public GTC events; Buck dismissed supply-chain hurdles, redesign didn't require reworking mechanical/thermal processes.
- The Verge (Emma Roth), 1 Dec 14:55 UTC: Google Project Suncatcher already deployed one AI server satellite; AAS concern over Starmind reflectivity.

## My analysis (labelled in article)
- 72 GPUs vs single H100 flown last year = 72x GPU count.
- Mass/power argument: 0.5 t is computer only; solar + radiators not disclosed; they decide per-satellite mass and units per Starship. No numbers invented.

## Not used
- NVL72 ground rack weight (not sourced); Starship payload tonnage; any launch vehicle/date; $500B Nvidia US infrastructure line; Huang testimony details beyond attribution.

## Media
- Hero: Commons "Eindrücke von der COMPUTEX 2024 ( 极客湾Geekerwan) 20.png", 极客湾Geekerwan, CC BY 3.0 (https://creativecommons.org/licenses/by/3.0), YouTube-sourced Commons file; ASUS ESC AI POD / GB200 NVL72 rack at Computex 2024. Cropped x600–2780, y150–1376 (watermark + bystanders removed), brightness +35%, 1600x900. Earlier-generation rack; caption says so.

## Fact-check 1 Dec evening (packaging pass)
- Commons hero verified: File:Eindrücke von der COMPUTEX 2024 ( 极客湾Geekerwan) 20.png, 极客湾Geekerwan, CC BY 3.0, 2024, 3840×2160. The packaged 1600×900 still showed the hall crowd on the left, so it was recropped tighter (x1200–3380, y150–1376), brightened, and a leftover out-of-focus head at the bottom right was cropped/blurred out. No watermark remains. Caption already says this is the earlier ground rack, for scale.
- Nvidia newsroom, 1 Dec 2026, confirms Kyber Galaxy as space-qualified Vera Rubin NVL72: 72 Rubin GPUs + 36 Vera CPUs, NVLink, same compute density “in one-third the size,” radiation tolerance, SEU recovery, low-outgas materials, cableless design, solar-powered SpaceX satellites in LEO, liquid loops and deployable radiators, one CUDA platform, reference architecture, and the Musk quote used in the article. The release itself gives no launch date.
- 2027 first flight stays framed as a plan, attributed to Nvidia via CNBC and Reuters. SpaceX’s 30 Nov Grok Build post (“we plan to… launch our first Starmind satellite”) also confirmed on grok.com. 72× is our math (72 GPUs vs one H100 flown last year, per CNBC). No copy changes to the claims.
- @SpaceX 2084723854534951218 confirmed via publish.x.com oEmbed (SpaceX, 4 Aug 2026).

## Late-publish update, 4 Dec 2026 (combined package)
No new facts checked this run; publish as packaged on 1 Dec. 2027 remains a plan, not a booked mission.
