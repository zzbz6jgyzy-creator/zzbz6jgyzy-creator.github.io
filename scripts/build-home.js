#!/usr/bin/env node
// Pre-renders the homepage's Dispatch lead, supporting stories, tracker numbers and headlines
// into index.html between <!--hv:NAME--> ... <!--/hv:NAME--> markers, so the content is in the
// raw HTML for crawlers and no-JS visitors. home-v2.js still replaces it live in the browser.
// Run: node scripts/build-home.js   (refresh workflows + home-build.yml re-run it)
// Locks: homepage band always includes data-band-topic="website"; home event pick
// matches live.js (timed Falcon stays, NET Starship drops); tesla/spacex rewrite
// never inserts markers before <main> and aborts if it would drop a <picture>.
const fs = require("fs"), path = require("path"), vm = require("vm");
const pairer = require("../home-pair.js");
const homeTrackers = require("../home-tracker-data.js");
const { pickNextEvent, ll2Events } = require("./live-home-pick");
const R = path.join(__dirname, ".."), rd = (f) => fs.readFileSync(path.join(R, f), "utf8");
const esc = (t) => String(t == null ? "" : t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const strip = (h) => h.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const day = (d, o) => new Intl.DateTimeFormat("en-GB", Object.assign({ day: "numeric", month: "short", timeZone: "UTC" }, o)).format(d);
const win = {}; vm.createContext({ window: win });
for (const f of ["starship-data.js", "fsd-europe-data.js", "cybercab-data.js", "starlink-live.js"]) { try { vm.runInContext(rd(f), vm.createContext({ window: win })); } catch (e) { console.warn("skip", f, e.message); } }

// Dispatch cards
const cards = [], seen = new Set();
for (const m of rd("dispatch.html").matchAll(/<a class="story-card[^"]*" href="(\/dispatch\/[^"]+)">([\s\S]*?)<\/a>/g)) {
  const b = m[2], g = (re) => ((b.match(re) || [])[1] || "");
  const c = { href: m[1], img: g(/poster="([^"]+)"/) || g(/<img[^>]*src="([^"]+)"/), tag: strip(g(/<span class="tag[^"]*">([\s\S]*?)<\/span>/)) || "Dispatch", h: strip(g(/<h[23]>([\s\S]*?)<\/h[23]>/)), p: strip(g(/<div class="story-copy">[\s\S]*?<p>([\s\S]*?)<\/p>/)) };
  if (c.h && !seen.has(c.href)) { seen.add(c.href); cards.push(c); }
}
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;|&rsquo;/g, "’");
cards.forEach((c) => { c.h = decode(c.h); c.p = decode(c.p); c.tag = decode(c.tag); });
// Photo credit for the homepage's big photos, taken from the article's own caption ("... (file photo). Photo: Name,
// via Wikimedia Commons, CC BY 2.0, cropped by Supercharged Daily."). A file photo is labelled as one, so a big lead
// picture is never read as the event itself.
const creditFor = (url) => {
  try {
    const m = rd(String(url).replace(/^\//, "")).match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/);
    if (!m) return "";
    const cap = decode(strip(m[1])), c = cap.match(/^[\s\S]*\b(?:Photo|Image): (.+?)(?:, (?:cropped|edited|partly)[^.]*)?\.?$/);
    if (!c) return "";
    // Stop after the licence: some captions describe the scene after the credit.
    const lic = c[1].match(/^[\s\S]*?\b(?:CC[ -]?BY(?:-SA|-ND)?(?: \d\.\d)?|CC0(?: \d\.\d)?|public domain)/i);
    const who = (lic ? lic[0] : c[1]).replace(/, via /, " / ").replace(/,? (?:resized|cropped|edited)[^,.]*$/i, "");
    const label = /file photo/i.test(cap) ? "File photo · " : /illustrat|not (?:spacex|tesla|the|a) /i.test(cap) ? "Illustration · " : "";
    return label + who;
  } catch (e) { return ""; }
};
// "10 Dec · By Alex R · 8 min read" under the lead headline.
const leadMeta = (a) => [a && a.date ? day(new Date(a.date)) : "", a && a.author ? "By " + a.author : "", a && a.minutes ? a.minutes + " min read" : ""].filter(Boolean).join(" · ");
// Only advertise variants actually present in the checkout, including for a refreshed lead.
const pictureSets = (src) => {
  const sets = {};
  if (/^\/assets\/.+\.(jpe?g|png)$/i.test(src)) {
    const base = src.replace(/\.(jpe?g|png)$/i, ""), dir = path.join(R, path.dirname(src)), stem = path.basename(base);
    for (const fmt of ["avif", "webp"]) {
      const ws = (fs.existsSync(dir) ? fs.readdirSync(dir) : []).map((f) => (f.match(new RegExp("^" + stem.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "-(\\d+)w\\." + fmt + "$")) || [])[1]).filter(Boolean).map(Number).filter((w) => w <= 1600).sort((a, b) => a - b);
      if (ws.length) sets[fmt] = ws.map((w) => `${base}-${w}w.${fmt} ${w}w`).join(", ");
    }
  }
  return sets;
};
// A small feed for home-v2.js, written from the same cards as the page, so the browser no longer downloads all of
// dispatch.html and data/articles.json to repaint the lead, the supporting stories and the headline pairing.
{
  let arts = [];
  try { arts = JSON.parse(rd("data/articles.json")).articles || []; } catch (e) { console.warn("home-latest: no articles.json", e.message); }
  const byUrl = new Map(arts.map((a) => [a.url, a]));
  const extra = (a) => Object.assign(Object.fromEntries(["homeTitle", "homeSummary"].filter((k) => a && typeof a[k] === "string" && a[k].trim()).map((k) => [k, a[k].trim()])),
    a ? { meta: leadMeta(a), credit: creditFor(a.url) } : {});
  const feed = {
    cards: cards.slice(0, 8).map((c) => ({ ...c, ...extra(byUrl.get(c.href)), imageAlt: byUrl.get(c.href)?.imageAlt || c.h, imageSets: pictureSets(c.img) })),
    pins: arts.filter((a) => a.pinned).map((a) => ({ href: a.url, pinUntil: a.pinUntil || "", img: a.image || "", tag: a.tag || "Dispatch", h: a.title || "", p: a.summary || "", ...extra(a), imageAlt: a.imageAlt || a.title || "", imageSets: pictureSets(a.image || "") })),
    // What home-pair.js needs to pair an off-site headline with one of our stories
    stories: arts.map((a) => ({ url: a.url, title: a.title || "", tag: a.tag || "", date: a.date || "" })),
  };
  const out = path.join(R, "data", "home-latest.json"), json = JSON.stringify(feed, null, 1) + "\n";
  if (!fs.existsSync(out) || fs.readFileSync(out, "utf8") !== json) { fs.writeFileSync(out, json); console.log("data/home-latest.json updated"); }
}
// Pin: data/articles.json "pinned": true (+ optional "pinUntil" ISO time) holds a story as the lead until it expires
try {
  const now = Date.now(), pin = (JSON.parse(rd("data/articles.json")).articles || []).find((a) => a.pinned && (!a.pinUntil || Date.parse(a.pinUntil) > now));
  if (pin) {
    let i = cards.findIndex((c) => c.href === pin.url);
    const pc = i >= 0 ? cards.splice(i, 1)[0] : { href: pin.url, img: pin.image, tag: pin.tag || "Dispatch", h: pin.title, p: pin.summary };
    cards.unshift(pc);
  }
} catch (e) { console.warn("pin skip", e.message); }
const L = cards[0];
// Optional homepage-only copy never changes the article's title, description or body.
const homeArticle = (() => { try { return (JSON.parse(rd("data/articles.json")).articles || []).find((a) => L && a.url === L.href); } catch (e) { return null; } })();
const homeCopy = (key, fallback) => homeArticle && typeof homeArticle[key] === "string" && homeArticle[key].trim() ? homeArticle[key].trim() : fallback;
// Lead image: <picture> with the AVIF/WebP sets build-images.mjs makes (<name>-<w>w.avif/webp), plus a preload
const pinAlt = (() => { try { const a = (JSON.parse(rd("data/articles.json")).articles || []).find((x) => L && x.url === L.href); return a && a.imageAlt; } catch (e) { return ""; } })();
const leadSrc = (L && L.img) || "/assets/dispatch/cybercab-austin-poster.jpg";
const sets = pictureSets(leadSrc);
// The lead runs full-bleed on phones, full width on tablets and two thirds of the front on desktops.
const SZ = "(min-width: 1100px) 820px, (min-width: 760px) calc(100vw - 56px), 100vw";
const leadAlt = pinAlt || (L ? L.h : "");
const leadImg = `${sets.avif ? `<source type="image/avif" srcset="${esc(sets.avif)}" sizes="${SZ}" />` : ""}${sets.webp ? `<source type="image/webp" srcset="${esc(sets.webp)}" sizes="${SZ}" />` : ""}<img src="${esc(leadSrc)}" alt="${esc(leadAlt)}" width="1280" height="800" loading="eager" fetchpriority="high" decoding="async" data-hv-img />`;

const leadCredit = L ? creditFor(L.href) : "";
const lead = L ? `<a class="hv-lead" href="${esc(L.href)}" data-hv-lead>
            <div class="hv-lead-media"><picture>${leadImg}</picture></div>
            <div class="hv-lead-copy"><p class="hv-kicker"><span class="hv-tag" data-hv-tag>${esc(L.tag)}</span><span class="hv-ktop">Top story</span></p><h3 data-hv-h>${esc(homeCopy("homeTitle", L.h))}</h3><p data-hv-p>${esc(homeCopy("homeSummary", L.p))}</p><p class="hv-read"><span data-hv-meta>${esc(leadMeta(homeArticle))}</span><span class="hv-go">Read the story →</span></p></div>
          </a><p class="hv-credit" data-hv-credit${leadCredit ? "" : " hidden"}>${esc(leadCredit)}</p>` : null;

// Mission control ("From the trackers"): five sourced cards rendered by home-tracker-data.js, the same code home-v2.js
// uses to refresh them. A card whose data does not validate keeps its last good saved copy from index.html.
const savedIndex = rd("index.html");
const savedCard = (id) => (savedIndex.match(new RegExp('<article class="hv-t mc-i[^"]*" data-mc="' + id + '"[\\s\\S]*?</article>')) || [""])[0];
const S = win.STARSHIP;
let ev = null; try { ev = JSON.parse(rd("data/events.json")); } catch (e) {}
const shipEvent = S && S.next && ev && ev.events ? ev.events["starship-flight-" + S.next.flight] : null;
let tx = null; try { tx = JSON.parse(rd("data/robotaxi-tx.json")); } catch (e) {}
let swLive = null; try { swLive = JSON.parse(rd("updates-live.json")); } catch (e) {}
const tryCard = (f) => { try { return f(); } catch (e) { console.warn("tracker card skip", e.message); return ""; } };
const trkHtml = [
  ["starship", () => homeTrackers.starshipCard(S, shipEvent)],
  ["cybercab", () => homeTrackers.cybercabCard(tx)],
  ["starlink", () => homeTrackers.starlinkCard(win.STARLINK_LIVE)],
  ["fsd", () => homeTrackers.fsdCard(win.FSD_EUROPE)],
  ["software", () => homeTrackers.softwareCard(swLive)],
].map(([id, f]) => tryCard(f) || savedCard(id)).join("");
// "Last updated": the newest of the latest Dispatch story and the trackers' own update times.
const lastUpdated = (() => {
  const cands = [];
  try { const a = (JSON.parse(rd("data/articles.json")).articles || []).map((x) => x.date).filter(Boolean).sort().pop(); if (a) cands.push([a, "Dispatch", "/dispatch.html"]); } catch (e) {}
  for (const [f, key, label, href] of [["updates-live.json", "updated", "Software tracker", "/updates.html"], ["data/starlink.json", "updated", "Starlink tracker", "/starlink.html"], ["live-data.json", "updated", "Launch board", "/calendar.html"]]) {
    try { const v = JSON.parse(rd(f))[key]; if (v) cands.push([v, label, href]); } catch (e) {}
  }
  const now = Date.now(), ok = cands.filter(([t]) => Number.isFinite(Date.parse(t)) && Date.parse(t) <= now + 300000).sort((x, y) => Date.parse(y[0]) - Date.parse(x[0]));
  if (!ok.length) return "";
  const [t, label, href] = ok[0], d = new Date(t);
  const text = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hour12: false }).format(d).replace(",", "");
  return `<p class="hv-updated">Last updated <time datetime="${esc(d.toISOString())}">${esc(text)} UTC</time> · <a href="${esc(href)}">${esc(label)}</a></p>`;
})();

// Snapshot refreshes must update saved counts without rewriting other pages.
if (process.argv.includes("--trackers-only")) {
  const file = path.join(R, "index.html"), before = rd("index.html");
  const marker = /<!--hv:trk-->[\s\S]*?<!--\/hv:trk-->/;
  if (!marker.test(before)) throw new Error("homepage tracker markers missing");
  if (!trkHtml) { console.log("homepage trackers: nothing valid to write; kept as is"); process.exit(0); }
  let after = before.replace(marker, () => `<!--hv:trk-->${trkHtml}<!--/hv:trk-->`);
  // Refresh only the saved date line, keeping the surrounding masthead and editorial regions intact.
  if (lastUpdated) {
    const mast = /<!--hv:mast-->[\s\S]*?<!--\/hv:mast-->/;
    const stamp = /<p class="hv-updated">[\s\S]*?<\/p>/;
    if (!mast.test(after) || !stamp.test(after.match(mast)[0])) throw new Error("homepage last-updated marker missing");
    after = after.replace(mast, (html) => html.replace(stamp, () => lastUpdated));
  }
  if (after !== before) fs.writeFileSync(file, after);
  console.log(after === before ? "homepage trackers unchanged" : "homepage trackers updated");
  process.exit(0);
}

// Headlines
let feed = "";
try {
  const d = JSON.parse(rd("news-data.json")), s2 = new Set();
  let arts = [];
  try { arts = (JSON.parse(rd("data/articles.json")).articles || []); } catch (e2) {}
  const used = new Set();
  const keep = require("../news-keep.js");
  const held = (() => { try { return JSON.parse(rd("data/news-hold.json")); } catch (e3) { return {}; } })();
  feed = keep.forHomepage((d.items || []).filter((it) => { const k = (it.title || "").toLowerCase(); if (!k || s2.has(k)) return false; s2.add(k); return /^https:\/\//.test(it.url || ""); }), held).slice(0, 8)
    .map((it) => pairer.itemHtml(it, pairer.pairItem(it, arts, used), esc, `${it.source || ""} · ${it.published ? day(new Date(it.published)) : ""}`.replace(/^ · /, ""))).join("");
} catch (e) {}

// Next-livestream card (same pick + markup as live.js's "Next live stream" card), prebuilt so the
// lead story doesn't jump when live.js mounts it. Times are written in UTC; live.js swaps in the
// visitor's own zone straight away. live.js removes [data-prebuilt] before mounting its own card.
function eventCardFor(page) {
  try {
  const d = JSON.parse(rd("live-data.json")), shared = (ev && ev.events) || {}, now = Date.now(), H = 36e5;
  let L = null; try { L = JSON.parse(rd("data/launches.json")); } catch (_) {}
  const all = (d.events || []).concat(ll2Events(L, (d.events || []).filter((x) => x.status !== "ended"), H, now));
  const e = pickNextEvent(all, { page, shared, now, H });
  if (!e) return "";
    const canEmbed = e.provider === "youtube" || e.provider === "x";
    const url = e.provider === "youtube" && /^[\w-]{6,20}$/.test(e.embedId || "") ? "https://www.youtube.com/watch?v=" + e.embedId : (/^(https:\/\/|\/calendar\.html\?event=ll2-[\w%-]+$)/.test(e.fallbackUrl || e.postUrl || "") ? (e.fallbackUrl || e.postUrl) : "/calendar.html");
    const o = { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" };
    const dm = /^(\d{4})-(\d\d)-(\d\d)/.exec(e.start || ""), dayD = (e.timeTbc || e.net) && dm ? new Date(Date.UTC(+dm[1], dm[2] - 1, +dm[3], 12)) : new Date(e.start);
    const date = new Intl.DateTimeFormat("en-GB", o).format(dayD) + (e.timeTbc || e.net ? "" : " · " + new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" }).format(new Date(e.start)));
    const chip = e.timeTbc ? "Time TBC" : e.net ? "NET" : "UTC";
    if (page === "home") return '<section class="lv lv-inhero lv-quiet lv-home-next" aria-label="Next livestream" data-prebuilt>' + require('../home-next.js').html(e, {dateText: date, chip, url, now}) + '</section>';
    const src = e.thumb || e.image || "";
    const thumb = /\/assets\/live\/falcon9\.(jpe?g|png|webp)$/i.test(src)
      ? `<div class="lw-thumb" role="img" aria-label="${esc(e.title)}"><picture><source type="image/avif" srcset="/assets/live/falcon9-480w.avif 480w, /assets/live/falcon9-960w.avif 960w, /assets/live/falcon9-1200w.avif 1200w" sizes="(max-width:760px) 92vw, 360px" /><source type="image/webp" srcset="/assets/live/falcon9-480w.webp 480w, /assets/live/falcon9-960w.webp 960w, /assets/live/falcon9-1200w.webp 1200w" sizes="(max-width:760px) 92vw, 360px" /><img src="/assets/live/falcon9.jpg" alt="" width="1200" height="800" fetchpriority="high" decoding="async" /></picture></div>`
      : (e.image ? `<div class="lw-thumb" role="img" aria-label="${esc(e.title)}"><img src="${esc(src)}" alt="" width="1200" height="800" fetchpriority="high" decoding="async" /></div>` : "");
    const credit = e.image && e.imageCredit ? `<small class="lw-cr">${esc(e.imageCredit)}</small>` : "";
    const tile = (n, l) => `<span class="lw-tile"><b>${n}</b><i>${l}</i></span>`;
    const tiles = e.net ? "" : `<div class="lw-cd" aria-live="off">${tile("–", "days") + tile("––", "hrs") + tile("––", "mins")}</div>`;
    if (new Date(e.start) - now > 72 * H) { // >72h out: slim card (live.js swaps in the visitor's zone)
      const dd = Math.round((new Date(e.start) - now) / 864e5);
      return `<section class="lv${page === "home" ? " lv-inhero" : ""} lv-quiet lv-slim" aria-label="Next livestream" data-prebuilt><a class="lw lw-slim" href="${esc(url)}" target="_blank" rel="noopener"><span class="lw-dot"></span><span class="lws-txt"><b class="lws-t">${esc(e.title)}</b><span class="lws-m">${esc(date)} <span class="lv-tz">${esc(chip)}</span> <span class="lws-cd">in ${dd}d</span></span></span>${/^https:\/\/(www\.)?(spacex\.com\/launches|x\.com\/|youtube\.com\/watch)/.test(url) ? '<span class="lws-go">Watch ↗</span>' : ""}</a></section>`;
    }
    return `<section class="lv${page === "home" ? " lv-inhero" : ""} lv-quiet" aria-label="Next livestream" data-prebuilt><div class="lw"><div class="lw-head"><span class="lw-dot"></span><span>Next live stream</span><span class="lw-host">${canEmbed ? "Streamed here on Supercharged Daily" : "Direct link to the official stream"}</span></div><div class="lw-body">${thumb}<div class="lw-info"><h3 class="lw-title">${esc(e.title)}</h3><p class="lw-when">${esc(date)} <span class="lv-tz">${esc(chip)}</span></p>${tiles}<div class="lw-acts"><a class="lw-btn lw-btn-soft" href="${esc(url)}" target="_blank" rel="noopener"><span class="lw-play"></span>Watch the live stream ↗</a><a class="lw-cal" href="/calendar.html">All events →</a></div>${credit}</div></div></div></section>`;
  } catch (err) { console.warn("event card skip", err.message); return ""; }
}
const eventCard = eventCardFor("home");
// Only rewrite an existing <!--hv:event--> pair. Never insert a marker in front of
// <main> — that path previously swallowed tesla.html / spacex.html <picture> sets.
function replaceEventCard(html, card, file) {
  const open = html.indexOf("<!--hv:event-->");
  const close = html.indexOf("<!--/hv:event-->");
  if (open < 0 || close < 0 || close < open) {
    console.warn(file + ": event markers missing; skip");
    return html;
  }
  const block = html.slice(open, close + "<!--/hv:event-->".length);
  if (/<main[\s>]/.test(block)) {
    console.warn(file + ": event markers span <main>; skip");
    return html;
  }
  const next = html.slice(0, open) + "<!--hv:event-->" + card + "<!--/hv:event-->" + html.slice(close + "<!--/hv:event-->".length);
  // count <picture> sets outside the card itself (the old card's own thumb may go)
  const np = (x) => (String(x).match(/<picture\b/gi) || []).length;
  const pics0 = np(html) - np(block);
  const pics1 = np(next) - np("<!--hv:event-->" + card + "<!--/hv:event-->");
  if (pics1 < pics0) {
    console.warn(file + ": would drop <picture> (" + pics0 + " → " + pics1 + "); skip");
    return html;
  }
  return next;
}
for (const [f, pg] of [["tesla.html", "tesla"], ["spacex.html", "spacex"]]) {
  const h0 = rd(f), h = replaceEventCard(h0, eventCardFor(pg), f);
  if (h !== h0) { fs.writeFileSync(path.join(R, f), h); console.log(f + " updated"); }
}


// Starlink "as of" label (homepage Point & identify tile). The tile describes the
// identify catalog, so it reads data/starlink.json (CelesTrak orbits), not
// McDowell's stats page, which updates less often.
let slAsOf = "";
try {
  const SL = JSON.parse(rd("data/starlink.json"));
  const n = SL.count, t = Date.parse(SL.tleAsOf || SL.updated);
  if (n && Number.isFinite(t)) slAsOf = `${Number(n).toLocaleString("en-US")} tracked · orbits as of ${day(new Date(t), { year: "numeric" })} · CelesTrak`;
} catch (e) { console.warn("starlink as-of skip", e.message); }

// Grok page story strip: AI / Grok / xAI / SpaceX AI articles from data/articles.json,
// newest first, reusing the exact story-card markup from dispatch.html.
try {
  const arts = (JSON.parse(rd("data/articles.json")).articles || [])
    .filter((a) => a.topic === "xai" || /\b(AI|Grok|xAI)\b/.test(a.tag || ""))
    .sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, 6);
  const dh = rd("dispatch.html"), blocks = {};
  for (const m of dh.matchAll(/<a class="story-card[^"]*" href="(\/dispatch\/[^"]+)">[\s\S]*?<\/a>/g)) if (!blocks[m[1]]) blocks[m[1]] = m[0];
  const strip6 = arts.filter((a) => blocks[a.url]).map((a) => blocks[a.url].replace(/^<a class="story-card[^"]*"/, '<a class="story-card reveal"')).join("\n            ");
  const g0 = rd("grok.html"), re = /<!--gk:stories-->[\s\S]*?<!--\/gk:stories-->/;
  if (strip6 && re.test(g0)) {
    const g1 = g0.replace(re, () => `<!--gk:stories-->\n            ${strip6}\n          <!--/gk:stories-->`);
    if (g1 !== g0) { fs.writeFileSync(path.join(R, "grok.html"), g1); console.log("grok.html updated"); }
  }
} catch (e) { console.warn("grok strip skip", e.message); }

// The lead story's image is the first image on the page (redesign switch, 23 Nov 2026): preload it.
const preload = sets.avif || sets.webp
  ? `<link rel="preload" as="image" type="${sets.avif ? "image/avif" : "image/webp"}" imagesrcset="${esc(sets.avif || sets.webp)}" imagesizes="${SZ}" fetchpriority="high" />`
  : "";

// Small masthead: the site's plain title and the "last updated" line. The tagline lives once, in the footer.
const DS = require("../ds-components.js");
const masthead = DS.masthead({ small: true, title: "Tesla, SpaceX and SpaceXSI news", className: "ds-home-mast",
  // The reader's own date, filled in by home-v2.js; the line keeps its height so nothing moves when it appears.
  kickerHtml: '<p class="hv-dateline"><span data-hv-today></span></p>', extraHtml: lastUpdated });
// Stories after the lead: two photo stories beside it, then six in the "Latest" photo grid. Picture sets list only the
// widths whose AVIF and WebP files exist on disk.
const latestStories = (() => {
  try {
    return (JSON.parse(rd("data/articles.json")).articles || []).map((a) => {
      const p = a.picture, widths = p && p.base && Array.isArray(p.widths) ? p.widths.filter((w) => ["avif", "webp"].every((ext) => fs.existsSync(path.join(R, `${p.base}-${w}w.${ext}`.replace(/^\//, ""))))) : [];
      const row = widths.includes(480) ? { ...a, picture: { ...p, widths } } : { ...a, picture: null };
      // Homepage-only shorter headlines (articles.json homeTitle) keep the 390px first-and-a-half-screen density.
      return row.homeTitle ? { ...row, title: row.homeTitle } : row;
    });
  } catch (e) { return []; }
})();
// Credits travel with every big photo; a picture whose article gives no credit stays out of the side slots.
for (const a of latestStories) if (a.picture && a.url) a.credit = creditFor(a.url);
const sideStories = latestStories.filter((a) => a.url && a.title && (!L || a.url !== L.href) && (!a.picture || a.credit)).slice(0, 2);
const sideHtml = '<ol class="ds-story-list hv-side-list" aria-label="More top stories">' + sideStories.map((a) => {
  const credit = a.picture ? a.credit : "";
  const meta = [DS.fmtDay(a.date), a.minutes ? a.minutes + " min read" : ""].filter(Boolean).join(" · ");
  const media = a.picture ? '<span class="hv-side-media">' + DS.picture(a.picture, { alt: "", sizes: "(min-width:1100px) 420px, (min-width:760px) 46vw, 112px", maxWidth: 960, loading: "eager" }) + "</span>" : "";
  return `<li><a class="ds-story hv-side${media ? "" : " ds-story--text"}" href="${esc(a.url)}" data-topic="${esc(a.topic || "")}"><span class="ds-story-text"><span class="ds-story-tag">${esc(a.tag || DS.TOPICS[a.topic] || "Dispatch")}</span><span class="ds-story-title">${esc(a.title)}</span><span class="ds-story-meta">${esc(meta)}</span></span>${media}</a>${credit ? `<p class="hv-credit">${esc(credit)}</p>` : ""}</li>`;
}).join("") + "</ol>";
const latest = DS.storyList(latestStories, { limit: 6, exclude: (L ? [L.href] : []).concat(sideStories.map((a) => a.url)), label: "Latest stories",
  thumbSizes: "(min-width:1100px) 380px, (min-width:760px) 45vw, 112px", thumbMax: 960, credits: "hv-credit" });

// One main signup on the homepage: the hero form. The old bottom band (a second full form) was removed on
// 9 Nov 2026; on phones grow.js shows a slim bar (data-bar) that jumps back to the hero form instead.

let html = rd("index.html"); const before = html;
const put = (name, inner) => {
  if (inner == null || inner === "") return;
  const re = new RegExp(`<!--hv:${name}-->[\\s\\S]*?<!--/hv:${name}-->`);
  if (!re.test(html)) throw new Error("marker missing: " + name);
  html = html.replace(re, () => `<!--hv:${name}-->${inner}<!--/hv:${name}-->`);
};
put("lead", lead); put("preload", preload); put("mast", masthead); put("side", sideHtml); put("latest", latest);
// The band slot stays (grow.js looks for it) but is emptied on every build.
html = html.replace(/<!--hv:band-->[\s\S]*?<!--\/hv:band-->/, "<!--hv:band--><!--/hv:band-->");
// Featured event strip (data/event-pages/*.json with featureUntil in the future). It is rebuilt with
// every home build, so it disappears on its own when featureUntil passes.
{
  const ev = require("./event-shared.cjs"), strip = ev.featureHtml(ev.activeFeature(R));
  const re = /<!--hv:feature-->[\s\S]*?<!--\/hv:feature-->/;
  if (!re.test(html)) html = html.replace('<div class="hv-live-top" data-live-slot data-live-only data-collapsed></div>', (m) => m + "<!--hv:feature--><!--/hv:feature-->");
  if (!re.test(html)) throw new Error("marker missing: feature");
  html = html.replace(re, () => `<!--hv:feature-->${strip}<!--/hv:feature-->`);
}
html = replaceEventCard(html, eventCard, "index.html");
 put("slasof", slAsOf); put("trk", trkHtml); put("feed", feed);
// "What changed" left the homepage on 11 Dec 2026 (it repeated the Dispatch stories); its list lives on /daily.html.
if (html.includes('class="hv hs-home"')) html = html.replace(/↗/g, '<svg class="hs-arrow" width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M3 13L13 3M3 3H13V13"/></svg>');
if (html !== before) { fs.writeFileSync(path.join(R, "index.html"), html); console.log("index.html updated"); } else console.log("index.html unchanged");

