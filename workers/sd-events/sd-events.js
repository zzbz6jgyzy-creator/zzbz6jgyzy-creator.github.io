import { allowed, browserSite, httpHeaders, json, readBounded, RequestTooLarge } from "../request-guard.js";
import pageList from "./site-paths.js";

// No cookies, user IDs, addresses or raw search terms are stored in event KV.
const EVENTS = new Set([
  "signup_submit",
  "latest_issue_click",
  "referral_click",
  "search_open",
  "search_go",
  "theme_toggle",
  "dispatch_filter",
  "tesmag_click",
  "game_start",
  "game_retry",
  "game_complete",
  "game_fail_tower",
  "game_fail_splash",
  "game_fail_rud",
  "game_fail_walk",
  "game_fail_early",
  "game_fail_late",
  "game_fail_maxq",
  "game_fail_bankrupt",
  "game_return_d1",
]);
const PAGES = new Set(pageList);
const DAY_MS = 864e5;
const PAGE_LIST_LIMIT = 500;
const PAGE_LIST_READS = 2;
const reject = (req, env, status, options) => json(req, env, { ok: false }, status, options);
const number = (raw) => {
  const count = Number(raw);
  return Number.isSafeInteger(count) && count >= 0 ? count : 0;
};
const bump = async (kv, key) => {
  const count = number(await kv.get(key));
  if (count < Number.MAX_SAFE_INTEGER) await kv.put(key, String(count + 1));
};

function utcDay(offset = 0, now = Date.now()) {
  return new Date(now - offset * DAY_MS).toISOString().slice(0, 10);
}

async function batches(kv, keys, fn) {
  for (let i = 0; i < keys.length; i += 100) {
    const values = await kv.get(keys.slice(i, i + 100), "text");
    for (const [k, v] of values) if (number(v)) fn(k, number(v));
  }
}

async function stats(req, env, query) {
  if (!env.STATS_TOKEN || req.headers.get("Authorization") !== "Bearer " + env.STATS_TOKEN)
    return reject(req, env, 401);
  const limit = await allowed(req, env.STATS_LIMITER, "stats");
  if (limit === null) return reject(req, env, 503);
  if (!limit) return reject(req, env, 429, { retry: 60 });

  const requested = query.get("days") || "30";
  if (!/^\d{1,3}$/.test(requested) || Number(requested) < 1) return reject(req, env, 400);
  const days = Math.min(90, Number(requested));
  const now = Date.now(), since = utcDay(days - 1, now);
  const out = { since, totals: Object.fromEntries([...EVENTS].map((e) => [e, 0])), byDay: {}, topPages: {}, topPagesTruncated: false };
  const kv = env.EVENTS;
  const keys = Array.from({ length: days }, (_, i) => [...EVENTS].map(e => "day:" + utcDay(i, now) + ":" + e)).flat();
  await batches(kv, keys, (k, n) => {
    const [, day, event] = k.split(":");
    out.totals[event] += n;
    (out.byDay[day] ||= {})[event] = n;
  });

  // Bound old (pre-allowlist) key scans too; never imply an incomplete result is exhaustive.
  let cursor;
  for (let i = 0; i < PAGE_LIST_READS; i++) {
    const page = await kv.list({ prefix: "page:", limit: PAGE_LIST_LIMIT, cursor });
    const bounded = page.keys.map(k => k.name).filter(k => {
      const match = /^page:([^:]+):(\/[^:]*)$/.exec(k);
      return match && EVENTS.has(match[1]) && (PAGES.has(match[2]) || match[2] === "/other");
    });
    await batches(kv, bounded, (k, n) => {
      const [, event, pathname] = k.split(":");
      (out.topPages[event] ||= {})[pathname] = n;
    });
    out.topPagesTruncated = !page.list_complete;
    if (page.list_complete || !page.cursor) break;
    cursor = page.cursor;
  }
  out.note = "Totals/byDay cover the past " + days + " UTC days; topPages are all-time for recognized routes in the retained scan.";
  return json(req, env, out);
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === "/stats") {
      if (req.method !== "GET") return reject(req, env, 405);
      return stats(req, env, u.searchParams);
    }
    if (u.pathname !== "/e") {
      return req.method === "GET" && u.pathname === "/" ? json(req, env, { ok: true }) : reject(req, env, 404);
    }
    if (!browserSite(req, env)) return reject(req, env, 403);
    if (req.method === "OPTIONS") {
      if (!["GET", "POST"].includes(req.headers.get("Access-Control-Request-Method"))) return reject(req, env, 405);
      return new Response(null, { status: 204, headers: httpHeaders(req, env, { preflight: true }) });
    }
    if (req.method !== "POST" && req.method !== "GET") return reject(req, env, 405);
    if (u.search.length > 512 || u.searchParams.getAll("n").length !== 1 || u.searchParams.getAll("p").length > 1)
      return reject(req, env, 400);
    const event = u.searchParams.get("n");
    if (!EVENTS.has(event)) return reject(req, env, 400);
    try {
      if ((await readBounded(req, 256)).length !== 0) return reject(req, env, 400);
    } catch (e) { return reject(req, env, e instanceof RequestTooLarge ? 413 : 400); }
    const limit = await allowed(req, env.EVENT_LIMITER, "events");
    if (limit === null) return reject(req, env, 503);
    if (!limit) return reject(req, env, 429, { retry: 60 });
    const page = u.searchParams.get("p") || "/";
    await Promise.all([
      bump(env.EVENTS, "day:" + utcDay() + ":" + event),
      bump(env.EVENTS, "page:" + event + ":" + (PAGES.has(page) ? page : "/other")),
    ]);
    return new Response(null, { status: 204, headers: httpHeaders(req, env) });
  },
};
