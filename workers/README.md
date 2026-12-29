# Public Worker deployments

The checked-in Workers are independent of GitHub Pages; a PR merge does **not** release them. Run `node --test tests/worker-guards.test.mjs` first. All tests use isolated mock KV and rate limit bindings.

Deploy using **Wrangler 4.36 or later** signed in to the existing Supercharged Daily Cloudflare account. Preserve the existing KV namespace bindings. The four rate limit namespace IDs in the config must remain distinct from one another and from other Worker limiters in that Cloudflare account.

1. For site events, configure a strong random `STATS_TOKEN` through Cloudflare's secret store, never through an argument, commit, URL or the site frontend: `npx wrangler secret put STATS_TOKEN --config workers/sd-events/wrangler.toml`.
2. Deploy events with `npx wrangler deploy --config workers/sd-events/wrangler.toml`.
3. Deploy the arcade world board with `npx wrangler deploy --config workers/wrangler.toml`.

Use an Authorization: Bearer header for the read-only owner `/stats?days=30` endpoint. The web site does not use this stats endpoint. Public gameplay and existing world board reads do not need the token. Local source origins are not accepted in production; an isolated dev environment can set `ALLOW_LOCAL_ORIGIN=1`.

Analytics still counts supported events from new or unrecognized paths, grouped into `/other`; update `site-paths.js` from the saved sitemap during a Worker release when individual reporting is wanted for new pages. The statistics report flags a partial scan of all-time page keys instead of pretending it is complete. Event KV stores only aggregate counters; the native Cloudflare rate-limit service sees a transient edge address key, not an address written to KV. The Worker cannot report analytics counts with transaction-level precision.

The legacy world board accepts manual, client-reported scores. Anonymous public reads remain available. Transport, submission limits and recent duplicate recognition do not verify a run, and the Cloudflare location-scoped rate counters and eventual-consistency KV do not guarantee global limits or exact deduplication. Edition 02 arcade scores stay on the device.
