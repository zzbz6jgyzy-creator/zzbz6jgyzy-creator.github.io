# FACTS: openai-models-stay-in-grok-build (autopub 4 Dec 2026 17:00 Dublin run)
Checked Fri 4 Dec 2026. Free public reads only. No Electrek.

## Primary
- @build 2128274521883054094, snowflake 2026-12-02 23:46:02 UTC = 6:46pm ET (3:46pm PT); oEmbed verified. Text: "OpenAI models will now be available in Grok Build, including the entire GPT 6 family of models (Astra, Sol 6.2). We are committed to supporting a variety of third-party models so you can choose what to use." EMBEDDED (image not re-hosted).
- OpenAI "Our decision on Cursor following its acquisition by SpaceX" (28 Aug 2026; updates 12 Nov and 2 Dec): https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/
  - 2 Dec: "We've reached a new agreement with SpaceX that keeps OpenAI models available in Grok Build (formerly Cursor) and will expand access to Astra models to more developers and businesses." "The agreement puts stronger protections around how our models and their outputs can be used..."
  - 12 Nov: "temporarily extended Cursor's access to our models beyond November 12."
  - 28 Aug: proposed shutoff 12 Nov; "we cannot be confident that SpaceX will use our technology within our terms of service, based on our experience with Elon Musk's companies violating contracts"; Twitter broke contract; Musk admitted under oath xAI violated ToS; would not provide future models (Astra) to Cursor.
- Grok Build docs, models and pricing (fetched 4 Dec; cursor.com/docs/models redirects here): https://docs.grok.com/build/agents-window/models-and-pricing
  - Free/Plus: third-party models not available. Premium/Super/Ultra: API list price from prepaid credit. Teams/Enterprise: list price + Grok Build Token Rate on eligible models.
  - Third-party models not part of included pool.
  - Per 1M tokens: GPT-6.2 Astra $8 in / $10 cache write / $0.4 cache read / $40 out; GPT-6.2 Sol $2 / $2.5 / $0.1 / $10; Claude Fable 5.2 $8/$40; Claude Opus 5.5 $4/$20; Grok 4.7 $2 in / $0.5 cache read / $6 out ("rates apply when you buy additional usage beyond the weekly pool").
  - GPT-6.2 Astra notes: requires Max Mode on legacy request-based plans; Fast mode 2x; Fast long context (>272k) 2x Fast input/cache, 1.5x Fast output; regional/US-only endpoints +10%.
- OpenAI API pricing (developers.openai.com/api/docs/pricing, fetched 4 Dec): gpt-6.2-astra $8.00 / $40.00, gpt-6.2-sol $2.00 / $10.00 — matches.
- grok.com/news/cursor-is-now-grok-build (30 Nov): rename; "third-party models all work as they did before"; acquisition completed in August.
- Cursor blog (cursor.com/blog/joining-spacex): acquisition completed 14 Aug (from 1 Dec FACTS).

## Reported (attributed)
- Reuters via Investing.com, 2 Dec 8:16pm: reverses wind-down; GPT-6 family incl. Astra and Sol 6.2; no financial terms; jury rejected Musk's $150B suit as too late. https://www.investing.com/news/stock-market-news/openai-reverses-plan-to-cut-spacexowned-grok-build-access-to-its-models-5063024
- whichaicoder.com (2 Dec): OpenAI posted 3 min after Grok Build; used only as a pointer to the docs, not cited.

## My math
- Sample task 200k in / 20k out, standard, no cache: Astra 1.60+0.80=$2.40; Fable 5.2 $2.40; Opus 5.5 0.80+0.40=$1.20; Sol 0.40+0.20=$0.60; Grok 4.7 0.40+0.12=$0.52.
- Astra output / Grok 4.7 output = 40/6 = 6.7x ("almost seven times").

## Caveats
- "Stronger protections" undisclosed; financial terms undisclosed; Astra access expansion has no date/details.
- Prices as of 4 Dec; Grok 4.7 rate only applies beyond the weekly pool.
- Article mentions only the GPT-6.2 Astra surcharges confirmed on the docs page (Fast 2x, regional/US-only +10%); the standard long-context surcharge was confirmed only for GPT-6 Astra, so not stated.

## Media
- No hero; embed-led. Card reuses live /assets/dispatch/balticservers-data-center.jpg (BalticServers.com, CC BY-SA 3.0).

## Fact-check 4 Dec evening (packaging pass)
Checked Fri 4 Dec 2026, Europe/Dublin. @build post confirmed via publish.x.com oEmbed (author Grok Build; 2 Dec 2026, 6:46pm ET / 3:46pm PT): "OpenAI models will now be available in Grok Build, including the entire GPT 6 family of models (Astra, Sol 6.2)." Sample-task arithmetic re-checked (200k in / 20k out, our math): Astra $2.40, Claude Fable 5.2 $2.40, Claude Opus 5.5 $1.20, Sol $0.60, Grok 4.7 $0.52; Astra output is 6.7× Grok 4.7 ("almost seven times"). Agreement terms and "protections" left undisclosed; no plan dollar prices; no long-context surcharge claimed for GPT-6.2 Astra. Related comment updated so /dispatch/cursor-is-now-grok-build.html is included both ways (that 1 Dec page ships in the same PR). Card reuses already-live balticservers-data-center.jpg; alt must say a generic server room, not SpaceX or OpenAI equipment. No new hero. No copy changes required.
