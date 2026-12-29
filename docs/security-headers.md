# Security headers: preview first, then the live Cloudflare proxy

The production website is still **GitHub Pages behind Cloudflare** (the Astro move is paused). A live response on 29 December 2026 showed GitHub's request ID, Cloudflare cache metadata, `X-Content-Type-Options: nosniff` and `Strict-Transport-Security: max-age=2592000`. It did not send CSP, X-Frame-Options, Referrer-Policy or Permissions-Policy. A root `_headers` file alone does not configure GitHub Pages.

## What the repository config does

`astro/scripts/prepare-legacy.mjs` generates `_headers` for Cloudflare Workers Static Assets. The separate Worker preview (`wrangler.preview.jsonc`) keeps its existing `X-Robots-Tag: noindex, nofollow`; the pending-production Worker has no live domain. This change does not deploy the preview, switch DNS, change the existing production HSTS duration or alter any cache rule.

The preview's header policy is:

- **X-Content-Type-Options:** `nosniff` (existing).
- **X-Frame-Options:** `SAMEORIGIN`. This protects against cross-site page framing while allowing existing same-origin 3D viewers (Optimus, Model 3 and Cybertruck). It does not prevent the site from embedding YouTube, X, TradingView or ObviousLater. No external inbound page embeds are documented in the site. If an intentional external inbound embed is later identified, use a separately scoped `frame-ancestors` allowlist instead; do not remove protection from the whole site.
- **Referrer-Policy:** `strict-origin-when-cross-origin` (existing).
- **Permissions-Policy:** `camera=(), microphone=(), payment=(), usb=()` (existing). Geolocation, device orientation, accelerometer/gyroscope, fullscreen, picture-in-picture, share and clipboard features are deliberately not disabled. Launch viewing, Starlink identification, Tesla club maps and share buttons rely on them.
- **Strict-Transport-Security:** existing preview value of `max-age=31536000` (no `includeSubDomains` or preload change).
- **Content-Security-Policy-Report-Only:** candidate policy below. It does **not** block resources, and there is no enforcing CSP added. Inline scripts/styles are currently required; media, images and secure API hosts are kept broad while inventorying actual dependencies. Same-origin workers and blob workers are allowed. There is deliberately no report collector: use browser DevTools for local inspection rather than send reader URLs, sign-in context or other potentially sensitive data to an unreviewed endpoint. This is a compatibility-first baseline, not a finished production XSS defense.

### Exact candidate CSP value (one line)

```
default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://static.cloudflareinsights.com https://platform.twitter.com https://cdn.syndication.twimg.com https://syndication.twitter.com https://s3.tradingview.com https://accounts.google.com https://www.gstatic.com; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://fonts.googleapis.com; font-src 'self' data: https://cdn.jsdelivr.net https://fonts.gstatic.com; img-src 'self' data: blob: https:; media-src 'self' blob: https:; connect-src 'self' https: wss:; frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://platform.twitter.com https://syndication.twitter.com https://*.tradingview.com https://obviouslater.com https://accounts.google.com; worker-src 'self' blob:; form-action 'self' https:
```

The generated source of truth is `CSP_REPORT_ONLY` in `astro/scripts/prepare-legacy.mjs`. Cloudflare applies `_headers` to static-asset responses; custom Worker-generated responses require their own headers. The current Worker forwards the static asset response unchanged, except for adding `X-Robots-Tag` in preview.

## Live site: separate Cloudflare dashboard change

When the owner authorizes access to the existing proxied zone, open **Rules → Overview → Create rule → Response Header Transform Rule** (not redirects or cache rules). Make one scoped rule named `Supercharged Daily document security headers (report-only CSP)`. Match only the public website HTML routes, not worker API subdomains:

```
(http.host in {"superchargeddaily.com" "www.superchargeddaily.com"} and (http.request.uri.path eq "/" or ends_with(http.request.uri.path, ".html")))
```

Use **Set static** rather than Add to avoid duplicate headers. Configure these exact values:

| Header | Value |
| --- | --- |
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `SAMEORIGIN` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), payment=(), usb=()` |
| `Content-Security-Policy-Report-Only` | the one-line candidate policy above |

Do not replace an existing enforcing CSP, increase HSTS or add `includeSubDomains`/preload in this change. Check for an existing Cloudflare Page Shield/Client-side security report-only rule first rather than create duplicate policies. Leave API host CORS and authentication headers unchanged. Use the Cloudflare Rules simulator, then verify the public header values on `/`, `/members.html`, `/see-the-launch.html`, an actual article and the related viewer pages; compare against an API subdomain response to confirm it was not affected. For rollback, disable this single rule; there is no DNS/cutover change.

## Compatibility and later enforcement

- Run the Astro scaffold tests and the scoped browser check in CI. The browser check uses mock responses for YouTube, X, TradingView, ObviousLater, map/data services, Supabase and Google. It does not sign in to a real account or send an actual location or credentials to a provider. It tests HTTP headers, same-origin frame loading, cross-site inbound framing refusal, actual location/map UI and the real site's OAuth initiation with a mocked provider. It cannot prove a signed-in external service session or actual video streaming.
- Inspect the manual Worker preview's HTTP response and run the live-browser user journeys: click-to-load a video, a public X post, TradingView quote, an ObviousLater embed, the same-origin 3D viewers, Starlink/updates maps, explicit location and compass permission, share links and member sign-in/return. Preview OAuth may be limited by its redirect allowlist; do not change production OAuth configuration merely to test preview.
- No CSP enforcement or reporting collection until a representative compatibility pass, reviewed report destination/privacy handling if needed, allowlist refinements, and separately approved enforcement. Removing inline scripts/styles through hashes or nonces is follow-on work, not part of this change. A report-only header does not block XSS.

References: [Cloudflare Workers static asset headers](https://developers.cloudflare.com/workers/static-assets/headers/), [Cloudflare response-header transform rules](https://developers.cloudflare.com/rules/transform/response-header-modification/), [dashboard rule setup](https://developers.cloudflare.com/rules/transform/response-header-modification/create-dashboard/), [CSP policy guidance](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP).
